import fs from "node:fs";
import { chromium } from "playwright";

const baseUrl = process.env.FWS_URL ?? "http://127.0.0.1:4177/";
const evidenceDir = process.env.FWS_EVIDENCE_DIR ?? "C:/Users/vitek/.codex/visualizations/2026/12/09/01a25cb0-13f9-79f2-ab4e-9df9b129e7aa/fws-azgaar-acceptance";
fs.mkdirSync(evidenceDir, { recursive: true });

const installedChrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const launchOptions = fs.existsSync(installedChrome) ? { headless: true, executablePath: installedChrome } : { headless: true };
const browser = await chromium.launch(launchOptions);
const contextOptions = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 };
if (process.env.FWS_RECORD_VIDEO === "1") contextOptions.recordVideo = { dir: evidenceDir, size: { width: 1440, height: 900 } };
const context = await browser.newContext(contextOptions);
const page = await context.newPage();
const consoleMessages = [];
const pageErrors = [];
const failedRequests = [];
const badResponses = [];
page.on("console", message => {
  if (message.type() === "error" || message.type() === "warning") consoleMessages.push({ type: message.type(), text: message.text() });
});
page.on("pageerror", error => pageErrors.push(String(error)));
page.on("requestfailed", request => failedRequests.push({ url: request.url(), error: request.failure()?.errorText ?? "unknown" }));
page.on("response", response => { if (response.status() >= 400) badResponses.push({ status: response.status(), url: response.url() }); });

const startedAt = performance.now();
await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
await page.evaluate(() => localStorage.clear());
await page.reload({ waitUntil: "domcontentloaded" });
const domLoadedMs = performance.now() - startedAt;
await page.locator('[data-init-status="ready"]').waitFor({ timeout: 45000 });
const readyMs = performance.now() - startedAt;
const engine = page.locator(".azgaar-atlas-engine");
const stage = page.locator(".atlas-map-stage");

async function saveScreenshot(name) {
  const path = `${evidenceDir}/${name}`;
  await stage.screenshot({ path });
  if (fs.statSync(path).size < 10000) throw new Error(`Screenshot looks blank: ${name}`);
}

const initial = await engine.evaluate(element => ({
  status: element.getAttribute("data-init-status"),
  cells: Number(element.getAttribute("data-cell-count")),
  settlements: Number(element.getAttribute("data-settlement-count")),
  rivers: Number(element.getAttribute("data-river-count")),
  worldWidthKm: Number(element.getAttribute("data-world-width-km")),
  metersPerWorldUnit: Number(element.getAttribute("data-meters-per-world-unit")),
  renderMode: element.getAttribute("data-render-mode"),
  visibleIframe: Boolean(element.querySelector("iframe") && getComputedStyle(element.querySelector("iframe")).opacity !== "0"),
  labels: element.querySelectorAll(".atlas-settlement-label").length,
}));
if (initial.status !== "ready" || initial.cells < 1000 || initial.settlements < 50 || initial.rivers < 1 || initial.worldWidthKm <= 0 || initial.metersPerWorldUnit <= 0 || initial.renderMode !== "viewport-canvas-plus-svg") throw new Error(`Physical Azgaar snapshot is incomplete: ${JSON.stringify(initial)}`);
if (initial.visibleIframe) throw new Error("The Azgaar page is still visible instead of being used as a data engine");
await saveScreenshot("01-physical-atlas.png");

const marker = page.locator(".atlas-settlement-marker").first();
if (await marker.count() < 1) throw new Error("No settlement marker is visible at atlas scale");
const village = await page.evaluate(() => {
  const burgs = document.querySelector(".azgaar-bootstrap-frame")?.contentWindow?.FMG?.pack?.burgs ?? [];
  const visibleIds = new Set(Array.from(document.querySelectorAll(".atlas-settlement-object"), element => element.getAttribute("data-settlement-id")));
  const burg = burgs.find(candidate => candidate.group === "village" && visibleIds.has(`burg-${candidate.i}`));
  return burg ? { id: `burg-${burg.i}`, name: burg.name } : null;
});
if (!village) throw new Error("No visible village is available for the village LOD check");
const villageCircle = page.locator(`[data-settlement-id="${village.id}"] .atlas-settlement-marker circle`);
const villageCircleBox = await villageCircle.boundingBox();
if (!villageCircleBox) throw new Error("Village marker has no bounds");
await villageCircle.click();
await page.waitForFunction(() => Number(document.querySelector("[data-zoom-level]")?.getAttribute("data-zoom-level") ?? 0) >= 2.7);
const focusedVillageCircle = await villageCircle.boundingBox();
if (!focusedVillageCircle) throw new Error("Selected village disappeared from the map");
await page.mouse.move(focusedVillageCircle.x + focusedVillageCircle.width / 2, focusedVillageCircle.y + focusedVillageCircle.height / 2);
for (let index = 0; index < 8; index += 1) {
  await page.mouse.wheel(0, -360);
  await page.waitForTimeout(90);
}
await page.waitForFunction(id => document.querySelectorAll(`[data-settlement-id="${id}"] .village-house-glyph`).length >= 8, village.id, { timeout: 15000 });
const villageLod = await page.evaluate(id => {
  const settlement = document.querySelector(`[data-settlement-id="${id}"]`);
  return {
    group: settlement?.getAttribute("data-settlement-group"),
    houses: settlement?.querySelectorAll(".village-house-glyph").length ?? 0,
    localRoads: settlement?.querySelectorAll(".settlement-primary-road,.settlement-secondary-road,.village-glyph-roads path").length ?? 0,
    markerVisible: Boolean(settlement?.querySelector(".atlas-settlement-marker circle")),
  };
}, village.id);
if (villageLod.group !== "village" || villageLod.houses < 8 || villageLod.localRoads < 2 || !villageLod.markerVisible) throw new Error(`Village LOD is incomplete: ${JSON.stringify(villageLod)}`);
await saveScreenshot("village-lod.png");
await page.reload({ waitUntil: "domcontentloaded" });
await page.locator('[data-init-status="ready"]').waitFor({ timeout: 45000 });
await marker.click();
await page.waitForFunction(() => Number(document.querySelector("[data-zoom-level]")?.getAttribute("data-zoom-level") ?? 0) >= 2.7);

const zoomLevels = [];
const stageBox = await stage.boundingBox();
if (!stageBox) throw new Error("Atlas stage has no bounds");
const performancePromise = page.evaluate(() => new Promise(resolve => {
  const started = performance.now();
  let last = started;
  let frames = 0;
  let maxGap = 0;
  let janky = 0;
  const tick = now => {
    const gap = now - last;
    if (frames > 0) {
      maxGap = Math.max(maxGap, gap);
      if (gap > 32) janky += 1;
    }
    last = now;
    frames += 1;
    if (now - started < 2200) requestAnimationFrame(tick);
    else resolve({ frames, maxGap, janky, duration: now - started });
  };
  requestAnimationFrame(tick);
}));
const wheelBaseline = { scrollY: await page.evaluate(() => window.scrollY), stageY: (await stage.boundingBox())?.y ?? 0 };
const committedViewBeforeWheel = await page.locator(".atlas-vector-layer").getAttribute("viewBox");
const continuityPromise = page.evaluate(initialView => new Promise(resolve => {
  const camera = document.querySelector(".atlas-camera");
  const vector = document.querySelector(".atlas-vector-layer");
  let sawCameraMotion = false;
  let rollbackFrames = 0;
  const started = performance.now();
  const tick = now => {
    const transform = camera?.style.transform ?? "none";
    const view = vector?.getAttribute("viewBox");
    if (transform && transform !== "none") sawCameraMotion = true;
    if (sawCameraMotion && (!transform || transform === "none") && view === initialView) rollbackFrames += 1;
    if (now - started < 180) requestAnimationFrame(tick);
    else resolve({ rollbackFrames });
  };
  requestAnimationFrame(tick);
}), committedViewBeforeWheel);
await page.mouse.move(stageBox.x + stageBox.width / 2, stageBox.y + stageBox.height / 2);
await page.mouse.wheel(0, -180);
await page.waitForTimeout(140);
const continuity = await continuityPromise;
if (continuity.rollbackFrames > 0) throw new Error(`Camera committed through an old viewBox: ${JSON.stringify(continuity)}`);
const wheelAfter = { scrollY: await page.evaluate(() => window.scrollY), stageY: (await stage.boundingBox())?.y ?? 0 };
if (wheelAfter.scrollY !== wheelBaseline.scrollY || Math.abs(wheelAfter.stageY - wheelBaseline.stageY) > 0.5) throw new Error(`Wheel zoom moved the page: ${JSON.stringify({ wheelBaseline, wheelAfter })}`);
for (let index = 0; index < 12; index += 1) {
  await page.mouse.move(stageBox.x + stageBox.width / 2, stageBox.y + stageBox.height / 2);
  await page.mouse.wheel(0, -420);
  await page.waitForTimeout(70);
  zoomLevels.push(Number(await page.locator("[data-zoom-level]").getAttribute("data-zoom-level")));
  await saveScreenshot(`zoom-${String(index + 1).padStart(2, "0")}.png`);
}
const performanceMeasurement = await performancePromise;
for (let index = 0; index < 32; index += 1) {
  const currentZoom = Number(await page.locator("[data-zoom-level]").getAttribute("data-zoom-level"));
  if (currentZoom >= 800) break;
  await page.mouse.move(stageBox.x + stageBox.width / 2, stageBox.y + stageBox.height / 2);
  await page.mouse.wheel(0, -360);
  await page.waitForTimeout(90);
}
await page.waitForFunction(() => document.querySelectorAll('[data-map-object="building"]').length > 0, { timeout: 15000 });
await saveScreenshot("13-physical-detail.png");
const deepZoom = await engine.evaluate(element => ({
  zoom: Number(element.querySelector("[data-zoom-level]")?.getAttribute("data-zoom-level")),
  metersPerPixel: Number(element.getAttribute("data-meters-per-pixel")),
  tileLevel: Number(element.getAttribute("data-tile-level")),
  detailCacheSize: Number(element.getAttribute("data-detail-cache-size")),
  buildings: element.querySelectorAll('[data-map-object="building"]').length,
  roads: element.querySelectorAll(".settlement-primary-road,.settlement-secondary-road,.atlas-road").length,
  trees: element.querySelectorAll(".tree-cluster").length,
  blankStage: !element.querySelector("canvas, svg"),
}));
if (deepZoom.zoom < 800 || deepZoom.metersPerPixel > 5 || deepZoom.tileLevel < 3 || deepZoom.detailCacheSize < 1 || deepZoom.buildings < 1 || deepZoom.blankStage) throw new Error(`Deep zoom did not expose a continuous physical settlement detail: ${JSON.stringify(deepZoom)}`);

const buildingPoint = await page.evaluate(() => {
  const stage = document.querySelector(".atlas-map-stage");
  const stageBounds = stage?.getBoundingClientRect();
  if (!stageBounds) return null;
  for (const element of Array.from(document.querySelectorAll('[data-map-object="building"]'))) {
    const bounds = element.getBoundingClientRect();
    if (bounds.width > 4 && bounds.height > 4 && bounds.right > stageBounds.left && bounds.left < stageBounds.right && bounds.bottom > stageBounds.top && bounds.top < stageBounds.bottom) return { id: element.getAttribute("data-building-id"), x: Math.max(stageBounds.left + 2, bounds.left + bounds.width / 2), y: Math.max(stageBounds.top + 2, bounds.top + bounds.height / 2) };
  }
  return null;
});
if (!buildingPoint) throw new Error("No visible building is available for the edit scenario");
await page.locator(`[data-building-id="${buildingPoint.id}"]`).evaluate(element => element.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, view: window })));
const nameInput = page.getByLabel("Building name");
await nameInput.fill("Edited Atlas House");
await page.getByRole("button", { name: "Save name" }).click();
await page.getByRole("button", { name: "Add nearby building" }).click();
const stored = await page.evaluate(() => JSON.parse(localStorage.getItem("fantasy-world-studio:world") ?? "{}"));
if (!Array.isArray(stored.customBuildings) || !stored.customBuildings.some(building => building.name === "Edited Atlas House")) throw new Error("Building edit was not persisted to world data");

await page.mouse.wheel(0, 3200);
await page.waitForTimeout(150);
const zoomOut = Number(await page.locator("[data-zoom-level]").getAttribute("data-zoom-level"));
await saveScreenshot("14-zoom-out.png");
if (zoomOut >= deepZoom.zoom) throw new Error("Zoom out did not reduce the camera scale");

await page.reload({ waitUntil: "domcontentloaded" });
await page.locator('[data-init-status="ready"]').waitFor({ timeout: 45000 });
const reloadedStored = await page.evaluate(() => JSON.parse(localStorage.getItem("fantasy-world-studio:world") ?? "{}"));
if (!reloadedStored.customBuildings.some(building => building.name === "Edited Atlas House")) throw new Error("Edited building disappeared after reload");
await saveScreenshot("15-save-reload.png");

await page.getByRole("button", { name: "Studio shell" }).click();
await page.getByTitle("New world").click();
const newSeed = await page.evaluate(() => JSON.parse(localStorage.getItem("fantasy-world-studio:world") ?? "{}").seed);
await page.getByRole("button", { name: "Azgaar core" }).click();
await page.locator('[data-init-status="ready"]').waitFor({ timeout: 45000 });
const validationSeeds = [newSeed, 1525787822, 412776072, 93898132, 1927588892];
const worldRuns = [];
for (let index = 0; index < validationSeeds.length; index += 1) {
  const seed = validationSeeds[index];
  if (index > 0) {
    await page.evaluate(nextSeed => {
      const world = JSON.parse(localStorage.getItem("fantasy-world-studio:world") ?? "{}");
      world.seed = nextSeed;
      world.name = `Validation world ${nextSeed}`;
      localStorage.setItem("fantasy-world-studio:world", JSON.stringify(world));
    }, seed);
    await page.reload({ waitUntil: "domcontentloaded" });
  }
  await page.locator('[data-init-status="ready"]').waitFor({ timeout: 45000 });
  const fingerprint = await engine.evaluate(element => `${element.getAttribute("data-cell-count")}:${element.getAttribute("data-settlement-count")}:${Array.from(element.querySelectorAll(".atlas-settlement-label")).slice(0, 4).map(label => label.textContent).join("|")}`);
  worldRuns.push({ seed, fingerprint });
}
if (new Set(worldRuns.map(run => run.seed)).size !== worldRuns.length) throw new Error(`New-world repeatability test generated duplicate seeds: ${JSON.stringify(worldRuns)}`);
if (newSeed === initial.seed) throw new Error("New world reused the initial seed");
await page.evaluate(seed => {
  const world = JSON.parse(localStorage.getItem("fantasy-world-studio:world") ?? "{}");
  world.seed = seed;
  localStorage.setItem("fantasy-world-studio:world", JSON.stringify(world));
}, validationSeeds[0]);
await page.reload({ waitUntil: "domcontentloaded" });
await page.locator('[data-init-status="ready"]').waitFor({ timeout: 45000 });
const repeatFingerprint = await engine.evaluate(element => `${element.getAttribute("data-cell-count")}:${element.getAttribute("data-settlement-count")}:${Array.from(element.querySelectorAll(".atlas-settlement-label")).slice(0, 4).map(label => label.textContent).join("|")}`);
if (repeatFingerprint !== worldRuns[0].fingerprint) throw new Error("The same seed did not reproduce the same visible atlas fingerprint");
await saveScreenshot("16-new-world.png");

const knownExternal = (value) => /googletagmanager|fonts\.gstatic|ERR_NAME_NOT_RESOLVED|Generate map for seed|Options\.restore: invalid "app" values replaced with defaults|Unresolved depressions:/.test(value);
const relevantConsole = consoleMessages.filter(message => !knownExternal(message.text));
const relevantFailed = failedRequests.filter(request => !knownExternal(request.url) && request.error !== "net::ERR_ABORTED");
const relevantBad = badResponses.filter(response => response.status !== 404 || !response.url.endsWith("/favicon.ico"));
if (pageErrors.length || relevantConsole.length || relevantFailed.length || relevantBad.length) throw new Error(JSON.stringify({ pageErrors, relevantConsole, relevantFailed, relevantBad }));

console.log(JSON.stringify({ screenshots: 18, timings: { domLoadedMs: Math.round(domLoadedMs), readyMs: Math.round(readyMs) }, initial, village, villageLod, zoomLevels, performance: performanceMeasurement, deepZoom, zoomOut, newSeed, worldRuns, persistedCustomBuildings: reloadedStored.customBuildings.length, consoleMessages, failedRequests, badResponses }, null, 2));
await context.close();
await browser.close();


import fs from "node:fs";
import { chromium } from "playwright";

const baseUrl = process.env.FWS_URL ?? "http://127.0.0.1:4176/";
const evidenceDir = process.env.FWS_EVIDENCE_DIR ?? "test-results/azgaar-engine";
fs.mkdirSync(evidenceDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1 });
const consoleMessages = [];
const pageErrors = [];
page.on("console", message => {
  if (message.type() === "error" || message.type() === "warning") consoleMessages.push(`${message.type()}: ${message.text()}`);
});
page.on("pageerror", error => pageErrors.push(String(error)));

await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
await page.locator(".azgaar-frame").waitFor({ state: "attached", timeout: 30000 });
await page.waitForFunction(() => Array.from(window.frames).some(candidate => candidate.location.href.includes("/Fantasy-Map-Generator/index.html")), null, { timeout: 30000 });
const frame = page.frames().find(candidate => candidate.url().includes("/Fantasy-Map-Generator/index.html"));
if (!frame) throw new Error("Integrated Azgaar frame did not mount");
await frame.locator("#map").waitFor({ state: "visible", timeout: 30000 });
await frame.waitForFunction(() => {
  const loading = document.querySelector("#loading");
  return !loading || Number.parseFloat(getComputedStyle(loading).opacity || "0") <= 0.05;
}, null, { timeout: 30000 });
await page.waitForTimeout(1400);

async function dismissDialogs(targetFrame) {
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const close = targetFrame.locator('#dialogs button[aria-label="Close"]:visible').last();
    if (!(await close.isVisible().catch(() => false))) break;
    await close.click({ force: true });
    await page.waitForTimeout(120);
  }
}

await dismissDialogs(frame);

const layerAssertions = {
  heightmap: "#heightmap",
  coastline: "#coastline",
  rivers: "#rivers",
  biomes: "#biomes",
  states: "#states",
  routes: "#routes",
  settlements: "#burgIcons",
  relief: "#relief",
};
for (const [name, selector] of Object.entries(layerAssertions)) {
  if (await frame.locator(selector).count() < 1) throw new Error(`Azgaar layer is missing: ${name}`);
}
if (await frame.locator("[id^=burg]").count() < 1) throw new Error("No generated settlement/city geometry found");

await page.screenshot({ path: `${evidenceDir}/01-world-coast-states.png`, fullPage: false });
const map = frame.locator("#map");
const mapBox = await map.boundingBox();
if (!mapBox) throw new Error("Azgaar SVG map has no viewport bounds");
const focus = { x: mapBox.x + mapBox.width * 0.53, y: mapBox.y + mapBox.height * 0.48 };
await page.mouse.move(focus.x, focus.y);

for (let level = 1; level <= 6; level += 1) {
  await page.mouse.wheel(0, -180);
  await page.waitForTimeout(120);
  await page.screenshot({ path: `${evidenceDir}/0${level + 1}-zoom-${level}.png`, fullPage: false });
}

await page.mouse.wheel(0, 900);
await page.waitForTimeout(240);
await page.screenshot({ path: `${evidenceDir}/08-zoom-out-neighbor-area.png`, fullPage: false });

await page.mouse.move(focus.x, focus.y);
await page.mouse.down();
await page.mouse.move(focus.x + 180, focus.y + 40, { steps: 8 });
await page.mouse.up();
await page.waitForTimeout(180);
await page.screenshot({ path: `${evidenceDir}/09-pan-neighbor-area.png`, fullPage: false });

await frame.locator("#optionsTrigger").click();
await frame.locator("#toolsTab").click();
const markerCountBefore = await frame.locator("#markers > *").count();
await frame.locator("#addMarker").click();
const editBox = await map.boundingBox();
if (!editBox) throw new Error("Map disappeared before edit test");
await map.click({ position: { x: editBox.width * 0.52, y: editBox.height * 0.52 } });
await page.waitForTimeout(300);
const markerCountAfter = await frame.locator("#markers > *").count();
if (markerCountAfter <= markerCountBefore) throw new Error("Map edit did not add a marker");

await dismissDialogs(frame);
await frame.locator("#saveButton").click();
await frame.locator("#saveToStorageButton").click({ force: true });
await page.reload({ waitUntil: "domcontentloaded" });
await page.locator(".azgaar-frame").waitFor({ state: "attached", timeout: 30000 });
await page.waitForFunction(() => Array.from(window.frames).some(candidate => candidate.location.href.includes("/Fantasy-Map-Generator/index.html")), null, { timeout: 30000 });
const reloadedFrame = page.frames().find(candidate => candidate.url().includes("/Fantasy-Map-Generator/index.html"));
if (!reloadedFrame) throw new Error("Azgaar frame missing after reload");
await reloadedFrame.locator("#map").waitFor({ state: "visible", timeout: 30000 });
await reloadedFrame.waitForFunction(() => {
  const loading = document.querySelector("#loading");
  return !loading || Number.parseFloat(getComputedStyle(loading).opacity || "0") <= 0.05;
}, null, { timeout: 30000 });
await page.waitForTimeout(1200);
await dismissDialogs(reloadedFrame);
await page.screenshot({ path: `${evidenceDir}/10-save-reload.png`, fullPage: false });

const initialSeed = await reloadedFrame.locator("#seedInput").inputValue();
await reloadedFrame.locator("#optionsTrigger").click();
await reloadedFrame.locator("#newMapButton").click();
await page.waitForTimeout(2200);
const regeneratedSeed = await reloadedFrame.locator("#seedInput").inputValue();
if (!initialSeed || initialSeed === regeneratedSeed) throw new Error("Azgaar regenerate did not produce a different seed");
await page.screenshot({ path: `${evidenceDir}/11-different-seed.png`, fullPage: false });

const externalNoise = consoleMessages.filter(message => !message.includes("ERR_NETWORK_ACCESS_DENIED") && !message.includes("Failed to load resource") && !message.includes("Generate map for seed") && !message.includes("Generate new random map"));
if (pageErrors.length || externalNoise.length) throw new Error(JSON.stringify({ pageErrors, consoleMessages: externalNoise }));
console.log(JSON.stringify({
  screenshots: 11,
  layers: Object.keys(layerAssertions),
  edit: { markerCountBefore, markerCountAfter },
  seeds: { initialSeed, regeneratedSeed },
  consoleMessages,
  pageErrors,
}));
await browser.close();


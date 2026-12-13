import fs from "node:fs";
import { chromium } from "playwright";

const baseUrl = process.env.FWS_URL ?? "http://127.0.0.1:4174/";
const evidenceDir = process.env.FWS_EVIDENCE_DIR;
const installedChrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const browser = await chromium.launch(fs.existsSync(installedChrome) ? { headless: true, executablePath: installedChrome } : { headless: true });
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1 });
const consoleErrors = [];
const pageErrors = [];
page.on("console", (message) => {
  if (message.type() === "error" || message.type() === "warning") consoleErrors.push(message.type() + ": " + message.text());
});
page.on("pageerror", (error) => pageErrors.push(String(error)));

await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
await page.evaluate(() => localStorage.removeItem("fantasy-world-studio:world"));
await page.reload({ waitUntil: "domcontentloaded" });
await page.getByRole("button", { name: "Studio shell" }).click();
await page.waitForSelector(".map-raster-canvas");
const seeds = [];

for (let seedIndex = 0; seedIndex < 2; seedIndex += 1) {
  if (seedIndex > 0) {
    await page.locator('button[title="New world"]').click();
    await page.waitForTimeout(80);
  }
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("fantasy-world-studio:world") ?? "{}"));
  seeds.push(saved.seed);
  const targetGlyph = page.locator(".settlement-glyph").first();
  const targetBox = await targetGlyph.boundingBox();
  if (!targetBox) throw new Error("Aurelia settlement glyph is missing");
  const target = { x: targetBox.x + targetBox.width / 2, y: targetBox.y + targetBox.height / 2 };
  if (evidenceDir) await page.screenshot({ path: `${evidenceDir}/seamless-seed-${seedIndex}-world.png`, fullPage: false });
  await page.mouse.move(target.x, target.y);
  for (let index = 0; index < 8; index += 1) {
    await page.mouse.wheel(0, -180);
    await page.waitForTimeout(18);
  }
  await page.waitForTimeout(140);
  const cameraTransform = await page.locator(".map-camera").evaluate((node) => node.style.transform);
  const detailCount = await page.locator(".settlement-detail").count();
  const roadCount = await page.locator(".settlement-detail path").count();
  const building = page.locator(".building-object").first();
  const buildingBox = await building.boundingBox();
  if (evidenceDir) await page.screenshot({ path: `${evidenceDir}/seamless-seed-${seedIndex}-city.png`, fullPage: false });
  if (!cameraTransform.includes("scale(")) throw new Error("Camera transform did not commit");
  if (detailCount < 1 || roadCount < 1) throw new Error("Settlement LOD did not reveal connected roads");
  if (await page.locator(".city-plan").count() !== 0) throw new Error("A separate city scene was mounted");
  if (!buildingBox) throw new Error("No selectable building reached the close LOD");
  await building.click({ position: { x: Math.max(1, buildingBox.width / 2), y: Math.max(1, buildingBox.height / 2) } });
  if (await page.getByText(/Selected building:/).count() < 1) throw new Error("Building selection did not update the UI");
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: "Studio shell" }).click();
  await page.waitForSelector(".map-raster-canvas");
}

if (new Set(seeds).size !== seeds.length) throw new Error("New world did not produce a new deterministic seed");
const actionableConsoleErrors = consoleErrors.filter(message => !message.includes("ERR_NETWORK_ACCESS_DENIED") && !message.includes("Failed to load resource") && !message.includes("Generate map for seed") && !message.includes("Options.restore: invalid") && !/Placed only \d+ of \d+ religions/.test(message));
if (actionableConsoleErrors.length || pageErrors.length) throw new Error(JSON.stringify({ consoleErrors: actionableConsoleErrors, pageErrors }));
console.log(JSON.stringify({ seeds, details: "continuous world -> settlement LOD -> buildings", consoleErrors, pageErrors }));
await browser.close();


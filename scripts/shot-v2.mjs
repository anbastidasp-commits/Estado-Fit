// Screenshots QA v2 — capturas por sección + verificación de giro del café.
import { existsSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire("file:///E:/CLAUDE/andres-agency/scripts/");
const puppeteer = require("E:/CLAUDE/andres-agency/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js");

const CHROME = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
].find((p) => existsSync(p));

if (!existsSync("shots")) mkdirSync("shots");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new" });

const page = await browser.newPage();
await page.setViewport({ width: 1920, height: 900 });
await page.goto("http://localhost:3002", { waitUntil: "networkidle0", timeout: 60000 });
await sleep(4500);
await page.screenshot({ path: "shots/v2-hero.png" });

// Giro del café: scrollear un poco y capturar de nuevo
await page.evaluate(() => window.scrollTo(0, 400));
await sleep(1200);
await page.screenshot({ path: "shots/v2-hero-scrolled.png" });

for (const [name, sel] of [
  ["v2-categorias.png", "#categorias"],
  ["v2-carta.png", "#carta"],
  ["v2-nosotros.png", "#nosotros"],
  ["v2-galeria.png", "#galeria"],
  ["v2-testimonios.png", "#testimonios"],
  ["v2-footer.png", "#contacto"],
]) {
  await page.evaluate((s) => {
    document.querySelector(s)?.scrollIntoView({ block: "start" });
  }, sel);
  await sleep(1600);
  await page.screenshot({ path: "shots/" + name });
  console.log("ok " + name);
}
await page.close();

// Mobile
const m = await browser.newPage();
await m.setViewport({ width: 390, height: 844 });
await m.goto("http://localhost:3002", { waitUntil: "networkidle0", timeout: 60000 });
await sleep(4500);
await m.screenshot({ path: "shots/v2-mobile-hero.png" });
await m.evaluate(() => {
  document.querySelector("#categorias")?.scrollIntoView({ block: "start" });
});
await sleep(1600);
await m.screenshot({ path: "shots/v2-mobile-categorias.png" });
await m.close();

await browser.close();
console.log("Listo.");

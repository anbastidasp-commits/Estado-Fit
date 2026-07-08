// ------------------------------------------------------------------
//  screenshot.mjs — captura la landing en desktop y mobile para QA.
//  Usa puppeteer-core (node_modules de andres-agency) + Chrome local.
//  Espera a que el preloader termine antes de capturar.
//
//  Uso:  node scripts/screenshot.mjs
// ------------------------------------------------------------------
import { mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire("file:///E:/CLAUDE/andres-agency/scripts/");
const puppeteer = require("E:/CLAUDE/andres-agency/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js");

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const outDir = join(root, "shots");
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });

const CHROME = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
].find((p) => existsSync(p));

const URL = "http://localhost:3002";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
});

async function shot(name, viewport, scrollTo = 0) {
  const page = await browser.newPage();
  await page.setViewport(viewport);
  await page.goto(URL, { waitUntil: "networkidle0", timeout: 60000 });
  // Preloader: 1.5s conteo + 0.4s pausa + 0.9s salida + animaciones hero
  await sleep(4500);
  if (scrollTo > 0) {
    await page.evaluate((y) => window.scrollTo(0, y), scrollTo);
    await sleep(1500);
  }
  await page.screenshot({ path: join(outDir, name) });
  await page.close();
  console.log(`✓ ${name}`);
}

await shot("hero-desktop.png", { width: 1920, height: 855 });
await shot("hero-mobile.png", { width: 390, height: 844 });
await shot("secciones-1.png", { width: 1920, height: 855 }, 900);
await shot("secciones-2.png", { width: 1920, height: 855 }, 2000);
await shot("secciones-3.png", { width: 1920, height: 855 }, 3200);
await shot("footer.png", { width: 1920, height: 855 }, 99999);

await browser.close();
console.log("Listo.");

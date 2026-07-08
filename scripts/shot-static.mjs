// ------------------------------------------------------------------
//  shot-static.mjs — QA del export estático abierto vía file://.
//  Captura hero desktop + mobile de out/index.html y reporta errores
//  de consola / requests fallidos (404 de assets rotos en file://).
//
//  Uso:  node scripts/shot-static.mjs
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

const URL = "file:///E:/CLAUDE/estado-fit/out/index.html";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
});

async function shot(name, viewport, scrollTo = 0) {
  const page = await browser.newPage();
  page.on("console", (msg) => {
    if (msg.type() === "error") console.log(`  [console.error] ${msg.text()}`);
  });
  page.on("requestfailed", (req) =>
    console.log(`  [failed] ${req.url()} — ${req.failure()?.errorText}`),
  );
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

await shot("static-hero-desktop.png", { width: 1920, height: 855 });
await shot("static-hero-mobile.png", { width: 390, height: 844 });
await shot("static-footer.png", { width: 1920, height: 855 }, 99999);

await browser.close();
console.log("Listo.");

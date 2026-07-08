import { existsSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire("file:///E:/CLAUDE/andres-agency/scripts/");
const puppeteer = require("E:/CLAUDE/andres-agency/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js");
const CHROME = ["C:/Program Files/Google/Chrome/Application/chrome.exe","C:/Program Files (x86)/Google/Chrome/Application/chrome.exe"].find((p) => existsSync(p));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new" });
for (const [name, vp] of [["hero-desktop-v2.png", { width: 1920, height: 855 }], ["hero-mobile-v3.png", { width: 390, height: 844 }]]) {
  const page = await browser.newPage();
  await page.setViewport(vp);
  await page.goto("http://localhost:3002", { waitUntil: "networkidle0", timeout: 60000 });
  await sleep(4500);
  await page.screenshot({ path: "shots/" + name });
  await page.close();
  console.log("ok " + name);
}
await browser.close();

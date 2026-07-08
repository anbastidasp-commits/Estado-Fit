// ------------------------------------------------------------------
//  fetch-images.mjs — descarga fotos libres (Wikimedia Commons) para
//  la landing Estado Fit a public/images/ y genera CREDITS.md.
//
//  · Sin API key. Licencias libres (CC / dominio público).
//  · Por cada archivo se piden varios candidatos y se prefiere aquel
//    cuyo nombre contiene la palabra clave.
//  · NO sobreescribe archivos existentes (salvo --force).
//
//  Uso:  node scripts/fetch-images.mjs
//        node scripts/fetch-images.mjs --force
// ------------------------------------------------------------------
import { existsSync, mkdirSync, writeFileSync, statSync, unlinkSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const outDir = join(root, "public", "images");
const FORCE = process.argv.includes("--force");
const UA = "EstadoFitImageFetcher/1.0 (landing estado-fit)";
const MIN_BYTES = 7000;

if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });

// Entradas: [archivo, búsqueda | {title}, keyword]
// {title}: archivo exacto de Commons (curado a mano).
const MAP = [
  // — Hero: smoothie PNG transparente (curado) —
  ["hero-smoothie.png", { title: "File:Strawberry smoothie.png" }, ""],
  // — Categorías —
  ["cat-cuchareables.jpg", "verrine dessert", "verrine"],
  ["cat-cheesecakes.jpg", "cheesecake slice plate", "cheesecake"],
  ["cat-bowls.jpg", "smoothie bowl fruit berries", "bowl"],
  ["cat-tortas.jpg", "chocolate layer cake slice", "cake"],
  // — Productos —
  ["prod-sexy-fit.jpg", "chocolate mousse dessert glass", "mousse"],
  ["prod-lucuma.jpg", "lucuma dessert", "lucuma"],
  ["prod-red-velvet.jpg", "red velvet cake", "velvet"],
  ["prod-pistacho.jpg", "pistachio cheesecake", "pistachio"],
  ["prod-3-leches.jpg", "tres leches cake", "leches"],
  ["prod-pye-limon.jpg", "lemon meringue pie slice", "lemon"],
  // — Nosotros —
  ["nosotros-main.jpg", "modern coffee shop interior", "coffee"],
  ["nosotros-detail.jpg", "yogurt parfait granola", "parfait"],
];

const fold = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const api = (params) =>
  "https://commons.wikimedia.org/w/api.php?action=query&format=json&" + params;

/** fetch con reintentos ante 429 (rate limit de Commons). */
async function fetchRetry(url, tries = 4) {
  for (let i = 0; i < tries; i++) {
    const res = await fetch(url, { headers: { "User-Agent": UA } });
    if (res.status === 429) {
      const wait = 4000 * (i + 1);
      console.log(`  … 429, esperando ${wait / 1000}s`);
      await sleep(wait);
      continue;
    }
    return res;
  }
  throw new Error("rate limit persistente (429)");
}

async function getJson(url) {
  const res = await fetchRetry(url);
  if (!res.ok) throw new Error(`API HTTP ${res.status}`);
  return res.json();
}

/** Busca candidatos y devuelve {url, title, license, artist} o null. */
async function resolveSearch(query, keyword, wantPng = false) {
  const json = await getJson(
    api(
      "prop=imageinfo&generator=search&gsrnamespace=6&gsrlimit=12" +
        "&iiprop=url|mime|size|extmetadata&iiurlwidth=1600" +
        "&gsrsearch=" + encodeURIComponent("filetype:bitmap " + query),
    ),
  );
  const pages = json?.query?.pages ? Object.values(json.query.pages) : [];
  const cands = pages
    .map((p) => ({ title: p.title || "", info: p.imageinfo && p.imageinfo[0] }))
    .filter((c) => c.info && c.info.thumburl)
    .filter((c) => (wantPng ? /png/.test(c.info.mime) : /jpeg|png/.test(c.info.mime)))
    .filter((c) => (c.info.thumbwidth || 0) >= 800);
  if (!cands.length) return null;
  const match = keyword
    ? cands.find((c) => fold(c.title).includes(fold(keyword)))
    : null;
  return toCredit(match || cands[0]);
}

/** Resuelve un archivo exacto de Commons por título. */
async function resolveTitle(title) {
  const json = await getJson(
    api(
      "prop=imageinfo&iiprop=url|mime|size|extmetadata&iiurlwidth=1200&titles=" +
        encodeURIComponent(title),
    ),
  );
  const pages = json?.query?.pages ? Object.values(json.query.pages) : [];
  const p = pages[0];
  if (!p?.imageinfo?.[0]) return null;
  return toCredit({ title: p.title, info: p.imageinfo[0] });
}

function toCredit(c) {
  const meta = c.info.extmetadata || {};
  const strip = (h) => (h || "").replace(/<[^>]*>/g, "").trim();
  return {
    url: c.info.thumburl,
    title: c.title,
    license: strip(meta.LicenseShortName?.value) || "ver página del archivo",
    artist: strip(meta.Artist?.value) || "desconocido",
  };
}

async function download(url, dest) {
  const res = await fetchRetry(url);
  if (!res.ok) throw new Error(`descarga HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(dest, buf);
  if (statSync(dest).size < MIN_BYTES) {
    unlinkSync(dest);
    throw new Error("archivo demasiado pequeño");
  }
}

const credits = [];
let ok = 0;
let fail = 0;

for (const [file, source, keyword] of MAP) {
  const dest = join(outDir, file);
  if (existsSync(dest) && !FORCE) {
    console.log(`· ${file} ya existe — omitido`);
    continue;
  }
  try {
    const cred =
      typeof source === "object"
        ? await resolveTitle(source.title)
        : await resolveSearch(source, keyword, file.endsWith(".png"));
    if (!cred) throw new Error("sin resultados");
    await download(cred.url, dest);
    credits.push({ file, ...cred });
    ok++;
    console.log(`✓ ${file}  ←  ${cred.title}`);
  } catch (e) {
    fail++;
    console.warn(`✗ ${file}: ${e.message}`);
  }
  // Pausa entre archivos para no gatillar el rate limit
  await sleep(5000);
}

if (credits.length) {
  const lines = [
    "# Créditos de imágenes",
    "",
    "Fotos obtenidas de Wikimedia Commons (licencias libres).",
    "",
    ...credits.map(
      (c) =>
        `- **${c.file}** — ${c.title.replace("File:", "")} · ${c.artist} · ${c.license}`,
    ),
    "",
  ];
  writeFileSync(join(root, "public", "CREDITS.md"), lines.join("\n"), {
    flag: FORCE ? "w" : "a",
  });
}

console.log(`\nListo: ${ok} descargadas, ${fail} fallidas.`);

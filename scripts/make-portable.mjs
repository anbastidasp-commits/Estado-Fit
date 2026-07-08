/**
 * make-portable.mjs — vuelve el export estático (out/) abrible vía file://
 *
 * `next build` con output:"export" emite rutas absolutas /_next/... que
 * rompen al abrir index.html con doble clic. assetPrefix:"./" no es opción:
 * next-font-loader exige slash inicial o URL absoluta. Además, @font-face
 * siempre se descarga en modo CORS y file:// tiene origin null, así que las
 * woff2 locales se bloquean aunque la ruta sea relativa — se incrustan como
 * data URI base64 (el esquema data: sí está permitido).
 *
 * Por último, el runtime de Turbopack hardcodea la base de chunks "/_next/":
 * en file:// las claves de registro no coinciden y la hidratación espera
 * infinito (página congelada en el preloader). Se parchea para derivar la
 * base desde currentScript.src solo bajo file:, sin tocar el caso http.
 *
 * Uso: node scripts/make-portable.mjs   (o `npm run build:static`)
 */
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const OUT = path.join(import.meta.dirname, "..", "out");

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

let htmlCount = 0;
let cssCount = 0;
let fontCount = 0;
let jsCount = 0;

// La base de chunks debe coincidir textualmente con los atributos
// src="./_next/..." reescritos en el HTML (el runtime matchea claves por
// atributo crudo). Relativa funciona igual en file:// y servido por http.
const FILE_BASE = '"./_next/"';

for await (const file of walk(OUT)) {
  if (file.endsWith(".html")) {
    const src = await readFile(file, "utf8");
    const fixed = src
      // src/href absolutos → relativos a la raíz de out/
      .replaceAll('"/_next/', '"./_next/')
      .replaceAll('href="/favicon', 'href="./favicon')
      // el preload de la fuente fallaría por CORS (queda incrustada en CSS)
      .replace(/<link rel="preload"[^>]*as="font"[^>]*\/>/g, "");
    if (fixed !== src) {
      await writeFile(file, fixed);
      htmlCount++;
    }
  } else if (file.endsWith(".css")) {
    const src = await readFile(file, "utf8");
    let fixed = src.replaceAll("url(/_next/static/media/", "url(../media/");
    // Incrusta cada woff2 referenciada como data URI
    for (const m of new Set(
      [...fixed.matchAll(/url\((\.\.\/media\/[^)]+\.woff2)\)/g)].map((x) => x[1]),
    )) {
      const fontPath = path.resolve(path.dirname(file), m);
      const b64 = (await readFile(fontPath)).toString("base64");
      fixed = fixed.replaceAll(
        `url(${m})`,
        `url(data:font/woff2;base64,${b64})`,
      );
      fontCount++;
    }
    if (fixed !== src) {
      await writeFile(file, fixed);
      cssCount++;
    }
  } else if (file.endsWith(".js")) {
    // Runtime Turbopack: base de chunks hardcodeada (el nombre de la
    // variable minificada puede cambiar entre builds → regex).
    const src = await readFile(file, "utf8");
    const fixed = src.replace(
      /let ([A-Za-z_$][\w$]*)="\/_next\/"/,
      (_, v) => `let ${v}=${FILE_BASE}`,
    );
    if (fixed !== src) {
      await writeFile(file, fixed);
      jsCount++;
    }
  }
}

console.log(
  `make-portable: ${htmlCount} html, ${cssCount} css, ${jsCount} js, ${fontCount} fuentes incrustadas en ${OUT}`,
);

import { rmSync, mkdirSync, cpSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
const nm = 'node_modules/';
rmSync('www', { recursive: true, force: true });
mkdirSync('www');
for (const f of ['index.html', 'manifest.webmanifest', 'icons', 'normativa.json']) cpSync(f, `www/${f}`, { recursive: true });
// Lectores que funcionan sin conexión dentro de la app: PDF (pdf.js) y fotos (Tesseract, español)
mkdirSync('www/vendor/pdf', { recursive: true });
for (const f of ['pdf.min.js', 'pdf.worker.min.js']) cpSync(`${nm}pdfjs-dist/build/${f}`, `www/vendor/pdf/${f}`);
mkdirSync('www/vendor/tess/core', { recursive: true });
mkdirSync('www/vendor/tess/lang', { recursive: true });
for (const f of ['tesseract.min.js', 'worker.min.js']) cpSync(`${nm}tesseract.js/dist/${f}`, `www/vendor/tess/${f}`);
for (const f of readdirSync(`${nm}tesseract.js-core`)) if (/lstm\.wasm\.js$/.test(f)) cpSync(`${nm}tesseract.js-core/${f}`, `www/vendor/tess/core/${f}`);
// Android quita la extensión .gz de los assets: se guarda descomprimido
writeFileSync('www/vendor/tess/lang/spa.traineddata', gunzipSync(readFileSync(`${nm}@tesseract.js-data/spa/4.0.0_best_int/spa.traineddata.gz`)));
cpSync(`${nm}pdf-lib/dist/pdf-lib.min.js`, 'www/vendor/pdf-lib.min.js');
console.log('Web y lectores copiados a www/');

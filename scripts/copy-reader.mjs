// Runs after "npm install". Copies the text reader into /public,
// so the browser gets it from our own site and works on the phone itself.
import { copyFileSync, mkdirSync, readdirSync } from "node:fs";

const to = "public/reader/";
mkdirSync(to, { recursive: true });

copyFileSync("node_modules/tesseract.js/dist/worker.min.js", to + "worker.min.js");
for (const file of readdirSync("node_modules/tesseract.js-core")) {
  if (file.endsWith("lstm.wasm.js")) copyFileSync("node_modules/tesseract.js-core/" + file, to + file);
}
for (const lang of ["eng", "hin"]) {
  const file = lang + ".traineddata.gz";
  copyFileSync(`node_modules/@tesseract.js-data/${lang}/4.0.0_best_int/${file}`, to + file);
}

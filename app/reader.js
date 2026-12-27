// Reads the words in a picture, on the phone itself. The picture is never uploaded.
import { cleanPicture } from "./cleanPicture";

let worker;

async function getWorker() {
  if (!worker) {
    worker = import("tesseract.js").then(({ createWorker }) =>
      createWorker(["eng", "hin"], 1, { workerPath: "/reader/worker.min.js", corePath: "/reader", langPath: "/reader" }).then(async (reader) => {
        await reader.setParameters({ thresholding_method: "2" }); // copes better with uneven light
        return reader;
      })
    );
    worker.catch(() => (worker = null)); // try again next time if it failed to load
  }
  return worker;
}

// Gives two copies of the picture: one as it is, and one cleaned up so coloured buttons are easy to read.
async function prepare(file) {
  const picture = await createImageBitmap(file);
  const scale = Math.min(1, 1800 / Math.max(picture.width, picture.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(picture.width * scale);
  canvas.height = Math.round(picture.height * scale);
  const pen = canvas.getContext("2d", { willReadFrequently: true });
  pen.drawImage(picture, 0, 0, canvas.width, canvas.height);
  const { data } = pen.getImageData(0, 0, canvas.width, canvas.height);
  const cleaned = document.createElement("canvas");
  cleaned.width = canvas.width;
  cleaned.height = canvas.height;
  const pixels = cleanPicture(data, canvas.width, canvas.height);
  cleaned.getContext("2d").putImageData(new ImageData(pixels, canvas.width, canvas.height), 0, 0);
  return [cleaned, canvas];
}

// Joins words that sit close together. A wide gap means a different button.
export function joinWords(words) {
  const items = [];
  for (const word of words) {
    const last = items[items.length - 1];
    const height = word.bottom - word.top;
    if (last && last.line === word.line && word.left - last.right < height * 0.9) {
      last.text += " " + word.text;
      last.right = Math.max(last.right, word.right);
      last.top = Math.min(last.top, word.top);
      last.bottom = Math.max(last.bottom, word.bottom);
    } else {
      items.push({ ...word });
    }
  }
  // \p{M} is for Hindi vowel signs, which sit between the letters.
  return items.filter((item) => /[\p{L}\p{M}\p{N}]{2}/u.test(item.text));
}

async function readWords(canvas) {
  const reader = await getWorker();
  const { data } = await reader.recognize(canvas, {}, { blocks: true });
  const words = [];
  let line = 0;
  for (const block of data.blocks || []) {
    for (const paragraph of block.paragraphs) {
      for (const row of paragraph.lines) {
        line++;
        for (const word of row.words) {
          if (word.confidence < 55) continue;
          const { x0, y0, x1, y1 } = word.bbox;
          words.push({ text: word.text, line, left: x0, top: y0, right: x1, bottom: y1 });
        }
      }
    }
  }
  return words;
}

function overlaps(a, b) {
  return a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
}

// Gives back every piece of text and where it is, as a percentage of the picture.
export async function readPicture(file) {
  const [cleaned, original] = await prepare(file);
  const first = joinWords(await readWords(cleaned));
  const second = joinWords(await readWords(original));

  // Each reading catches words the other misses. Where both saw something, keep the longer one.
  const items = [...first];
  for (const item of second) {
    const same = items.filter((other) => overlaps(item, other));
    if (same.every((other) => item.text.length > other.text.length)) {
      for (const other of same) items.splice(items.indexOf(other), 1);
      items.push(item);
    }
  }
  items.sort((a, b) => a.top - b.top || a.left - b.left);

  const found = items.map((item) => ({
    text: item.text,
    left: (item.left / original.width) * 100,
    top: (item.top / original.height) * 100,
    width: ((item.right - item.left) / original.width) * 100,
    height: ((item.bottom - item.top) / original.height) * 100,
  }));
  // The safety check uses everything from both readings, even words we dropped above.
  return { items: found, allText: [...first, ...second].map((item) => item.text).join(" \n ") };
}

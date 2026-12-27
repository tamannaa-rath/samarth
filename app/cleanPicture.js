// Turns any picture into plain black words on white, so coloured buttons can be read too.
// 1. In each small square, find the most common shade: that is the background.
// 2. Anything that stands out from it becomes black. Everything else becomes white.
// 3. Remove black shapes too big to be letters, such as the edges of buttons.
const SQUARE = 24;

export function cleanPicture(pixels, width, height) {
  const ink = new Uint8Array(width * height);

  for (let top = 0; top < height; top += SQUARE) {
    for (let left = 0; left < width; left += SQUARE) {
      const count = new Array(16).fill(0);
      const total = new Array(16).fill(0);
      const bottom = Math.min(top + SQUARE, height);
      const right = Math.min(left + SQUARE, width);
      const each = (use) => {
        for (let y = top; y < bottom; y++) for (let x = left; x < right; x++) use(y * width + x);
      };
      const shade = (i) => 0.3 * pixels[i * 4] + 0.59 * pixels[i * 4 + 1] + 0.11 * pixels[i * 4 + 2];
      each((i) => {
        const group = Math.min(15, Math.floor(shade(i) / 16));
        count[group]++;
        total[group] += shade(i);
      });
      const most = count.indexOf(Math.max(...count));
      const background = total[most] / count[most];
      each((i) => (ink[i] = Math.abs(shade(i) - background) > 60 ? 1 : 0));
    }
  }

  removeBigShapes(ink, width, height);

  const clean = new Uint8ClampedArray(width * height * 4);
  for (let i = 0; i < ink.length; i++) {
    clean.fill(ink[i] ? 0 : 255, i * 4, i * 4 + 3);
    clean[i * 4 + 3] = 255;
  }
  return clean;
}

// Finds each joined-up black shape, and rubs out the ones that are too big or too thin to be letters.
function removeBigShapes(ink, width, height) {
  const seen = new Uint8Array(ink.length);
  for (let start = 0; start < ink.length; start++) {
    if (!ink[start] || seen[start]) continue;
    const shape = [start];
    seen[start] = 1;
    let [minX, maxX, minY, maxY] = [width, 0, height, 0];
    for (let n = 0; n < shape.length; n++) {
      const x = shape[n] % width;
      const y = (shape[n] - x) / width;
      [minX, maxX, minY, maxY] = [Math.min(minX, x), Math.max(maxX, x), Math.min(minY, y), Math.max(maxY, y)];
      for (const [nx, ny] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
        const next = ny * width + nx;
        if (nx < 0 || ny < 0 || nx >= width || ny >= height || !ink[next] || seen[next]) continue;
        seen[next] = 1;
        shape.push(next);
      }
    }
    const [w, h] = [maxX - minX + 1, maxY - minY + 1];
    if (h > height * 0.08 || w > width * 0.35 || (w > width * 0.12 && h < 12)) for (const i of shape) ink[i] = 0;
  }
}

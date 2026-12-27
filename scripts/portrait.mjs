/** Sample Rohan's supplied portrait for the point renderer. The original
 * colour photo isn't needed at runtime. Run from the project root with
 * node scripts/portrait.mjs local-portraits/rohan.png.
 */
import sharp from "sharp";
import { writeFile } from "node:fs/promises";

const width = 420, height = 514;
const rgb = await sharp(process.argv[2]).extract({ left: 0, top: 36, width: 1024, height: 1253 })
  .removeAlpha().resize(width, height).raw().toBuffer();
const light = new Uint8Array(width * height);
const clamp = n => Math.min(1, Math.max(0, n));
for (let i = 0; i < light.length; i++) {
  const [r,g,b] = rgb.subarray(i * 3, i * 3 + 3);
  // Key out the blue backdrop and retain the lighter blue fabric.
  if (b-r > 48 && r < 146 && b-g > 28) continue;
  light[i] = Math.round(.3 * r + .57 * g + .13 * b);
}
const weights = new Uint8Array(light.length);
for (let i = 0; i < light.length; i++) {
  if (!light[i]) continue;
  const x = i % width, y = Math.floor(i / width);
  let area = 0, edge = 0;
  for (let a = -4; a <= 4; a++) {
    for (let b = -4; b <= 4; b++) {
      const l = light[i + a * width + b] || 0;
      area += l / 81;
      if (l === 0) edge++;
    }
  }
  const contrast = light[i] + (light[i] - area) * 1.65;
  const tone = light[i] < 95 ? .04 + Math.pow(Math.max(0, contrast) / 115, 1.75) :
    .08 + .91 * Math.pow(clamp((contrast - 112) / 123), 1.65);
  const rim = Math.min(.40, edge / 79);
  const falloff = clamp((height-y)/115) * clamp(Math.min(x,width-x)/35);
  weights[i] = Math.round(255 * clamp(tone + rim) * falloff);
}
await writeFile("public/portrait.bin", weights);

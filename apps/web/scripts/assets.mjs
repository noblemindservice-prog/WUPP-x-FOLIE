/**
 * Rebuilds the studio's media from the truncated files committed to this repo.
 *
 * Every one of them is exactly 196608 bytes — 192 KiB — and stops four bytes before the end of
 * its third IDAT chunk, with no IEND. zlib still yields the scanlines that did arrive, so each
 * image is rebuilt at the height that survived:
 *
 *   wupp-logo    523 of 633 rows    car-rs7      238 of 382
 *   car-rs5      257 of 533         wrap-detail  203 of 440
 *
 * The logo gets two repairs on top: its ring is closed by mirroring the top arc into the missing
 * band, and its baked-in black background is keyed out, because the mark has to sit in a nav bar
 * and on an og card, not only on a black square.
 *
 * Run: node apps/web/scripts/assets.mjs
 */
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = join(HERE, '../../../legacy-landing/assets');
const OUT = join(HERE, '../public/media');

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};

const chunk = (type, payload) => {
  const body = Buffer.concat([Buffer.from(type, 'latin1'), payload]);
  const len = Buffer.alloc(4);
  len.writeUInt32BE(payload.length);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
};

const CHANNELS = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 };

/** Pulls whatever scanlines survived a truncated PNG. */
function salvage(file) {
  const d = readFileSync(join(SRC, file));
  const width = d.readUInt32BE(16);
  const height = d.readUInt32BE(20);
  const depth = d.readUInt8(24);
  const colour = d.readUInt8(25);

  const parts = [];
  let i = 8;
  while (i + 8 <= d.length) {
    const len = d.readUInt32BE(i);
    const type = d.subarray(i + 4, i + 8).toString('latin1');
    // the final chunk is cut short: take the bytes that are there
    const payload = d.subarray(i + 8, Math.min(i + 8 + len, d.length));
    if (type === 'IDAT') parts.push(payload);
    i += 8 + len + 4;
  }

  let raw = Buffer.alloc(0);
  try {
    raw = zlib.inflateSync(Buffer.concat(parts), { finishFlush: zlib.constants.Z_SYNC_FLUSH });
  } catch (e) {
    throw new Error(`${file}: no scanlines recovered (${e.message})`);
  }

  const stride = width * CHANNELS[colour] * (depth / 8) + 1;
  const rows = Math.floor(raw.length / stride);
  if (rows < 2) throw new Error(`${file}: only ${rows} row(s) recovered`);
  return { width, height, depth, colour, stride, rows, raw: raw.subarray(0, rows * stride) };
}

/** Undoes PNG line filters so pixels can be edited, then re-emits unfiltered lines. */
function toPixels({ width, stride, rows, raw, colour }) {
  const ch = CHANNELS[colour];
  const out = Buffer.alloc(rows * width * ch);
  let prev = Buffer.alloc(width * ch);
  for (let y = 0; y < rows; y++) {
    const filter = raw[y * stride];
    const line = Buffer.from(raw.subarray(y * stride + 1, (y + 1) * stride));
    for (let x = 0; x < line.length; x++) {
      const a = x >= ch ? line[x - ch] : 0;
      const b = prev[x];
      const c = x >= ch ? prev[x - ch] : 0;
      let v = line[x];
      if (filter === 1) v += a;
      else if (filter === 2) v += b;
      else if (filter === 3) v += (a + b) >> 1;
      else if (filter === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a);
        const pb = Math.abs(p - b);
        const pc = Math.abs(p - c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      line[x] = v & 0xff;
    }
    line.copy(out, y * width * ch);
    prev = line;
  }
  return out;
}

function encode(pixels, width, rows, ch) {
  const colour = ch === 4 ? 6 : 2;
  const body = Buffer.alloc(rows * (width * ch + 1));
  for (let y = 0; y < rows; y++) {
    body[y * (width * ch + 1)] = 0;
    pixels.copy(body, y * (width * ch + 1) + 1, y * width * ch, (y + 1) * width * ch);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(rows, 4);
  ihdr.writeUInt8(8, 8);
  ihdr.writeUInt8(colour, 9);
  return Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(body, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

const px = (buf, w, ch, x, y) => (y * w + x) * ch;

function buildLogo() {
  const s = salvage('wupp-logo.png');
  const { width, height, rows } = s;
  const ch = 4;
  const got = toPixels(s);
  const full = Buffer.alloc(height * width * ch);
  got.copy(full);

  // close the ring: mirror the top band down into the missing rows, feathering the seam
  const missing = height - rows;
  const FEATHER = 40;
  for (let y = 0; y < missing + FEATHER; y++) {
    const dest = height - 1 - y;
    if (dest < 0) break;
    const src = y;
    for (let x = 0; x < width; x++) {
      const di = px(full, width, ch, x, dest);
      const si = px(got, width, ch, x, src);
      if (dest < rows) {
        // inside the surviving rows: blend, so the mirrored band meets real pixels smoothly
        const t = (dest - (rows - FEATHER)) / FEATHER;
        if (t <= 0) continue;
        for (let k = 0; k < ch; k++)
          full[di + k] = Math.round(full[di + k] * (1 - t) + got[si + k] * t);
      } else {
        for (let k = 0; k < ch; k++) full[di + k] = got[si + k];
      }
    }
  }

  // key out the baked-in black background by luminance, un-premultiplying so the glow keeps colour
  const LO = 10;
  const HI = 52;
  for (let i = 0; i < full.length; i += ch) {
    const lum = Math.max(full[i], full[i + 1], full[i + 2]);
    const alpha = Math.min(1, Math.max(0, (lum - LO) / (HI - LO)));
    const safe = Math.max(alpha, 0.25);
    for (let k = 0; k < 3; k++) full[i + k] = Math.min(255, Math.round(full[i + k] / safe));
    full[i + 3] = Math.round(alpha * 255);
  }
  return encode(full, width, height, ch);
}

/** Crops a salvaged photo to its intact rows, then to 16:9 from the top. */
function buildPhoto(file) {
  const s = salvage(file);
  const ch = CHANNELS[s.colour];
  const got = toPixels(s);
  const wanted = Math.min(s.rows, Math.round((s.width * 9) / 16));
  const out = Buffer.alloc(wanted * s.width * 3);
  for (let y = 0; y < wanted; y++) {
    for (let x = 0; x < s.width; x++) {
      const si = px(got, s.width, ch, x, y);
      const di = (y * s.width + x) * 3;
      out[di] = got[si];
      out[di + 1] = got[si + 1];
      out[di + 2] = got[si + 2];
    }
  }
  return encode(out, s.width, wanted, 3);
}

mkdirSync(OUT, { recursive: true });
const written = [];
const write = (name, buf) => {
  writeFileSync(join(OUT, name), buf);
  written.push([name, buf.length, createHash('sha256').update(buf).digest('hex').slice(0, 8)]);
};

write('wupp-logo.png', buildLogo());
for (const [src, out] of [
  ['car-rs5.png', 'wrap-rs5.png'],
  ['car-rs7.png', 'wrap-rs7.png'],
  ['wrap-detail.png', 'wrap-detail.png'],
]) {
  write(out, buildPhoto(src));
}

for (const [name, size, hash] of written) {
  console.log(`${name.padEnd(18)} ${String(size).padStart(8)} bytes  ${hash}`);
}

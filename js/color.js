const PALETTES = {
  gameboy: [[15, 56, 15], [48, 98, 48], [139, 172, 15], [155, 188, 15]],
  mono: [[0, 0, 0], [255, 255, 255]],
  nes: [
    [0, 0, 0], [255, 255, 255], [188, 188, 188], [124, 124, 124],
    [168, 16, 0], [228, 0, 88], [248, 120, 88], [248, 184, 0],
    [0, 168, 0], [0, 88, 0], [0, 88, 248], [60, 188, 252],
    [104, 68, 252], [216, 0, 204], [136, 20, 0], [252, 216, 168]
  ],
  sepia: [[44, 28, 16], [112, 75, 45], [184, 140, 96], [236, 214, 176]],
  pico8: [
    [0, 0, 0], [29, 43, 83], [126, 37, 83], [0, 135, 81],
    [171, 82, 54], [95, 87, 79], [194, 195, 199], [255, 241, 232],
    [255, 0, 77], [255, 163, 0], [255, 236, 39], [0, 228, 54],
    [41, 173, 255], [131, 118, 156], [255, 119, 168], [255, 204, 170]
  ]
};

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5]
];

function clamp(v) {
  return Math.max(0, Math.min(255, v));
}

function cloneImage(src) {
  return new ImageData(new Uint8ClampedArray(src.data), src.width, src.height);
}

function toGrayscale(src) {
  const out = cloneImage(src);
  const d = out.data;
  for (let i = 0; i < d.length; i += 4) {
    const y = Math.round(0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]);
    d[i] = y;
    d[i + 1] = y;
    d[i + 2] = y;
  }
  return out;
}

function adjustBrightnessContrast(src, brightness, contrast) {
  const out = cloneImage(src);
  const d = out.data;
  for (let i = 0; i < d.length; i += 4) {
    d[i] = clamp(Math.round((d[i] - 128) * contrast + 128 + brightness));
    d[i + 1] = clamp(Math.round((d[i + 1] - 128) * contrast + 128 + brightness));
    d[i + 2] = clamp(Math.round((d[i + 2] - 128) * contrast + 128 + brightness));
  }
  return out;
}

function nearestColor(r, g, b, palette) {
  let best = palette[0];
  let bestDist = Infinity;
  for (let k = 0; k < palette.length; k++) {
    const dr = r - palette[k][0];
    const dg = g - palette[k][1];
    const db = b - palette[k][2];
    const dist = dr * dr + dg * dg + db * db;
    if (dist < bestDist) {
      bestDist = dist;
      best = palette[k];
    }
  }
  return best;
}

function quantizePalette(src, palette) {
  const out = cloneImage(src);
  const d = out.data;
  for (let i = 0; i < d.length; i += 4) {
    const c = nearestColor(d[i], d[i + 1], d[i + 2], palette);
    d[i] = c[0];
    d[i + 1] = c[1];
    d[i + 2] = c[2];
  }
  return out;
}

function threshold(src, T) {
  const out = cloneImage(src);
  const d = out.data;
  for (let i = 0; i < d.length; i += 4) {
    const y = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
    const v = y >= T ? 255 : 0;
    d[i] = v;
    d[i + 1] = v;
    d[i + 2] = v;
  }
  return out;
}

function ditherBayer4x4(src, palette) {
  const out = cloneImage(src);
  const d = out.data;
  const w = src.width;
  const spread = 64;
  for (let y = 0; y < src.height; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const offset = (BAYER_4X4[y % 4][x % 4] / 16 - 0.5) * spread;
      const c = nearestColor(
        clamp(d[i] + offset),
        clamp(d[i + 1] + offset),
        clamp(d[i + 2] + offset),
        palette
      );
      d[i] = c[0];
      d[i + 1] = c[1];
      d[i + 2] = c[2];
    }
  }
  return out;
}

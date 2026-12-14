/* =========================================================
   morphology.js  |  PEMILIK: Anggota 5  |  Morfologi Citra (Pertemuan 11)
   ========================================================= */

/**
 * Dilation dengan structuring element persegi size x size (size ganjil: 1,3,5).
 * Piksel hasil = 255 jika ADA minimal satu tetangga dalam SE yang bernilai 255.
 * @param {ImageData} mask  mask biner (0/255)
 * @param {number} size
 * @returns {ImageData}     mask baru
 */
function dilate(mask, size = 3) {
  const w = mask.width;
  const h = mask.height;
  const src = mask.data;
  const out = new ImageData(w, h);
  const dst = out.data;

  // Pastikan ukuran SE ganjil >= 1 (misal 1, 3, 5)
  const rawSize = Math.max(1, Math.floor(Number(size) || 1));
  const oddSize = rawSize % 2 === 0 ? rawSize + 1 : rawSize;
  const radius = Math.floor(oddSize / 2);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let adaTepi = false;

      if (radius === 0) {
        // SE 1x1 hanya memeriksa piksel pusat itu sendiri
        adaTepi = src[(y * w + x) * 4] >= 128;
      } else {
        for (let sy = -radius; sy <= radius && !adaTepi; sy++) {
          const ny = y + sy;
          if (ny < 0 || ny >= h) continue;

          for (let sx = -radius; sx <= radius; sx++) {
            const nx = x + sx;
            if (nx < 0 || nx >= w) continue;

            if (src[(ny * w + nx) * 4] >= 128) {
              adaTepi = true;
              break;
            }
          }
        }
      }

      const val = adaTepi ? 255 : 0;
      const idx = (y * w + x) * 4;
      dst[idx] = val;
      dst[idx + 1] = val;
      dst[idx + 2] = val;
      dst[idx + 3] = 255;
    }
  }

  return out;
}

// OPSIONAL (A5): erode(mask, size), opening(mask, size), closing(mask, size)
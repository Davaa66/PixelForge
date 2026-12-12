/* =========================================================
   geometry.js  |  PEMILIK: Reza juansyahputra  |  Transformasi Geometri (Pertemuan 7)
   Aturan: fungsi terima ImageData, kembalikan ImageData BARU.
   Jangan ubah ImageData masukan.
   ========================================================= */

// Indeks awal piksel (x, y) pada array RGBA.
function pixelIndex(x, y, w) {
  return (y * w + x) * 4;
}

/**
 * Kecilkan gambar jadi grid sprite dengan inverse mapping + rata-rata blok.
 *
 * Matriks skala (tujuan -> sumber) adalah [[sx,0,0],[0,sy,0],[0,0,1]]
 * dengan sx = lebarSumber / gridW dan sy = tinggiSumber / gridH.
 * Untuk piksel hasil (xb, yb), titik asalnya di sumber adalah (xb*sx, yb*sy).
 * Satu piksel hasil mewakili blok sx x sy piksel sumber, jadi warnanya
 * diambil dari RATA-RATA seluruh piksel dalam blok itu.
 *
 * @param {ImageData} src  citra asli
 * @param {number} gridW   lebar grid hasil 
 * @returns {ImageData}    citra kecil gridW x gridH
 */
function downscale(src, gridW) {
  const w = src.width;
  const h = src.height;

  // Lebar grid dijaga 1..w (tidak boleh lebih besar dari citra asli)
  const outW = Math.max(1, Math.min(Math.round(gridW), w));
  // Tinggi dari rasio agar proporsi gambar tidak berubah
  const outH = Math.max(1, Math.round((outW * h) / w));

  const sx = w / outW; // faktor skala horizontal (sumber per piksel hasil)
  const sy = h / outH; // faktor skala vertikal

  const out = new ImageData(outW, outH);
  const s = src.data;
  const d = out.data;

  for (let yb = 0; yb < outH; yb++) {
    // Batas blok asal pada sumbu Y (pemetaan mundur)
    const y0 = Math.floor(yb * sy);
    const y1 = Math.min(h, Math.max(y0 + 1, Math.ceil((yb + 1) * sy)));

    for (let xb = 0; xb < outW; xb++) {
      // Batas blok asal pada sumbu X (pemetaan mundur)
      const x0 = Math.floor(xb * sx);
      const x1 = Math.min(w, Math.max(x0 + 1, Math.ceil((xb + 1) * sx)));

      // Rata-rata warna tertimbang alpha agar piksel transparan tidak
      // menggelapkan warna (penting untuk PNG transparan)
      let r = 0, g = 0, b = 0, a = 0, n = 0;
      for (let ys = y0; ys < y1; ys++) {
        for (let xs = x0; xs < x1; xs++) {
          const i = pixelIndex(xs, ys, w);
          const al = s[i + 3];
          r += s[i] * al;
          g += s[i + 1] * al;
          b += s[i + 2] * al;
          a += al;
          n++;
        }
      }

      const o = pixelIndex(xb, yb, outW);
      if (a > 0) {
        d[o] = Math.round(r / a);
        d[o + 1] = Math.round(g / a);
        d[o + 2] = Math.round(b / a);
      }
      d[o + 3] = Math.round(a / n);
    }
  }
  return out;
}

/**
 * Besarkan gambar dengan nearest neighbor (inverse mapping).
 * Untuk piksel hasil (xb, yb), asalnya adalah (floor(xb/factor), floor(yb/factor)).
 * Tanpa interpolasi, sehingga tiap piksel menjadi blok persegi dan tepi tetap tegas.
 *
 * @param {ImageData} src
 * @param {number} factor  
 * @returns {ImageData}    
 */
function upscale(src, factor) {
  const f = Math.max(1, Math.floor(factor));
  const w = src.width;
  const h = src.height;
  const outW = w * f;
  const outH = h * f;

  const out = new ImageData(outW, outH);

  // Satu piksel RGBA = satu bilangan 32-bit, jadi cukup menyalin satu nilai.
  // Urutan byte tidak berpengaruh karena nilai disalin utuh.
  const s32 = new Uint32Array(src.data.buffer, src.data.byteOffset, w * h);
  const d32 = new Uint32Array(out.data.buffer, out.data.byteOffset, outW * outH);

  for (let yb = 0; yb < outH; yb++) {
    const barisSumber = Math.floor(yb / f) * w;
    const barisHasil = yb * outW;
    for (let xb = 0; xb < outW; xb++) {
      d32[barisHasil + xb] = s32[barisSumber + Math.floor(xb / f)];
    }
  }
  return out;
}

/**
 * Matriks skala 3x3 untuk panel info.
 * Bentuk: [[sx,0,0],[0,sy,0],[0,0,1]]
 * sx dan sy adalah faktor pemetaan mundur (piksel sumber per piksel hasil).
 */
function getScaleMatrix(srcW, srcH, gridW, gridH) {
  const sx = srcW / gridW, sy = srcH / gridH;
  return [[sx, 0, 0], [0, sy, 0], [0, 0, 1]];
}

/**
 * OPSIONAL: flip horizontal memakai matriks refleksi Fx = -1.
 * Dengan pemetaan mundur dan pusat di tengah citra: xs = (w - 1) - xb.
 * Matriks refleksi: [[-1,0,w-1],[0,1,0],[0,0,1]]
 */
function flipHorizontal(src) {
  const w = src.width;
  const h = src.height;
  const out = new ImageData(w, h);
  for (let yb = 0; yb < h; yb++) {
    for (let xb = 0; xb < w; xb++) {
      const is = pixelIndex(w - 1 - xb, yb, w);
      const io = pixelIndex(xb, yb, w);
      out.data[io] = src.data[is];
      out.data[io + 1] = src.data[is + 1];
      out.data[io + 2] = src.data[is + 2];
      out.data[io + 3] = src.data[is + 3];
    }
  }
  return out;
}

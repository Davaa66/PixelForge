/* =========================================================
   morphology.js  |  PEMILIK: Anggota 5  |  Morfologi Citra (Pertemuan 11)
   ========================================================= */

/**
 * Helper internal untuk menjalankan dilasi atau erosi pada mask biner (0/255)
 * menggunakan structuring element persegi size x size (size ganjil: 1, 3, 5).
 *
 * @param {ImageData} mask     mask biner (0/255)
 * @param {number} size        ukuran SE (1, 3, 5)
 * @param {boolean} isDilate   true = dilasi, false = erosi
 * @returns {ImageData}        mask baru (input tidak diubah)
 */
function morphOp(mask, size = 3, isDilate = true) {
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
      let hasil = !isDilate;

      for (let sy = -radius; sy <= radius; sy++) {
        const ny = y + sy;
        let selesai = false;

        for (let sx = -radius; sx <= radius; sx++) {
          const nx = x + sx;
          const dalamBatas = nx >= 0 && nx < w && ny >= 0 && ny < h;
          const tepi = dalamBatas && src[(ny * w + nx) * 4] >= 128;

          if (isDilate && tepi) {
            // Dilasi: cukup 1 tetangga bernilai tepi (255) -> pusat jadi 255
            hasil = true;
            selesai = true;
            break;
          }
          if (!isDilate && !tepi) {
            // Erosi: jika ada 1 saja tetangga bernilai 0 (atau di luar batas) -> pusat jadi 0
            hasil = false;
            selesai = true;
            break;
          }
        }
        if (selesai) break;
      }

      const val = hasil ? 255 : 0;
      const idx = (y * w + x) * 4;
      dst[idx] = val;
      dst[idx + 1] = val;
      dst[idx + 2] = val;
      dst[idx + 3] = 255;
    }
  }

  return out;
}

/**
 * Dilation dengan structuring element persegi size x size (size ganjil: 1,3,5).
 * Piksel hasil = 255 jika ADA minimal satu tetangga dalam SE yang bernilai 255.
 * @param {ImageData} mask  mask biner (0/255)
 * @param {number} size
 * @returns {ImageData}     mask baru
 */
function dilate(mask, size = 3) {
  return morphOp(mask, size, true);
}

/**
 * Erosion dengan structuring element persegi size x size.
 * Piksel hasil = 255 hanya jika SEMUA tetangga dalam SE bernilai 255.
 * @param {ImageData} mask  mask biner (0/255)
 * @param {number} size
 * @returns {ImageData}     mask baru
 */
function erode(mask, size = 3) {
  return morphOp(mask, size, false);
}

/**
 * Opening (Erosion -> Dilation): menghapus bintik noise kecil pada mask tepi.
 * @param {ImageData} mask
 * @param {number} size
 * @returns {ImageData}
 */
function opening(mask, size = 3) {
  return dilate(erode(mask, size), size);
}

/**
 * Closing (Dilation -> Erosion): menyambung celah kecil pada garis tepi yang terputus.
 * @param {ImageData} mask
 * @param {number} size
 * @returns {ImageData}
 */
function closing(mask, size = 3) {
  return erode(dilate(mask, size), size);
}
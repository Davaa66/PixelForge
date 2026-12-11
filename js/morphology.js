/* =========================================================
   morphology.js  |  PEMILIK: Anggota 5  |  Morfologi Citra (Pertemuan 11)
   ========================================================= */

/**
 * Dilation dengan structuring element persegi size x size (size ganjil: 1,3,5).
 * Piksel hasil = 255 jika ADA minimal satu tetangga dalam SE yang bernilai 255.
 * @param {ImageData} mask  mask biner (0/255)
 * @param {number} size
 * @returns {ImageData}     mask baru
 * TODO (A5)
 */
function dilate(mask, size) {
  return mask; // STUB
}

// OPSIONAL (A5): erode(mask, size), opening(mask, size), closing(mask, size)

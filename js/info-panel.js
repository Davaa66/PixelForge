/* =========================================================
   info-panel.js  |  PEMILIK: Anggota 5  |  Panel informasi teknis
   Dipanggil main.js setiap pipeline selesai.
   info = { gridW, gridH, matrix, paletteName, palette, kernels, edgeThreshold, seSize }
   ========================================================= */

function matrixToTable(m, digits = 2) {
  if (!Array.isArray(m) || m.length === 0) return '<p>-</p>';
  const rows = m.map(
    (r) =>
      '<tr>' +
      r
        .map((v) => {
          const t = Number(v).toFixed(digits);
          return `<td>${t.includes('.') ? t.replace(/\.?0+$/, '') : t}</td>`;
        })
        .join('') +
      '</tr>'
  );
  return `<table>${rows.join('')}</table>`;
}

function rgbToHex(r, g, b) {
  const hex = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
  return `#${hex(r)}${hex(g)}${hex(b)}`.toUpperCase();
}

function renderInfoPanel(info) {
  const el = document.getElementById('infoPanel');
  if (!el || !info) return;

  const palette = Array.isArray(info.palette) ? info.palette : [];
  const swatches = palette
    .map((c) => {
      const hex = rgbToHex(c[0], c[1], c[2]);
      return `<span class="swatch" style="background:rgb(${c[0]},${c[1]},${c[2]})" title="${hex} / rgb(${c.join(',')})"></span>`;
    })
    .join('');

  const colorList = palette.map((c) => rgbToHex(c[0], c[1], c[2])).join(', ');
  const gx = info.kernels && info.kernels.gx ? info.kernels.gx : [];
  const gy = info.kernels && info.kernels.gy ? info.kernels.gy : [];

  el.innerHTML = `
    <h3>Grid sprite</h3>
    <p>${info.gridW} x ${info.gridH} piksel</p>
    <h3>Matriks skala 3x3</h3>
    ${matrixToTable(info.matrix)}
    <h3>Palet: ${info.paletteName} (${palette.length} warna)</h3>
    <div class="swatches">${swatches}</div>
    <p style="font-size: 0.95rem; color: var(--leaf); margin: 6px 0 0;">${colorList || '-'}</p>
    <h3>Kernel Sobel Gx</h3>
    ${matrixToTable(gx, 0)}
    <h3>Kernel Sobel Gy</h3>
    ${matrixToTable(gy, 0)}
    <h3>Parameter</h3>
    <p>Threshold tepi: ${info.edgeThreshold}<br>Structuring element: ${info.seSize}x${info.seSize}</p>
  `;
}
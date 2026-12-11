/* =========================================================
   info-panel.js  |  PEMILIK: Anggota 5  |  Panel informasi teknis
   Dipanggil main.js setiap pipeline selesai.
   info = { gridW, gridH, matrix, paletteName, palette, kernels, edgeThreshold, seSize }
   ========================================================= */

function matrixToTable(m, digits = 2) {
  const rows = m.map(r => '<tr>' + r.map(v => `<td>${Number(v).toFixed(digits).replace(/\.?0+$/, '')}</td>`).join('') + '</tr>');
  return `<table>${rows.join('')}</table>`;
}

function renderInfoPanel(info) {
  const el = document.getElementById('infoPanel');
  const swatches = info.palette
    .map(c => `<span class="swatch" style="background:rgb(${c[0]},${c[1]},${c[2]})" title="rgb(${c.join(',')})"></span>`)
    .join('');

  el.innerHTML = `
    <h3>Grid sprite</h3>
    <p>${info.gridW} x ${info.gridH} piksel</p>
    <h3>Matriks skala 3x3</h3>
    ${matrixToTable(info.matrix)}
    <h3>Palet: ${info.paletteName} (${info.palette.length} warna)</h3>
    <div class="swatches">${swatches}</div>
    <h3>Kernel Sobel Gx</h3>
    ${matrixToTable(info.kernels.gx, 0)}
    <h3>Kernel Sobel Gy</h3>
    ${matrixToTable(info.kernels.gy, 0)}
    <h3>Parameter</h3>
    <p>Threshold tepi: ${info.edgeThreshold}<br>Structuring element: ${info.seSize}x${info.seSize}</p>
  `;
}

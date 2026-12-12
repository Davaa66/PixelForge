const $ = (id) => document.getElementById(id);

const canvasOriginal = $('canvasOriginal');
const canvasResult = $('canvasResult');
const ctxOriginal = canvasOriginal.getContext('2d', { willReadFrequently: true });
const ctxResult = canvasResult.getContext('2d');

let originalData = null;
let sourceName = 'gambar';
let frameQueued = false;

const DEFAULTS = {
  gridW: 48, paletteSelect: 'gameboy', brightness: 0, contrast: 1,
  outlineOn: true, flipOn: false, edgeThreshold: 100, seSize: 3,
  scale: 8, viewMode: 'sprite'
};

function drawPlaceholder(canvas, ctx, text) {
  canvas.width = 320;
  canvas.height = 240;
  ctx.fillStyle = '#1b1f2b';
  ctx.fillRect(0, 0, 320, 240);
  ctx.fillStyle = '#8f9bb8';
  ctx.font = '18px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(text, 160, 125);
}

function setStatus(msg, isError = false) {
  const el = $('status');
  el.textContent = msg;
  el.classList.toggle('error', isError);
}

function fillPaletteSelect() {
  const sel = $('paletteSelect');
  sel.innerHTML = '';
  Object.keys(PALETTES).forEach((name) => {
    const opt = document.createElement('option');
    opt.value = name;
    opt.textContent = name;
    sel.appendChild(opt);
  });
}

function setOriginalFromCanvas(label) {
  originalData = ctxOriginal.getImageData(0, 0, canvasOriginal.width, canvasOriginal.height);
  sourceName = label;
  $('downloadBtn').disabled = false;
  schedulePipeline();
}

function handleFile(file) {
  if (!file) return;
  if (!/^image\/(png|jpe?g)$/.test(file.type)) {
    setStatus('Format tidak didukung. Pilih file PNG, JPG, atau JPEG.', true);
    return;
  }
  const img = new Image();
  img.onload = () => {
    const maxSide = 800;
    const ratio = Math.min(1, maxSide / Math.max(img.width, img.height));
    const w = Math.max(1, Math.round(img.width * ratio));
    const h = Math.max(1, Math.round(img.height * ratio));
    canvasOriginal.width = w;
    canvasOriginal.height = h;
    ctxOriginal.drawImage(img, 0, 0, w, h);
    URL.revokeObjectURL(img.src);
    setOriginalFromCanvas(file.name.replace(/\.[^.]+$/, ''));
  };
  img.onerror = () => setStatus('Gambar tidak bisa dibaca. Coba file lain.', true);
  img.src = URL.createObjectURL(file);
}

function loadSample() {
  const w = 320, h = 240, c = ctxOriginal;
  canvasOriginal.width = w;
  canvasOriginal.height = h;
  const sky = c.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#4a90d9');
  sky.addColorStop(1, '#bfe3ff');
  c.fillStyle = sky; c.fillRect(0, 0, w, h);
  c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(240, 60, 28, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#3c9d4e'; c.beginPath(); c.moveTo(0, h); c.lineTo(90, 110); c.lineTo(200, h); c.fill();
  c.fillStyle = '#2b7a3d'; c.beginPath(); c.moveTo(120, h); c.lineTo(230, 130); c.lineTo(w, h); c.fill();
  c.fillStyle = '#b5532f'; c.fillRect(40, 150, 60, 50);
  c.fillStyle = '#7a2e1a'; c.beginPath(); c.moveTo(34, 150); c.lineTo(70, 115); c.lineTo(106, 150); c.fill();
  c.fillStyle = '#f3e9c6'; c.fillRect(62, 172, 16, 28);
  setOriginalFromCanvas('contoh');
}

function applyOutline(image, mask, palette) {
  const out = new ImageData(new Uint8ClampedArray(image.data), image.width, image.height);
  const dark = palette.reduce((a, b) => (a[0] + a[1] + a[2] <= b[0] + b[1] + b[2] ? a : b));
  for (let i = 0; i < mask.data.length; i += 4) {
    if (mask.data[i] === 255) {
      out.data[i] = dark[0];
      out.data[i + 1] = dark[1];
      out.data[i + 2] = dark[2];
      out.data[i + 3] = 255;
    }
  }
  return out;
}

function schedulePipeline() {
  if (frameQueued) return;
  frameQueued = true;
  requestAnimationFrame(() => {
    frameQueued = false;
    runPipeline();
  });
}

function runPipeline() {
  if (!originalData) return;
  const t0 = performance.now();

  try {
    const gridW = Number($('gridW').value);
    const paletteName = $('paletteSelect').value;
    const palette = PALETTES[paletteName];
    const brightness = Number($('brightness').value);
    const contrast = Number($('contrast').value);
    const outlineOn = $('outlineOn').checked;
    const flipOn = $('flipOn').checked;
    const edgeThr = Number($('edgeThreshold').value);
    const seSize = Number($('seSize').value);
    const scale = Number($('scale').value);
    const viewMode = $('viewMode').value;

    const small = downscale(originalData, gridW);
    const gray = toGrayscale(small);

    let shown;
    if (viewMode === 'gray') {
      shown = gray;
    } else if (viewMode === 'edges') {
      shown = sobelEdge(gray, edgeThr);
    } else if (viewMode === 'dilated') {
      shown = dilate(sobelEdge(gray, edgeThr), seSize);
    } else {
      const adjusted = adjustBrightnessContrast(small, brightness, contrast);
      shown = quantizePalette(adjusted, palette);
      if (outlineOn) {
        const mask = dilate(sobelEdge(gray, edgeThr), seSize);
        shown = applyOutline(shown, mask, palette);
      }
    }

    if (flipOn) shown = flipHorizontal(shown);
    const big = upscale(shown, scale);
    canvasResult.width = big.width;
    canvasResult.height = big.height;
    ctxResult.putImageData(big, 0, 0);

    renderInfoPanel({
      gridW: small.width,
      gridH: small.height,
      matrix: getScaleMatrix(originalData.width, originalData.height, small.width, small.height),
      paletteName,
      palette,
      kernels: getSobelKernels(),
      edgeThreshold: edgeThr,
      seSize
    });

    const ms = (performance.now() - t0).toFixed(0);
    setStatus(`${sourceName}: grid ${small.width}x${small.height}, hasil ${big.width}x${big.height} px, diproses ${ms} ms`);
  } catch (err) {
    console.error(err);
    setStatus('Terjadi error di pipeline: ' + err.message + ' (lihat Console untuk detail)', true);
  }
}

const outputs = {
  gridW: ['gridWOut'], brightness: ['brightOut'], contrast: ['contrastOut'],
  edgeThreshold: ['edgeOut'], seSize: ['seOut', 'seOut2'], scale: ['scaleOut']
};

Object.keys(outputs).forEach((id) => {
  $(id).addEventListener('input', () => {
    outputs[id].forEach((outId) => { $(outId).textContent = $(id).value; });
    schedulePipeline();
  });
});
['paletteSelect', 'viewMode', 'outlineOn', 'flipOn'].forEach((id) => {
  $(id).addEventListener('change', schedulePipeline);
});

function applyDefaults() {
  $('gridW').value = DEFAULTS.gridW;
  $('paletteSelect').value = DEFAULTS.paletteSelect;
  $('brightness').value = DEFAULTS.brightness;
  $('contrast').value = DEFAULTS.contrast;
  $('outlineOn').checked = DEFAULTS.outlineOn;
  $('flipOn').checked = DEFAULTS.flipOn;
  $('edgeThreshold').value = DEFAULTS.edgeThreshold;
  $('seSize').value = DEFAULTS.seSize;
  $('scale').value = DEFAULTS.scale;
  $('viewMode').value = DEFAULTS.viewMode;
  Object.keys(outputs).forEach((id) => {
    outputs[id].forEach((outId) => { $(outId).textContent = $(id).value; });
  });
}

$('resetBtn').addEventListener('click', () => {
  applyDefaults();
  schedulePipeline();
});

$('downloadBtn').addEventListener('click', () => {
  if (!originalData) return;
  canvasResult.toBlob((blob) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `pixelforge-${$('paletteSelect').value}-${$('gridW').value}px.png`;
    a.click();
    URL.revokeObjectURL(a.href);
  }, 'image/png');
});

$('fileInput').addEventListener('change', (e) => handleFile(e.target.files[0]));
$('sampleBtn').addEventListener('click', loadSample);

const stage = document.querySelector('.stage');
['dragenter', 'dragover'].forEach((ev) => stage.addEventListener(ev, (e) => {
  e.preventDefault();
  stage.classList.add('dragging');
}));
['dragleave', 'drop'].forEach((ev) => stage.addEventListener(ev, (e) => {
  e.preventDefault();
  stage.classList.remove('dragging');
}));
stage.addEventListener('drop', (e) => handleFile(e.dataTransfer.files[0]));

fillPaletteSelect();
applyDefaults();
drawPlaceholder(canvasOriginal, ctxOriginal, 'Belum ada foto');
drawPlaceholder(canvasResult, ctxResult, 'Hasil muncul di sini');

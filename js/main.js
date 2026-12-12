/* =========================================================
   main.js  |  PEMILIK: Dava Bagas M  |  UI & penyambung pipeline
   ========================================================= */

const $ = (id) => document.getElementById(id);

const canvasOriginal = $('canvasOriginal');
const canvasResult = $('canvasResult');
const ctxOriginal = canvasOriginal.getContext('2d', { willReadFrequently: true });
const ctxResult = canvasResult.getContext('2d');

let originalData = null;

const DEFAULTS = {
  gridW: 48, paletteSelect: 'gameboy', brightness: 0, contrast: 1,
  outlineOn: true, flipOn: false, edgeThreshold: 100, seSize: 3, scale: 8
};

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

$('fileInput').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const img = new Image();
  img.onload = () => {
    const maxSide = 800;
    const ratio = Math.min(1, maxSide / Math.max(img.width, img.height));
    const w = Math.round(img.width * ratio);
    const h = Math.round(img.height * ratio);
    canvasOriginal.width = w;
    canvasOriginal.height = h;
    ctxOriginal.drawImage(img, 0, 0, w, h); // hanya menampilkan, bukan pemrosesan
    originalData = ctxOriginal.getImageData(0, 0, w, h);
    URL.revokeObjectURL(img.src);
    runPipeline();
  };
  img.src = URL.createObjectURL(file);
});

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

function runPipeline() {
  if (!originalData) return;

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

  const small = downscale(originalData, gridW);

  const adjusted = adjustBrightnessContrast(small, brightness, contrast);
  let sprite = quantizePalette(adjusted, palette);

  if (outlineOn) {
    const gray = toGrayscale(small);
    let mask = sobelEdge(gray, edgeThr);
    mask = dilate(mask, seSize);
    sprite = applyOutline(sprite, mask, palette);
  }

  if (flipOn) sprite = flipHorizontal(sprite);
  const big = upscale(sprite, scale);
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
}

const outputs = {
  gridW: ['gridWOut'], brightness: ['brightOut'], contrast: ['contrastOut'],
  edgeThreshold: ['edgeOut'], seSize: ['seOut', 'seOut2'], scale: ['scaleOut']
};

Object.keys(outputs).forEach((id) => {
  $(id).addEventListener('input', () => {
    outputs[id].forEach((outId) => { $(outId).textContent = $(id).value; });
    runPipeline();
  });
});
$('paletteSelect').addEventListener('change', runPipeline);
$('outlineOn').addEventListener('change', runPipeline);
$('flipOn').addEventListener('change', runPipeline);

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
  Object.keys(outputs).forEach((id) => {
    outputs[id].forEach((outId) => { $(outId).textContent = $(id).value; });
  });
}

$('resetBtn').addEventListener('click', () => {
  applyDefaults();
  runPipeline();
});

$('downloadBtn').addEventListener('click', () => {
  if (!originalData) return;
  canvasResult.toBlob((blob) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'pixelforge-sprite.png';
    a.click();
    URL.revokeObjectURL(a.href);
  }, 'image/png');
});

fillPaletteSelect();
applyDefaults();
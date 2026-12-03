import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import sharp from 'sharp';

const ROOT = process.cwd();
const PDF_PATH = path.join(ROOT, 'Catalogo_Geomar_Alfaiataria (1).pdf');
const OUT_DIR = path.join(ROOT, 'src', 'assets', 'images');
const PUBLIC_DIR = path.join(ROOT, 'public');

function parseObject(pdfBuf, objId) {
  const marker = Buffer.from(`${objId} 0 obj`);
  let searchFrom = 0;
  while (true) {
    const idx = pdfBuf.indexOf(marker, searchFrom);
    if (idx === -1) throw new Error(`Object ${objId} not found`);
    const prev = idx === 0 ? 0x0a : pdfBuf[idx - 1];
    const next = pdfBuf[idx + marker.length];
    if ((prev === 0x0a || prev === 0x0d || prev === 0x20) && (next === 0x0a || next === 0x0d || next === 0x20 || next === 0x3c)) {
      const endObjIdx = pdfBuf.indexOf(Buffer.from('endobj'), idx);
      if (endObjIdx === -1) throw new Error(`endobj missing for ${objId}`);
      return pdfBuf.subarray(idx, endObjIdx);
    }
    searchFrom = idx + marker.length;
  }
}

function extractImageStream(objBuf, objId) {
  const streamToken = Buffer.from('stream');
  const streamKeywordIdx = objBuf.indexOf(streamToken);
  if (streamKeywordIdx === -1) throw new Error(`No stream in obj ${objId}`);

  const dictStr = objBuf.subarray(0, streamKeywordIdx).toString('latin1');
  const widthMatch = dictStr.match(/\/Width\s+(\d+)/);
  const heightMatch = dictStr.match(/\/Height\s+(\d+)/);
  const filterMatch = dictStr.match(/\/Filter\s*(\/\w+|\[[^\]]+\])/);

  if (!widthMatch || !heightMatch) {
    throw new Error(`Missing dimensions in obj ${objId}`);
  }
  const width = Number(widthMatch[1]);
  const height = Number(heightMatch[1]);
  const filter = filterMatch ? filterMatch[1].trim() : 'none';

  let dataStart = streamKeywordIdx + streamToken.length;
  if (objBuf[dataStart] === 0x0d && objBuf[dataStart + 1] === 0x0a) dataStart += 2;
  else if (objBuf[dataStart] === 0x0a || objBuf[dataStart] === 0x0d) dataStart += 1;

  const endStreamIdx = objBuf.lastIndexOf(Buffer.from('endstream'));
  if (endStreamIdx === -1) throw new Error(`No endstream in obj ${objId}`);

  let dataEnd = endStreamIdx;
  if (objBuf[dataEnd - 1] === 0x0a) dataEnd -= 1;
  if (objBuf[dataEnd - 1] === 0x0d) dataEnd -= 1;

  return { width, height, filter, rawStream: objBuf.subarray(dataStart, dataEnd) };
}

function toSharpInstance(pdfBuf, objId) {
  const objBuf = parseObject(pdfBuf, objId);
  const { width, height, filter, rawStream } = extractImageStream(objBuf, objId);

  if (filter === '/DCTDecode') {
    return sharp(rawStream);
  }
  if (filter === '/FlateDecode') {
    const inflated = zlib.inflateSync(rawStream);
    const expected = width * height * 3;
    if (inflated.length !== expected) {
      throw new Error(`Obj ${objId} expected ${expected} bytes, got ${inflated.length}`);
    }
    return sharp(inflated, { raw: { width, height, channels: 3 } });
  }
  throw new Error(`Unsupported filter ${filter} on obj ${objId}`);
}

/**
 * Generates crisp alpha-transparent WebPs of the Geomar logo from obj 30.
 * Smoothly keys out the #DBD8D3 background while keeping edges anti-aliased.
 */
async function buildTransparentLogo(pdfBuf) {
  const { data, info } = await toSharpInstance(pdfBuf, 30)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const rgba = Buffer.from(data);
  for (let i = 0; i < rgba.length; i += 4) {
    const r = rgba[i];
    const g = rgba[i + 1];
    const b = rgba[i + 2];
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;

    if (lum >= 190) {
      rgba[i + 3] = 0;
    } else if (lum <= 70) {
      rgba[i] = 15;
      rgba[i + 1] = 11;
      rgba[i + 2] = 9;
      rgba[i + 3] = 255;
    } else {
      const alpha = Math.round(((190 - lum) / (190 - 70)) * 255);
      rgba[i] = 15;
      rgba[i + 1] = 11;
      rgba[i + 2] = 9;
      rgba[i + 3] = Math.max(0, Math.min(255, alpha));
    }
  }

  await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } })
    .trim({ threshold: 10 })
    .webp({ quality: 92, alphaQuality: 100 })
    .toFile(path.join(OUT_DIR, 'logo-geomar-transparent.webp'));

  const lightRgba = Buffer.from(rgba);
  for (let i = 0; i < lightRgba.length; i += 4) {
    if (lightRgba[i + 3] > 0) {
      lightRgba[i] = 236;
      lightRgba[i + 1] = 234;
      lightRgba[i + 2] = 229;
    }
  }
  await sharp(lightRgba, { raw: { width: info.width, height: info.height, channels: 4 } })
    .trim({ threshold: 10 })
    .webp({ quality: 92, alphaQuality: 100 })
    .toFile(path.join(OUT_DIR, 'logo-geomar-light.webp'));
}

async function main() {
  if (!fs.existsSync(PDF_PATH)) {
    throw new Error(`PDF not found at ${PDF_PATH}`);
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });

  const pdfBuf = fs.readFileSync(PDF_PATH);

  // Page 1 — Hero black tailored shirt (crop matching PDF Page 1 framing without corner badge)
  await toSharpInstance(pdfBuf, 26)
    .extract({ left: 0, top: 270, width: 1024, height: 860 })
    .resize({ width: 1600, withoutEnlargement: false })
    .webp({ quality: 86 })
    .toFile(path.join(OUT_DIR, 'hero-shirt.webp'));

  // Open Graph image (1200x630)
  await toSharpInstance(pdfBuf, 26)
    .extract({ left: 0, top: 320, width: 1024, height: 538 })
    .resize(1200, 630, { fit: 'cover' })
    .jpeg({ quality: 86 })
    .toFile(path.join(PUBLIC_DIR, 'og-image.jpg'));

  // Page 1 secondary architectural detail (white cuff, 2554x3831)
  await toSharpInstance(pdfBuf, 25)
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 84 })
    .toFile(path.join(OUT_DIR, 'atelier-white-cuff.webp'));

  // Page 2 & 8 — Original Logo & Alpha Transparent Logo variants
  await toSharpInstance(pdfBuf, 30)
    .webp({ quality: 90 })
    .toFile(path.join(OUT_DIR, 'logo-geomar-original.webp'));
  await buildTransparentLogo(pdfBuf);

  // Page 3 — Modelos Masculinos (cropped below top-right badge)
  await toSharpInstance(pdfBuf, 35)
    .extract({ left: 0, top: 82, width: 717, height: 974 })
    .webp({ quality: 86 })
    .toFile(path.join(OUT_DIR, 'masculino-slim.webp'));

  await toSharpInstance(pdfBuf, 36)
    .extract({ left: 0, top: 82, width: 717, height: 974 })
    .webp({ quality: 86 })
    .toFile(path.join(OUT_DIR, 'masculino-tradicional.webp'));

  // Page 4 — Modelos Femininos
  await toSharpInstance(pdfBuf, 41)
    .webp({ quality: 86 })
    .toFile(path.join(OUT_DIR, 'feminino-tradicional.webp'));

  // Crop phone screenshot UI chrome cleanly from obj 42 (Vestido)
  await toSharpInstance(pdfBuf, 42)
    .extract({ left: 82, top: 205, width: 610, height: 990 })
    .webp({ quality: 86 })
    .toFile(path.join(OUT_DIR, 'feminino-vestido.webp'));

  // Crop flyer sidebar & bottom script cleanly from obj 43 (Slim)
  await toSharpInstance(pdfBuf, 43)
    .extract({ left: 0, top: 20, width: 615, height: 1120 })
    .webp({ quality: 86 })
    .toFile(path.join(OUT_DIR, 'feminino-slim.webp'));

  // Page 5 — Modelo Infantil (3 photographs)
  await toSharpInstance(pdfBuf, 51)
    .webp({ quality: 88 })
    .toFile(path.join(OUT_DIR, 'infantil-bebe.webp'));

  await toSharpInstance(pdfBuf, 50)
    .extract({ left: 0, top: 0, width: 505, height: 576 })
    .webp({ quality: 88 })
    .toFile(path.join(OUT_DIR, 'infantil-azul.webp'));

  await toSharpInstance(pdfBuf, 48)
    .webp({ quality: 88 })
    .toFile(path.join(OUT_DIR, 'infantil-branco.webp'));

  // Page 6 — Matérias-Primas (4 fabric macro swatches)
  await toSharpInstance(pdfBuf, 198)
    .webp({ quality: 90 })
    .toFile(path.join(OUT_DIR, 'tecido-sarja.webp'));

  await toSharpInstance(pdfBuf, 201)
    .webp({ quality: 90 })
    .toFile(path.join(OUT_DIR, 'tecido-flanela.webp'));

  await toSharpInstance(pdfBuf, 204)
    .webp({ quality: 92 })
    .toFile(path.join(OUT_DIR, 'tecido-linho.webp'));

  await toSharpInstance(pdfBuf, 207)
    .webp({ quality: 90 })
    .toFile(path.join(OUT_DIR, 'tecido-tricoline.webp'));

  // Page 7 — Processo de Confecção (3 atelier photographs)
  await toSharpInstance(pdfBuf, 216)
    .webp({ quality: 86 })
    .toFile(path.join(OUT_DIR, 'processo-tecidos.webp'));

  // Remove black letterbox bars from obj 219 (Moldes)
  await toSharpInstance(pdfBuf, 219)
    .extract({ left: 0, top: 230, width: 738, height: 1135 })
    .webp({ quality: 86 })
    .toFile(path.join(OUT_DIR, 'processo-moldes.webp'));

  await toSharpInstance(pdfBuf, 222)
    .webp({ quality: 86 })
    .toFile(path.join(OUT_DIR, 'processo-costura.webp'));

  const files = fs.readdirSync(OUT_DIR).sort();
  for (const file of files) {
    const meta = await sharp(path.join(OUT_DIR, file)).metadata();
    console.log(`${file.padEnd(32)} ${meta.width}x${meta.height} (${meta.channels}ch)`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

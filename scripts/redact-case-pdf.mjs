import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { PDFDocument } from 'pdf-lib';

/**
 * Normalizes a relative [0..1] blur region against pixel dimensions and clamps
 * it to image bounds. Throws if the resulting region has zero or negative area.
 */
export function normalizeBlurBox(box, imgWidth, imgHeight) {
  if (!box || typeof box !== 'object') {
    throw new Error('Blur box must be an object');
  }
  if (!Number.isFinite(imgWidth) || !Number.isFinite(imgHeight) || imgWidth <= 0 || imgHeight <= 0) {
    throw new Error(`Invalid image dimensions: ${imgWidth}x${imgHeight}`);
  }

  const { x, y, width, height } = box;
  if (
    !Number.isFinite(x) ||
    !Number.isFinite(y) ||
    !Number.isFinite(width) ||
    !Number.isFinite(height) ||
    width <= 0 ||
    height <= 0
  ) {
    throw new Error('Blur box coordinates and dimensions must be finite positive numbers');
  }

  const clamp = (value, max) => Math.max(0, Math.min(max, Math.round(value)));
  const left = clamp(x * imgWidth, imgWidth);
  const top = clamp(y * imgHeight, imgHeight);
  const right = clamp((x + width) * imgWidth, imgWidth);
  const bottom = clamp((y + height) * imgHeight, imgHeight);

  const clampedWidth = right - left;
  const clampedHeight = bottom - top;

  if (clampedWidth <= 0 || clampedHeight <= 0) {
    throw new Error('Blur box has zero or empty area after clamping to image bounds');
  }

  return {
    left,
    top,
    width: clampedWidth,
    height: clampedHeight,
  };
}

/**
 * Destructively blurs specified normalized regions into the image pixels, writes
 * a WebP asset, and builds a single-page rasterized PDF with no text layer or
 * source metadata.
 */
export async function redactImageAndBuildPdf({
  inputPath,
  outputWebpPath,
  outputPdfPath,
  regions,
  blurSigma = 24,
}) {
  if (!inputPath || !outputWebpPath || !outputPdfPath) {
    throw new Error('inputPath, outputWebpPath, and outputPdfPath are required');
  }

  if (inputPath.toLowerCase().endsWith('.pdf')) {
    throw new Error(
      'PDF inputs are not supported directly; convert PDF pages to PNG first (e.g. `pdftoppm -png input.pdf page`) before running this script',
    );
  }

  if (!Array.isArray(regions) || regions.length === 0) {
    throw new Error('At least one redaction region is required (regions must be a non-empty array)');
  }

  if (typeof blurSigma !== 'number' || !Number.isFinite(blurSigma) || blurSigma < 8) {
    throw new Error('blurSigma must be a finite number >= 8 to ensure irreversible redaction');
  }

  const { data: baseBuffer, info } = await sharp(inputPath)
    .rotate()
    .flatten({ background: '#ffffff' })
    .png()
    .toBuffer({ resolveWithObject: true });

  const imgWidth = info.width;
  const imgHeight = info.height;

  const normalizedRegions = regions.map((region) =>
    normalizeBlurBox(region, imgWidth, imgHeight),
  );

  const patches = await Promise.all(
    normalizedRegions.map(async (region) => {
      const blurredPatch = await sharp(baseBuffer)
        .extract(region)
        .blur(blurSigma)
        .toBuffer();
      return {
        input: blurredPatch,
        left: region.left,
        top: region.top,
      };
    }),
  );

  const redactedBuffer = await sharp(baseBuffer).composite(patches).png().toBuffer();

  await fs.mkdir(path.dirname(outputWebpPath), { recursive: true });
  await fs.mkdir(path.dirname(outputPdfPath), { recursive: true });

  await sharp(redactedBuffer).webp({ quality: 88 }).toFile(outputWebpPath);

  const jpegBuffer = await sharp(redactedBuffer)
    .flatten({ background: '#ffffff' })
    .jpeg({ quality: 92 })
    .toBuffer();

  const pdfDoc = await PDFDocument.create({ updateMetadata: false });

  const embeddedImage = await pdfDoc.embedJpg(jpegBuffer);
  const page = pdfDoc.addPage([imgWidth, imgHeight]);
  page.drawImage(embeddedImage, {
    x: 0,
    y: 0,
    width: imgWidth,
    height: imgHeight,
  });

  const pdfBytes = await pdfDoc.save();
  await fs.writeFile(outputPdfPath, pdfBytes);

  return {
    width: imgWidth,
    height: imgHeight,
    webpPath: outputWebpPath,
    pdfPath: outputPdfPath,
  };
}

async function runCli() {
  const configArg = process.argv[2];
  if (!configArg) {
    console.error('Usage: node scripts/redact-case-pdf.mjs <config.json>');
    process.exitCode = 1;
    return;
  }

  const configPath = path.resolve(configArg);
  const rawConfig = await fs.readFile(configPath, 'utf8');
  const config = JSON.parse(rawConfig);

  const result = await redactImageAndBuildPdf({
    inputPath: config.inputPath,
    outputWebpPath: config.outputWebpPath,
    outputPdfPath: config.outputPdfPath,
    regions: config.regions,
    blurSigma: config.blurSigma,
  });

  console.log(JSON.stringify(result, null, 2));
}

const isDirectExecution =
  Boolean(process.argv[1]) &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isDirectExecution) {
  runCli().catch((err) => {
    console.error(err);
    process.exitCode = 1;
  });
}

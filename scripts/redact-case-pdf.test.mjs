import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';
import { normalizeBlurBox, redactImageAndBuildPdf } from './redact-case-pdf.mjs';

test('normalizeBlurBox clamps coordinates to image bounds and rejects zero-area or invalid boxes', () => {
  const normalized = normalizeBlurBox(
    { x: -0.1, y: 0.8, width: 0.5, height: 0.4 },
    1000,
    1000,
  );
  assert.deepEqual(normalized, { left: 0, top: 800, width: 400, height: 200 });

  assert.throws(
    () => normalizeBlurBox({ x: 0.1, y: 0.1, width: 0, height: 0.2 }, 1000, 1000),
    /box|width|area|empty|invalid/i,
  );
  assert.throws(
    () => normalizeBlurBox({ x: 1.2, y: 0.1, width: 0.2, height: 0.2 }, 1000, 1000),
    /box|width|area|empty|invalid/i,
  );
});

test('redactImageAndBuildPdf destructively blurs regions into WebP and builds text-free, metadata-free PDF', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'redact-case-pdf-'));
  try {
    const width = 200;
    const height = 200;
    const raw = Buffer.alloc(width * height * 3);

    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        const idx = (y * width + x) * 3;
        if (y < 100) {
          const val = Math.floor(x / 4) % 2 === 0 ? 0 : 255;
          raw[idx] = val;
          raw[idx + 1] = val;
          raw[idx + 2] = val;
        } else {
          raw[idx] = 14;
          raw[idx + 1] = 116;
          raw[idx + 2] = 144;
        }
      }
    }

    const inputPath = path.join(tmpDir, 'input.png');
    const outputWebpPath = path.join(tmpDir, 'out', 'redacted.webp');
    const outputPdfPath = path.join(tmpDir, 'out', 'redacted.pdf');

    await sharp(raw, { raw: { width, height, channels: 3 } })
      .png()
      .toFile(inputPath);

    const result = await redactImageAndBuildPdf({
      inputPath,
      outputWebpPath,
      outputPdfPath,
      regions: [{ x: 0, y: 0, width: 1, height: 0.5 }],
      blurSigma: 12,
    });

    assert.equal(result.width, 200);
    assert.equal(result.height, 200);
    assert.equal(result.webpPath, outputWebpPath);
    assert.equal(result.pdfPath, outputPdfPath);

    const webpBuffer = await fs.readFile(outputWebpPath);
    assert.ok(webpBuffer.length > 0);

    const { data: webpPixels, info } = await sharp(webpBuffer)
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    const topIdx = (50 * info.width + 100) * info.channels;
    const topR = webpPixels[topIdx];
    const topG = webpPixels[topIdx + 1];
    const topB = webpPixels[topIdx + 2];
    assert.ok(topR > 60 && topR < 200, `Expected blurred R in (60, 200), got ${topR}`);
    assert.ok(topG > 60 && topG < 200, `Expected blurred G in (60, 200), got ${topG}`);
    assert.ok(topB > 60 && topB < 200, `Expected blurred B in (60, 200), got ${topB}`);

    const botIdx = (150 * info.width + 100) * info.channels;
    const botR = webpPixels[botIdx];
    const botG = webpPixels[botIdx + 1];
    const botB = webpPixels[botIdx + 2];
    assert.ok(Math.abs(botR - 14) <= 15, `Expected cyan R ~14, got ${botR}`);
    assert.ok(Math.abs(botG - 116) <= 15, `Expected cyan G ~116, got ${botG}`);
    assert.ok(Math.abs(botB - 144) <= 15, `Expected cyan B ~144, got ${botB}`);

    const pdfBuffer = await fs.readFile(outputPdfPath);
    const pdfText = pdfBuffer.toString('latin1');
    assert.ok(pdfText.startsWith('%PDF-'), 'PDF should start with %PDF-');
    assert.equal(pdfText.includes(' Tj'), false, 'PDF must not contain Tj text operators');
    assert.equal(pdfText.includes(' TJ'), false, 'PDF must not contain TJ text operators');
    assert.equal(
      pdfText.toLowerCase().includes('pdf-lib'),
      false,
      'PDF must not contain default pdf-lib creator/producer metadata',
    );
    assert.equal(
      pdfText.includes('/CreationDate'),
      false,
      'PDF must not emit /CreationDate metadata',
    );
    assert.equal(
      pdfText.includes('/ModDate'),
      false,
      'PDF must not emit /ModDate metadata',
    );
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});

test('redactImageAndBuildPdf flattens transparent RGBA PNGs before blurring so dark strokes cannot bleed through', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'redact-case-alpha-'));
  try {
    const width = 200;
    const height = 200;
    // Start fully transparent (RGBA = 0,0,0,0)
    const raw = Buffer.alloc(width * height * 4, 0);

    // Draw opaque black 4px vertical stroke inside the redacted region (x=98..101, y=20..80)
    for (let y = 20; y < 80; y += 1) {
      for (let x = 98; x < 102; x += 1) {
        const idx = (y * width + x) * 4;
        raw[idx] = 0;
        raw[idx + 1] = 0;
        raw[idx + 2] = 0;
        raw[idx + 3] = 255;
      }
    }

    const inputPath = path.join(tmpDir, 'transparent-strokes.png');
    const outputWebpPath = path.join(tmpDir, 'out', 'redacted.webp');
    const outputPdfPath = path.join(tmpDir, 'out', 'redacted.pdf');

    await sharp(raw, { raw: { width, height, channels: 4 } })
      .png()
      .toFile(inputPath);

    await redactImageAndBuildPdf({
      inputPath,
      outputWebpPath,
      outputPdfPath,
      regions: [{ x: 0.25, y: 0.05, width: 0.5, height: 0.45 }],
      blurSigma: 12,
    });

    const webpBuffer = await fs.readFile(outputWebpPath);
    const { data: pixels, info } = await sharp(webpBuffer)
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    // Every pixel along the original dark stroke must be flattened to white and heavily blurred
    // (no dark opaque ghost pixels remaining)
    for (let y = 30; y < 70; y += 1) {
      for (let x = 98; x < 102; x += 1) {
        const idx = (y * info.width + x) * info.channels;
        const r = pixels[idx];
        const g = pixels[idx + 1];
        const b = pixels[idx + 2];
        assert.ok(
          r > 150 && g > 150 && b > 150,
          `Expected blurred light pixel at (${x},${y}), got rgb(${r},${g},${b})`,
        );
      }
    }
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});

test('redactImageAndBuildPdf rejects empty regions, invalid/low blurSigma, and .pdf input paths', async () => {
  await assert.rejects(
    () =>
      redactImageAndBuildPdf({
        inputPath: 'input.png',
        outputWebpPath: 'out.webp',
        outputPdfPath: 'out.pdf',
        regions: [],
      }),
    /region/i,
  );

  await assert.rejects(
    () =>
      redactImageAndBuildPdf({
        inputPath: 'input.png',
        outputWebpPath: 'out.webp',
        outputPdfPath: 'out.pdf',
      }),
    /region/i,
  );

  for (const invalidSigma of [0, 4, 7.9, Number.NaN, Number.POSITIVE_INFINITY, '12']) {
    await assert.rejects(
      () =>
        redactImageAndBuildPdf({
          inputPath: 'input.png',
          outputWebpPath: 'out.webp',
          outputPdfPath: 'out.pdf',
          regions: [{ x: 0, y: 0, width: 0.5, height: 0.5 }],
          blurSigma: invalidSigma,
        }),
      /blurSigma/i,
    );
  }

  for (const pdfInput of ['document.pdf', 'CASE-FILE.PDF']) {
    await assert.rejects(
      () =>
        redactImageAndBuildPdf({
          inputPath: pdfInput,
          outputWebpPath: 'out.webp',
          outputPdfPath: 'out.pdf',
          regions: [{ x: 0, y: 0, width: 0.5, height: 0.5 }],
          blurSigma: 12,
        }),
      /pdftoppm|png/i,
    );
  }
});

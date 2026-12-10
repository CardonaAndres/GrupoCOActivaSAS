import test from 'node:test';
import assert from 'node:assert/strict';

import {
  formatCOP,
  successCases,
  getFeaturedSuccessCases,
  getSuccessCasesStats,
} from './success-cases.data.ts';

test('formatCOP formats Colombian pesos with dot thousands separator', () => {
  assert.equal(formatCOP(315894663), '$ 315.894.663');
  assert.equal(formatCOP(0), '$ 0');
  assert.equal(formatCOP(1234.6), '$ 1.235');
});

test('getFeaturedSuccessCases returns only featured cases and respects limit', () => {
  const featured = getFeaturedSuccessCases(3);
  assert.ok(Array.isArray(featured));
  assert.ok(featured.length <= 3);
  assert.ok(featured.length > 0);
  for (const item of featured) {
    assert.equal(item.featured, true);
  }
  assert.deepEqual(getFeaturedSuccessCases(0), []);
  assert.equal(getFeaturedSuccessCases(1).length, 1);
});

test('getSuccessCasesStats handles empty array and sums cases accurately', () => {
  assert.deepEqual(getSuccessCasesStats([]), {
    totalCases: 0,
    totalAmount: 0,
    totalAmountFormatted: '$ 0',
  });

  const sampleCases = [
    {
      slug: 'case-1',
      clientName: 'Cliente 1',
      amount: 1000000,
      amountFormatted: '$ 1.000.000',
      featured: true,
    },
    {
      slug: 'case-2',
      clientName: 'Cliente 2',
      amount: 2500500,
      amountFormatted: '$ 2.500.500',
      featured: false,
    },
  ];
  assert.deepEqual(getSuccessCasesStats(sampleCases), {
    totalCases: 2,
    totalAmount: 3500500,
    totalAmountFormatted: '$ 3.500.500',
  });

  const catalogStats = getSuccessCasesStats(successCases);
  const expectedTotal = successCases.reduce((sum, item) => sum + item.amount, 0);
  assert.deepEqual(catalogStats, {
    totalCases: successCases.length,
    totalAmount: expectedTotal,
    totalAmountFormatted: formatCOP(expectedTotal),
  });
});

test('successCases catalog entries are valid and never expose /private/ paths', () => {
  assert.ok(successCases.length > 0);

  const slugs = new Set();
  for (const item of successCases) {
    assert.equal(typeof item.slug, 'string');
    assert.ok(item.slug.trim().length > 0);
    assert.ok(!slugs.has(item.slug), `Duplicate slug: ${item.slug}`);
    slugs.add(item.slug);

    assert.equal(typeof item.amount, 'number');
    assert.ok(item.amount > 0);
    assert.equal(item.amountFormatted, formatCOP(item.amount));

    if (item.previewImage !== undefined) {
      assert.ok(
        item.previewImage.startsWith('/imgs/casos-de-exito/'),
        `Invalid previewImage path: ${item.previewImage}`,
      );
      assert.ok(!item.previewImage.includes('/private/'));
    }

    if (item.pdfUrl !== undefined) {
      assert.ok(
        item.pdfUrl.startsWith('/docs/casos-de-exito/'),
        `Invalid pdfUrl path: ${item.pdfUrl}`,
      );
      assert.ok(!item.pdfUrl.includes('/private/'));
    }
  }
});

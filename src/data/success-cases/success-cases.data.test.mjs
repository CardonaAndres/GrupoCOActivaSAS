import test from 'node:test';
import assert from 'node:assert/strict';

import {
  formatCOP,
  formatUSD,
  successCases,
  getFeaturedSuccessCases,
  getSuccessCasesStats,
} from './success-cases.data.ts';

test('formatCOP and formatUSD format currency amounts accurately', () => {
  assert.equal(formatCOP(315894663), '$ 315.894.663');
  assert.equal(formatCOP(0), '$ 0');
  assert.equal(formatCOP(1234.6), '$ 1.235');
  assert.equal(formatUSD(95450.3), '$ 95,450.3 USD');
  assert.equal(formatUSD(0), '$ 0 USD');
});

test('getFeaturedSuccessCases returns only featured cases and respects limit', () => {
  const featured = getFeaturedSuccessCases(3);
  assert.ok(Array.isArray(featured));
  assert.equal(featured.length, 3);
  for (const item of featured) {
    assert.equal(item.featured, true);
  }
  assert.deepEqual(getFeaturedSuccessCases(0), []);
  assert.equal(getFeaturedSuccessCases(1).length, 1);
});

test('getSuccessCasesStats handles empty array and sums COP and USD separately', () => {
  assert.deepEqual(getSuccessCasesStats([]), {
    totalCases: 0,
    totalAmount: 0,
    totalAmountFormatted: '$ 0',
    totalAmountUSD: 0,
    totalAmountUSDFormatted: '$ 0 USD',
  });

  const sampleCases = [
    {
      slug: 'case-1',
      clientName: 'Cliente 1',
      amount: 1000000,
      currency: 'COP',
      amountFormatted: '$ 1.000.000',
      featured: true,
    },
    {
      slug: 'case-2',
      clientName: 'Cliente 2',
      amount: 2500500,
      currency: 'COP',
      amountFormatted: '$ 2.500.500',
      featured: false,
    },
    {
      slug: 'case-3',
      clientName: 'Cliente USD',
      amount: 50000.5,
      currency: 'USD',
      amountFormatted: '$ 50,000.5 USD',
      featured: true,
    },
  ];
  assert.deepEqual(getSuccessCasesStats(sampleCases), {
    totalCases: 3,
    totalAmount: 3500500,
    totalAmountFormatted: '$ 3.500.500',
    totalAmountUSD: 50000.5,
    totalAmountUSDFormatted: '$ 50,000.5 USD',
  });

  const catalogStats = getSuccessCasesStats(successCases);
  const expectedCOP = successCases
    .filter((item) => (item.currency ?? 'COP') === 'COP')
    .reduce((sum, item) => sum + item.amount, 0);
  const expectedUSD = successCases
    .filter((item) => item.currency === 'USD')
    .reduce((sum, item) => sum + item.amount, 0);
  assert.deepEqual(catalogStats, {
    totalCases: successCases.length,
    totalAmount: expectedCOP,
    totalAmountFormatted: formatCOP(expectedCOP),
    totalAmountUSD: expectedUSD,
    totalAmountUSDFormatted: formatUSD(expectedUSD),
  });
});

test('successCases catalog entries are valid and never expose /private/ paths', () => {
  assert.equal(successCases.length, 4);

  const slugs = new Set();
  for (const item of successCases) {
    assert.equal(typeof item.slug, 'string');
    assert.ok(item.slug.trim().length > 0);
    assert.ok(!slugs.has(item.slug), `Duplicate slug: ${item.slug}`);
    slugs.add(item.slug);

    assert.equal(typeof item.amount, 'number');
    assert.ok(item.amount > 0);
    const expectedFormatted =
      item.currency === 'USD' ? formatUSD(item.amount) : formatCOP(item.amount);
    assert.equal(item.amountFormatted, expectedFormatted);

    assert.ok(
      typeof item.previewImage === 'string' &&
        item.previewImage.startsWith('/imgs/casos-de-exito/'),
      `Invalid previewImage path: ${item.previewImage}`,
    );
    assert.ok(!item.previewImage.includes('/private/'));

    assert.ok(
      typeof item.pdfUrl === 'string' &&
        item.pdfUrl.startsWith('/docs/casos-de-exito/'),
      `Invalid pdfUrl path: ${item.pdfUrl}`,
    );
    assert.ok(!item.pdfUrl.includes('/private/'));
  }
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { validateEnquiry, filterCases } from '../../src/lib/validation.ts';

test('validateEnquiry rejects empty required fields', () => {
  const res = validateEnquiry({
    name: ' ',
    email: 'not-an-email',
    interest: '',
    message: 'Too short',
  });
  assert.equal(res.valid, false);
  assert.ok(res.errors.name);
  assert.ok(res.errors.email);
  assert.ok(res.errors.interest);
  assert.ok(res.errors.message);
});

test('validateEnquiry accepts valid input and trims values', () => {
  const res = validateEnquiry({
    name: '  Aarav Mehta  ',
    email: '  aarav@example.com  ',
    interest: 'digital-products',
    message: 'We need a faster storefront and cleaner enquiry routing.',
    company: '  Example Co  ',
  });
  assert.equal(res.valid, true);
  assert.deepEqual(res.errors, {});
  assert.equal(res.sanitized.name, 'Aarav Mehta');
  assert.equal(res.sanitized.email, 'aarav@example.com');
  assert.equal(res.sanitized.company, 'Example Co');
});

test('validateEnquiry rejects unknown interest value', () => {
  const res = validateEnquiry({
    name: 'Aarav',
    email: 'aarav@example.com',
    interest: 'invalid-option',
    message: 'Looking for help with our website and search visibility.',
  });
  assert.equal(res.valid, false);
  assert.ok(res.errors.interest);
});

test('filterCases filters by category and handles all', () => {
  const sample = [
    { slug: 'a', categories: ['growth-marketing'] },
    { slug: 'b', categories: ['digital-products', 'growth-marketing'] },
    { slug: 'c', categories: ['brand-content'] },
  ];
  assert.equal(filterCases(sample, 'all').length, 3);
  assert.deepEqual(
    filterCases(sample, 'digital-products').map((x) => x.slug),
    ['b']
  );
  assert.deepEqual(
    filterCases(sample, 'growth-marketing').map((x) => x.slug),
    ['a', 'b']
  );
});

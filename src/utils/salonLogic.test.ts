import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildRouteHash,
  filterServiceCategories,
  getCategoryStartingPrice,
  parsePriceDisplay,
  parseRouteFromHash,
  validateContactForm,
} from './salonLogic';
import type { ServiceCategory } from '../data/salonConfig';

const sampleCategories: ServiceCategory[] = [
  {
    id: 'manicure',
    name: 'Manicure',
    subtitle: 'Hand care',
    services: [
      {
        id: 'manicure-classic-polish',
        name: 'Classic Polish Manicure',
        priceDisplay: '$25',
        duration: '30 min',
        description: 'Soothing soak and classic polish.',
      },
      {
        id: 'manicure-gel-polish',
        name: 'Gel Polish Manicure',
        priceDisplay: '$35',
        duration: '30 min',
        description: 'Chip-resistant gel polish.',
      },
    ],
  },
  {
    id: 'nail-enhancements',
    name: 'Nail Enhancements',
    subtitle: 'Extensions',
    services: [
      {
        id: 'enhancement-gel-x',
        name: 'Gel-X',
        priceDisplay: 'Price varies',
        secondaryPrice: 'Full Set or Refill',
        duration: '1 hr',
        description: 'Soft gel nail extensions.',
      },
    ],
  },
];

test('parsePriceDisplay handles fixed and variable Square prices', () => {
  assert.deepEqual(parsePriceDisplay('$25'), {
    amount: 25,
    isStartingAt: false,
    isVariable: false,
  });
  assert.deepEqual(parsePriceDisplay('Price varies'), {
    amount: null,
    isStartingAt: false,
    isVariable: true,
  });
});

test('filterServiceCategories filters by category id and search query', () => {
  const onlyManis = filterServiceCategories(sampleCategories, 'manicure', '');
  assert.equal(onlyManis.length, 1);
  assert.equal(onlyManis[0].services.length, 2);

  const searchGel = filterServiceCategories(sampleCategories, 'all', 'Gel-X');
  assert.equal(searchGel.length, 1);
  assert.equal(searchGel[0].services[0].id, 'enhancement-gel-x');

  const noMatches = filterServiceCategories(sampleCategories, 'all', 'lashes');
  assert.equal(noMatches.length, 0);
});

test('getCategoryStartingPrice returns lowest price or Price varies', () => {
  assert.equal(getCategoryStartingPrice(sampleCategories[0]), 'From $25');
  assert.equal(getCategoryStartingPrice(sampleCategories[1]), 'Price varies');
});

test('route hash parsing keeps customer routes clean and scopes before-after to admin path', () => {
  assert.deepEqual(parseRouteFromHash('#/'), { route: 'home' });
  assert.deepEqual(parseRouteFromHash('#/before-after'), { route: 'home' });
  assert.deepEqual(parseRouteFromHash('#/admin/before-after'), {
    route: 'admin-before-after',
  });
  assert.deepEqual(parseRouteFromHash('#/services?category=pedicure'), {
    route: 'services',
    categoryParam: 'pedicure',
  });
  assert.equal(buildRouteHash('services', 'pedicure'), '#/services?category=pedicure');
  assert.equal(buildRouteHash('services', 'all'), '#/services');
});

test('validateContactForm validates required fields', () => {
  const errors = validateContactForm({
    name: 'A',
    email: 'bad',
    phone: '',
    message: 'Hi',
  });
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.message);

  const ok = validateContactForm({
    name: 'Maria Lopez',
    email: 'maria@example.com',
    phone: '781-555-0144',
    message: 'Do you accept walk-ins on Saturday morning?',
  });
  assert.deepEqual(ok, {});
});

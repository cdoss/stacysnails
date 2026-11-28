import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildRouteHash,
  filterArchiveScreenshots,
  filterServiceCategories,
  getCategoryStartingPrice,
  getComparisonPairMeta,
  parsePriceDisplay,
  parseRouteFromHash,
  validateContactForm,
} from './salonLogic';
import { ARCHIVE_SCREENSHOTS } from '../data/salonConfig';
import type { ServiceCategory } from '../data/salonConfig';
import { getAnalyticsPagePath } from './analytics';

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

test('filterArchiveScreenshots and getComparisonPairMeta support v1, v2, and v3 archive views', () => {
  const allShots = filterArchiveScreenshots(ARCHIVE_SCREENSHOTS, 'all');
  const v1Shots = filterArchiveScreenshots(ARCHIVE_SCREENSHOTS, 'v1');
  const v2Shots = filterArchiveScreenshots(ARCHIVE_SCREENSHOTS, 'v2');

  assert.equal(allShots.length, 9);
  assert.equal(v1Shots.length, 5);
  assert.equal(v2Shots.length, 4);
  assert.ok(v2Shots.every((shot) => shot.version === 'v2'));

  const v2ToV3 = getComparisonPairMeta('v2-v3');
  assert.equal(v2ToV3.leftVersion, 'v2');
  assert.equal(v2ToV3.rightVersion, 'v3');
  assert.equal(v2ToV3.shortLabel, 'v2 vs v3');
});

test('getAnalyticsPagePath strips hash prefix for GA4 page_path tracking', () => {
  assert.equal(getAnalyticsPagePath('home'), '/');
  assert.equal(getAnalyticsPagePath('about'), '/about');
  assert.equal(getAnalyticsPagePath('contact'), '/contact');
  assert.equal(getAnalyticsPagePath('services', 'all'), '/services');
  assert.equal(
    getAnalyticsPagePath('services', 'pedicure'),
    '/services?category=pedicure'
  );
  assert.equal(
    getAnalyticsPagePath('admin-before-after'),
    '/admin/before-after'
  );
});

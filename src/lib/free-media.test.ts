import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildBookingHandoffSummary,
  buildMailtoHref,
  buildManualGalleryRecord,
  buildWhatsAppHref,
  loadLocalWebsiteState,
  readLocalEnquiriesFallback,
  saveLocalEnquiryFallback,
  updateLocalEnquiryStatus,
  validateLocalImageFile,
  type StorageLike,
} from './free-media';

function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value);
    },
  };
}

test('validateLocalImageFile accepts valid JPEG/PNG/WebP under 12MB and rejects invalid inputs', () => {
  assert.equal(validateLocalImageFile({ type: 'image/jpeg', size: 1024 * 500 }), null);
  assert.equal(validateLocalImageFile({ type: 'image/webp', size: 12 * 1024 * 1024 }), null);
  assert.match(
    validateLocalImageFile({ type: 'application/pdf', size: 2048 }) || '',
    /Unsupported format/
  );
  assert.match(
    validateLocalImageFile({ type: 'image/png', size: 13 * 1024 * 1024 }) || '',
    /12MB/
  );
});

test('buildWhatsAppHref targets 256707989994 and formats booking details cleanly', () => {
  const summary = buildBookingHandoffSummary('vel-123', {
    enquiryType: 'SERVICE',
    contactName: 'Samuel Mukasa',
    phone: '+256700000000',
    country: 'Uganda',
    manufacturer: 'Range Rover',
    vehicleModel: 'Autobiography',
    message: 'Routine 60,000km service',
  });

  assert.ok(summary.includes('Booking Reference: vel-123'));
  assert.ok(summary.includes('Range Rover Autobiography'));

  const mailto = buildMailtoHref('germanautoexpertskampala@gmail.com', 'vel-123', {
    enquiryType: 'SERVICE',
    contactName: 'Samuel Mukasa',
    phone: '+256700000000',
    country: 'Uganda',
    message: 'Routine service',
  });
  assert.ok(mailto.startsWith('mailto:germanautoexpertskampala@gmail.com?subject='));
  assert.ok(mailto.includes('vel-123'));

  const wa = buildWhatsAppHref('256707989994', 'vel-123', {
    enquiryType: 'SERVICE',
    contactName: 'Samuel Mukasa',
    phone: '+256700000000',
    country: 'Uganda',
    message: 'Service',
  });
  assert.ok(wa?.startsWith('https://wa.me/256707989994?text='));
  assert.ok(wa?.includes('Samuel%20Mukasa'));
});

test('local enquiry storage saves and updates status without backend or database', () => {
  const storage = createMemoryStorage();
  assert.deepEqual(readLocalEnquiriesFallback(storage), []);

  saveLocalEnquiryFallback(
    {
      id: 'vel-1',
      status: 'NEW',
      createdAtIso: '2026-12-13T10:00:00.000Z',
      enquiryType: 'INSPECTION',
      contactName: 'Grace Namukasa',
      phone: '+256701112233',
      country: 'Uganda',
      message: 'Pre-purchase inspection on Lexus LX 600',
    },
    storage
  );

  let loaded = readLocalEnquiriesFallback(storage);
  assert.equal(loaded.length, 1);
  assert.equal(loaded[0].status, 'NEW');

  loaded = updateLocalEnquiryStatus('vel-1', 'QUOTED', storage);
  assert.equal(loaded[0].status, 'QUOTED');
});

test('loadLocalWebsiteState returns bundled defaults when localStorage is empty', () => {
  const storage = createMemoryStorage();
  const state = loadLocalWebsiteState(
    {
      manufacturers: [],
      gallery: [],
      serviceSettings: {},
      stats: [],
      reviews: [],
    },
    storage
  );
  assert.deepEqual(state.manufacturers, []);
  assert.deepEqual(state.gallery, []);
});

test('buildManualGalleryRecord creates valid gallery asset without AI API', () => {
  const record = buildManualGalleryRecord({
    gallerySection: 'BRAND_SHOWCASE',
    subcategory: 'Luxury Sedan Showcase',
    serviceType: 'Specialist Automotive Care',
    manufacturerName: 'Mercedes-Maybach',
    modelName: 'S 680',
    imageUrl: '/assets/aistudio/Mercedes_Benz_AMG_g63_ec167f21.jpg',
  });

  assert.equal(record.status, 'PENDING');
  assert.equal(record.manufacturerSlug, 'mercedes-maybach');
  assert.equal(record.confidence, 1);
  assert.ok(record.title.includes('Mercedes-Maybach S 680'));
});

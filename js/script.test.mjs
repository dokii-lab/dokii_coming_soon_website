import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { DOKII_SOCIAL_LINKS, getSocialUrl, getCopyrightYear } = require('./script.js');

test('DOKII_SOCIAL_LINKS provides HTTPS Instagram and WhatsApp URLs', () => {
  assert.ok(DOKII_SOCIAL_LINKS.instagram.startsWith('https://instagram.com/'));
  assert.ok(DOKII_SOCIAL_LINKS.whatsapp.startsWith('https://wa.me/'));
});

test('getSocialUrl validates configured channels and rejects invalid schemes', () => {
  assert.equal(getSocialUrl('instagram'), DOKII_SOCIAL_LINKS.instagram);
  assert.equal(getSocialUrl('whatsapp'), DOKII_SOCIAL_LINKS.whatsapp);
  assert.equal(getSocialUrl('unknown'), null);
  assert.equal(getSocialUrl('instagram', { instagram: 'javascript:alert(1)' }), null);
});

test('getCopyrightYear returns the provided valid year or falls back cleanly', () => {
  assert.equal(getCopyrightYear(new Date('2026-06-15T00:00:00Z')), 2026);
  assert.equal(getCopyrightYear(new Date('2000-01-01T00:00:00Z')), new Date().getFullYear());
  assert.equal(getCopyrightYear(null), new Date().getFullYear());
});

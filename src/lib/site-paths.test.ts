import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildBrowserPath,
  extractRouteAndBase,
  normalizeAppRoute,
  resolveAssetUrl,
} from './site-paths.ts';

test('extractRouteAndBase supports root paths and GitHub Pages project subpaths', () => {
  assert.deepEqual(extractRouteAndBase('/'), {
    mountBase: '',
    route: '/',
    redirectedFromQuery: false,
  });

  assert.deepEqual(extractRouteAndBase('/services'), {
    mountBase: '',
    route: '/services',
    redirectedFromQuery: false,
  });

  assert.deepEqual(extractRouteAndBase('/velltron-site/'), {
    mountBase: '/velltron-site',
    route: '/',
    redirectedFromQuery: false,
  });

  assert.deepEqual(extractRouteAndBase('/velltron-site/brands/range-rover'), {
    mountBase: '/velltron-site',
    route: '/brands/range-rover',
    redirectedFromQuery: false,
  });

  assert.deepEqual(extractRouteAndBase('/velltron-site/', '', '?p=%2Fcontact'), {
    mountBase: '/velltron-site',
    route: '/contact',
    redirectedFromQuery: true,
  });

  assert.deepEqual(extractRouteAndBase('/velltron-site/', '#/admin', ''), {
    mountBase: '/velltron-site',
    route: '/admin',
    redirectedFromQuery: false,
  });
});

test('buildBrowserPath preserves mountBase cleanly across routes', () => {
  assert.equal(buildBrowserPath('/', ''), '/');
  assert.equal(buildBrowserPath('/contact', ''), '/contact');
  assert.equal(buildBrowserPath('/', '/velltron-site'), '/velltron-site/');
  assert.equal(buildBrowserPath('/brands/ferrari', '/velltron-site'), '/velltron-site/brands/ferrari');
  assert.equal(normalizeAppRoute('/unknown-path/'), '/');
});

test('resolveAssetUrl prefixes local public paths with mountBase and keeps external/data URLs untouched', () => {
  assert.equal(
    resolveAssetUrl('/assets/aistudio/logo.png', ''),
    '/assets/aistudio/logo.png'
  );
  assert.equal(
    resolveAssetUrl('/assets/aistudio/logo.png', '/velltron-site'),
    '/velltron-site/assets/aistudio/logo.png'
  );
  assert.equal(
    resolveAssetUrl('https://cdn.example.com/car.jpg', '/velltron-site'),
    'https://cdn.example.com/car.jpg'
  );
  assert.equal(
    resolveAssetUrl('data:image/png;base64,abc', '/velltron-site'),
    'data:image/png;base64,abc'
  );
});

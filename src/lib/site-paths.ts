export const STATIC_ROUTES = new Set<string>([
  '/',
  '/about',
  '/services',
  '/brands',
  '/facility',
  '/servicing',
  '/government-corporate',
  '/east-africa',
  '/inspections',
  '/spare-parts',
  '/transportation',
  '/contact',
  '/admin',
]);

const KNOWN_ROUTE_PREFIXES = [
  '/government-corporate',
  '/transportation',
  '/spare-parts',
  '/east-africa',
  '/inspections',
  '/servicing',
  '/services',
  '/facility',
  '/contact',
  '/brands',
  '/about',
  '/admin',
];

export function isKnownRoutePath(route: string): boolean {
  const cleaned = route.replace(/\/+$/, '') || '/';
  if (STATIC_ROUTES.has(cleaned)) return true;
  if (cleaned.startsWith('/brands/') && cleaned.slice('/brands/'.length).length > 1) {
    return true;
  }
  return false;
}

export function normalizeAppRoute(raw: string): string {
  const cleaned = raw.replace(/\/+$/, '') || '/';
  return isKnownRoutePath(cleaned) ? cleaned : '/';
}

/**
 * Splits a browser pathname into the host mount prefix (e.g. "" on root domains
 * or "/velltron-website" on GitHub Pages project sites) and the normalized SPA route.
 */
export function extractRouteAndBase(
  pathname: string,
  hash = '',
  search = ''
): { mountBase: string; route: string; redirectedFromQuery: boolean } {
  let cleanPath = (pathname || '/').replace(/\/index\.html$/i, '') || '/';
  if (cleanPath.length > 1) {
    cleanPath = cleanPath.replace(/\/+$/, '');
  }

  let mountBase = '';
  let route = '/';

  // 1. Check /brands/:slug suffix first
  const brandsIdx = cleanPath.lastIndexOf('/brands/');
  if (brandsIdx !== -1) {
    const candidateRoute = cleanPath.slice(brandsIdx);
    if (isKnownRoutePath(candidateRoute)) {
      mountBase = cleanPath.slice(0, brandsIdx);
      route = candidateRoute;
    }
  } else {
    // 2. Check exact known top-level route suffixes
    let matched = false;
    for (const prefix of KNOWN_ROUTE_PREFIXES) {
      if (cleanPath === prefix) {
        mountBase = '';
        route = prefix;
        matched = true;
        break;
      }
      if (cleanPath.endsWith(prefix)) {
        mountBase = cleanPath.slice(0, cleanPath.length - prefix.length);
        route = prefix;
        matched = true;
        break;
      }
    }

    // 3. Root of repo subpath (e.g. "/my-repo" on GitHub Pages)
    if (!matched && cleanPath !== '/') {
      mountBase = cleanPath;
      route = '/';
    }
  }

  // Support GitHub Pages 404.html redirect query (?p=/services)
  let redirectedFromQuery = false;
  if (search) {
    const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
    const redirected = params.get('p');
    if (redirected) {
      route = normalizeAppRoute(redirected);
      redirectedFromQuery = true;
    }
  }

  // Support optional hash routing (#/services)
  if (hash && hash.startsWith('#/')) {
    route = normalizeAppRoute(hash.slice(1));
  }

  return { mountBase, route, redirectedFromQuery };
}

let cachedMountBase: string | null = null;

export function getRuntimeMountBase(): string {
  if (cachedMountBase !== null) return cachedMountBase;
  if (typeof window === 'undefined') return '';
  const { mountBase } = extractRouteAndBase(
    window.location.pathname,
    window.location.hash,
    window.location.search
  );
  cachedMountBase = mountBase;
  return cachedMountBase;
}

export function buildBrowserPath(route: string, mountBase?: string): string {
  const base = mountBase !== undefined ? mountBase : getRuntimeMountBase();
  const normalized = normalizeAppRoute(route);
  if (normalized === '/') {
    return base ? `${base}/` : '/';
  }
  return `${base}${normalized}`;
}

export function resolveAssetUrl(url: string, mountBase?: string): string {
  if (!url) return '';
  if (
    url.startsWith('http://') ||
    url.startsWith('https://') ||
    url.startsWith('data:') ||
    url.startsWith('blob:')
  ) {
    return url;
  }
  const base = mountBase !== undefined ? mountBase : getRuntimeMountBase();
  if (url.startsWith('/')) {
    return `${base}${url}`;
  }
  return `${base}/${url}`;
}

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/**
 * Prefix an internal path with the configured Astro `base`.
 * External URLs, anchors and protocol links are returned untouched.
 */
export function url(path = '/'): string {
  if (/^(?:[a-z]+:)?\/\//i.test(path) || path.startsWith('#')) return path;
  if (path.startsWith('mailto:') || path.startsWith('tel:')) return path;

  const clean = path.startsWith('/') ? path : `/${path}`;
  const joined = `${base}${clean}`;
  return joined === '' ? '/' : joined;
}

/** Strip the configured base from a pathname, returning a root-relative route. */
export function stripBase(pathname: string): string {
  if (base && pathname.startsWith(base)) {
    const stripped = pathname.slice(base.length);
    return stripped === '' ? '/' : stripped;
  }
  return pathname;
}

/** True when `href` matches the current pathname (ignoring trailing slash). */
export function isActive(pathname: string, href: string): boolean {
  const current = stripBase(pathname).replace(/\/$/, '') || '/';
  const target = href.replace(/\/$/, '') || '/';
  if (target === '/') return current === '/';
  return current === target || current.startsWith(`${target}/`);
}

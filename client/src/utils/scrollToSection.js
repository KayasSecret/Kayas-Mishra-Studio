/**
 * Smoothly scroll to a portfolio section (or top for #home) so the target
 * section aligns to the top edge of the viewport without previous-section peek.
 * Uses Lenis when active and falls back to native window.scrollTo.
 */
export function scrollToSection(targetOrSelector, { immediate = false, updateHash = true } = {}) {
  if (typeof window === 'undefined') return false;

  const isHome = targetOrSelector === '#home' || targetOrSelector === 'home';
  const selector =
    typeof targetOrSelector === 'string'
      ? targetOrSelector.startsWith('#')
        ? targetOrSelector
        : `#${targetOrSelector}`
      : null;

  const target = isHome
    ? document.querySelector('#home')
    : selector
      ? document.querySelector(selector)
      : targetOrSelector;

  if (!target && !isHome) return false;

  const top = isHome
    ? 0
    : Math.max(0, Math.round(target.getBoundingClientRect().top + window.scrollY));

  if (updateHash && selector) {
    const nextUrl = isHome ? window.location.pathname + window.location.search : selector;
    window.history.replaceState(null, '', nextUrl);
  }

  if (window.lenis) {
    window.lenis.scrollTo(top, { immediate, force: immediate });
  } else {
    window.scrollTo({
      top,
      left: 0,
      behavior: immediate ? 'auto' : 'smooth',
    });
  }

  return true;
}

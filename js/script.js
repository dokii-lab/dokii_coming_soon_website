/**
 * DOKII — Coming Soon Website
 * Pure Vanilla JavaScript (zero dependencies, works directly via index.html)
 */

/* ==========================================================================
   SOCIAL LINKS — Update Instagram & WhatsApp URLs here in one place
   ========================================================================== */
const DOKII_SOCIAL_LINKS = Object.freeze({
  instagram: 'https://instagram.com/dokii.in',
  whatsapp:
    'https://wa.me/910000000000?text=Hi%20DOKII!%20I%27m%20excited%20for%20the%20launch%20at%20dokii.in',
});

/**
 * Returns a validated HTTPS URL for a configured social channel.
 * @param {'instagram' | 'whatsapp'} channel
 * @param {Record<string, string>} links
 * @returns {string | null}
 */
function getSocialUrl(channel, links = DOKII_SOCIAL_LINKS) {
  const url = links && typeof links[channel] === 'string' ? links[channel].trim() : '';
  return /^https:\/\/.+/.test(url) ? url : null;
}

/**
 * Returns the current four-digit copyright year.
 * @param {Date} date
 * @returns {number}
 */
function getCopyrightYear(date = new Date()) {
  const year = date instanceof Date ? date.getFullYear() : NaN;
  return Number.isInteger(year) && year >= 2024 ? year : new Date().getFullYear();
}

function initDokiiPage() {
  if (typeof document === 'undefined') {
    return;
  }

  // 1. Dynamic copyright year in footer
  const yearEl = document.getElementById('copyright-year');
  if (yearEl) {
    yearEl.textContent = String(getCopyrightYear());
  }

  // 2. Bind all Instagram & WhatsApp links from DOKII_SOCIAL_LINKS
  document.querySelectorAll('[data-social]').forEach((linkEl) => {
    const url = getSocialUrl(linkEl.getAttribute('data-social'));
    if (url) {
      linkEl.setAttribute('href', url);
      linkEl.setAttribute('target', '_blank');
      linkEl.setAttribute('rel', 'noopener noreferrer');
    }
  });

  // 3. Subtle scroll-entrance reveal (respects prefers-reduced-motion)
  const revealNodes = document.querySelectorAll('[data-reveal]');
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && 'IntersectionObserver' in window && revealNodes.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    revealNodes.forEach((node) => {
      node.classList.add('will-reveal');
      observer.observe(node);
    });
  } else {
    revealNodes.forEach((node) => node.classList.add('is-visible'));
  }
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDokiiPage);
  } else {
    initDokiiPage();
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    DOKII_SOCIAL_LINKS,
    getSocialUrl,
    getCopyrightYear,
  };
}

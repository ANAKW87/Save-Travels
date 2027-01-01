'use strict';
// Country banners: the real flag on the right, its left edge stretched toward the middle of the band and faded out.
(function () {
  // The real flag sits on the right edge at full strength. Its left edge colours are stretched toward the middle
  // of the band, and one soft fade runs across both, so the flag melts into the theme from its own left side.
  const ribbon = code => {
    const flag = window.FLAGS && window.FLAGS[code]; if (!flag) return '';
    return `<defs><linearGradient id="ff-${code}" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".3" stop-color="#fff" stop-opacity=".15"/><stop offset=".55" stop-color="#fff" stop-opacity=".45"/><stop offset=".75" stop-color="#fff" stop-opacity=".85"/><stop offset=".86" stop-color="#fff"/></linearGradient>` +
      `<linearGradient id="fi-${code}" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".45" stop-color="#fff"/></linearGradient>` +
      `<mask id="fm-${code}" maskUnits="userSpaceOnUse" x="0" y="0" width="390" height="56"><rect x="150" y="0" width="240" height="56" fill="url(#ff-${code})"/></mask>` +
      `<mask id="fj-${code}" maskUnits="userSpaceOnUse" x="0" y="0" width="390" height="56"><rect x="315" y="0" width="75" height="56" fill="url(#fi-${code})"/></mask></defs>` +
      `<g mask="url(#fm-${code})"><svg x="150" y="0" width="240" height="56" viewBox="0 0 0.5 480" preserveAspectRatio="none">${flag}</svg>` +
      `<g mask="url(#fj-${code})"><svg x="315" y="0" width="75" height="56" viewBox="0 0 640 480" preserveAspectRatio="xMidYMid slice">${flag}</svg></g></g>`;
  };
  window.MOTIFS = { ribbon, art: () => '', sub: () => '' };
})();

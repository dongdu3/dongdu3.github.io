/* Shared page-view total for the three main pages, displayed on Home.
   Only the published domain loads Busuanzi; local previews do not count. */
(() => {
  'use strict';
  if (window.location.hostname !== 'dongdu3.github.io' ||
      window.location.protocol !== 'https:') return;

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js';
  document.head.appendChild(script);
})();

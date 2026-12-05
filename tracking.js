(() => {
  const measurementId = 'G-HGLNWCJ95S';
  const containerId = 'GTM-5NBT6FJW';
  const pixelId = '1688710962831938';

  // Respect privacy signals sent by the visitor's browser.
  if (navigator.globalPrivacyControl || navigator.doNotTrack === '1' || window['ga-disable-' + measurementId]) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('consent', 'default', {
    analytics_storage: 'granted', ad_storage: 'denied',
    ad_user_data: 'denied', ad_personalization: 'denied'
  });
  gtag('set', 'allow_google_signals', false);
  gtag('set', 'allow_ad_personalization_signals', false);
  gtag('js', new Date());

  function loadScript(src) {
    const script = document.createElement('script');
    script.async = true;
    script.src = src;
    document.head.append(script);
  }
  loadScript('https://www.googletagmanager.com/gtm.js?id=' + containerId);

  if (!window.fbq) {
    const fbq = function () {
      if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments);
      else fbq.queue.push(arguments);
    };
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = '2.0';
    fbq.queue = [];
    window.fbq = fbq;
    window._fbq = fbq;
    fbq('init', pixelId);
    fbq('track', 'PageView');
    loadScript('https://connect.facebook.net/en_US/fbevents.js');
  }

  // The guide is one page, so section visits make its reports more useful.
  const viewedSections = new Set();
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting || viewedSections.has(entry.target.id)) continue;
        viewedSections.add(entry.target.id);
        gtag('event', 'section_view', { section_name: entry.target.id });
      }
    }, { rootMargin: '0px 0px -25% 0px' });
    document.querySelectorAll('main > section[id]').forEach(section => observer.observe(section));
  }
  const selectors = {
    'explore-category': 'explore_category', 'map-category': 'map_category',
    'video-picker': 'video', 'calendar-picker': 'event_week'
  };
  document.addEventListener('change', event => {
    const contentType = selectors[event.target.id];
    if (!contentType) return;
    gtag('event', 'select_content', { content_type: contentType, item_id: event.target.value });
  });
})();

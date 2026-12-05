(() => {
  const measurementId = 'G-HGLNWCJ95S';
  const containerId = 'GTM-5NBT6FJW';
  const pixelId = '1688710962831938';
  const preferenceKey = 'racine-tracking-v1';
  let preferences = { analytics: false, meta: false };
  let savedPreferences = false;
  let googleLoaded = false;
  let metaLoaded = false;
  let metaPageViewed = false;

  try {
    const stored = JSON.parse(localStorage.getItem(preferenceKey));
    if (stored && typeof stored.analytics === 'boolean' && typeof stored.meta === 'boolean') {
      preferences = stored;
      savedPreferences = true;
    }
  } catch {
    // A visitor can still choose for this visit when browser storage is unavailable.
  }

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('consent', 'default', {
    analytics_storage: 'denied', ad_storage: 'denied',
    ad_user_data: 'denied', ad_personalization: 'denied'
  });
  gtag('set', 'allow_google_signals', false);
  gtag('set', 'allow_ad_personalization_signals', false);

  function loadScript(src) {
    const script = document.createElement('script');
    script.async = true;
    script.src = src;
    document.head.append(script);
  }

  function removeCookies(prefix) {
    const domains = ['', location.hostname, '.' + location.hostname];
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.split('=')[0].trim();
      if (!name.startsWith(prefix)) continue;
      for (const domain of domains) {
        document.cookie = name + '=; Max-Age=0; path=/' + (domain ? '; domain=' + domain : '');
      }
    }
  }

  function applyPreferences() {
    window['ga-disable-' + measurementId] = !preferences.analytics;
    gtag('consent', 'update', { analytics_storage: preferences.analytics ? 'granted' : 'denied' });
    if (preferences.analytics && !googleLoaded) {
      googleLoaded = true;
      gtag('js', new Date());
      loadScript('https://www.googletagmanager.com/gtm.js?id=' + containerId);
    }
    if (!preferences.analytics) removeCookies('_ga');

    if (preferences.meta && !metaLoaded) {
      metaLoaded = true;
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
      fbq('consent', 'grant');
      fbq('init', pixelId);
      loadScript('https://connect.facebook.net/en_US/fbevents.js');
    }
    if (window.fbq) {
      window.fbq('consent', preferences.meta ? 'grant' : 'revoke');
      if (preferences.meta && !metaPageViewed) {
        window.fbq('track', 'PageView');
        metaPageViewed = true;
      }
    }
    if (!preferences.meta) {
      removeCookies('_fbp');
      removeCookies('_fbc');
    }
  }

  const panel = document.createElement('section');
  panel.className = 'tracking-choices';
  panel.setAttribute('aria-labelledby', 'tracking-title');
  panel.innerHTML = `
    <div><h2 id="tracking-title">Privacy choices</h2>
    <p>Help us understand visits and measure our ads. Choose what to allow. <a href="privacy.html">Privacy notice</a></p></div>
    <fieldset><legend class="tracking-sr-only">Optional tracking</legend>
      <label><input type="checkbox" name="analytics"> Website analytics (Google)</label>
      <label><input type="checkbox" name="meta"> Ad measurement (Meta)</label>
    </fieldset>
    <div class="tracking-actions">
      <button type="button" data-choice="all">Allow both</button>
      <button type="button" data-choice="save">Save choices</button>
      <button type="button" data-choice="none">Decline</button>
    </div>`;
  document.body.append(panel);
  const analyticsCheckbox = panel.querySelector('[name="analytics"]');
  const metaCheckbox = panel.querySelector('[name="meta"]');

  function showChoices() {
    analyticsCheckbox.checked = preferences.analytics;
    metaCheckbox.checked = preferences.meta;
    panel.hidden = false;
  }
  panel.addEventListener('click', event => {
    const button = event.target.closest('[data-choice]');
    if (!button) return;
    preferences = {
      analytics: button.dataset.choice === 'all' || (button.dataset.choice === 'save' && analyticsCheckbox.checked),
      meta: button.dataset.choice === 'all' || (button.dataset.choice === 'save' && metaCheckbox.checked)
    };
    try { localStorage.setItem(preferenceKey, JSON.stringify(preferences)); } catch { /* This visit only. */ }
    applyPreferences();
    panel.hidden = true;
  });
  document.querySelectorAll('[data-tracking-choices]').forEach(button => {
    button.addEventListener('click', () => {
      showChoices();
      analyticsCheckbox.focus();
    });
  });
  panel.hidden = savedPreferences;
  if (!savedPreferences) showChoices();
  applyPreferences();

  // The guide is one page, so section visits make its reports more useful.
  const viewedSections = new Set();
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!preferences.analytics || !entry.isIntersecting || viewedSections.has(entry.target.id)) continue;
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
    if (!preferences.analytics || !contentType) return;
    gtag('event', 'select_content', { content_type: contentType, item_id: event.target.value });
  });
})();

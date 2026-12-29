// GTM owns GA4 and Ads. Keep inline custom HTML blocked; bridge the
// confirmed widget event here instead. GTM's Meta and Clarity tags are quote-only.
(() => {
  // Only count real visitors on the real domain, not test addresses.
  if (!/(^|\.)superioroneroofing\.com$/.test(location.hostname)) return;
  const layer = window.dataLayer = window.dataLayer || [];
  layer.push({'gtm.blocklist': ['html']});
  window.gtag = function () { layer.push(arguments); };
  layer.push({'gtm.start': Date.now(), event: 'gtm.js'});
  function load(src) {
    const script = document.createElement('script');
    script.async = true;
    script.src = src;
    document.head.appendChild(script);
  }
  load('https://www.googletagmanager.com/gtm.js?id=GTM-MXSVBBKN');
  // Container v7 restricts its GA4 pageview to the quote hostname.
  // Use its existing Google tag for the main site, without another loader.
  window.gtag('config', 'G-B5N0T4CN5Q', {send_page_view: false});
  window.gtag('event', 'page_view', {send_to: 'G-B5N0T4CN5Q'});
  window.clarity = window.clarity || function () {
    (window.clarity.q = window.clarity.q || []).push(arguments);
  };
  load('https://www.clarity.ms/tag/z2fmmmbpu4');
  if (!window.oaiq) {
    const q = function () { q.q.push(arguments); };
    q.q = [];
    window.oaiq = q;
    load('https://bzrcdn.openai.com/sdk/oaiq.min.js');
  }
  window.oaiq('init', {pixelId: '2B5LbeMfNejHKsbHYzBU1V'});
  window.oaiq('measure', 'page_viewed', {type: 'contents'});
  if (!window.fbq) {
    function pixel() {
      if (pixel.callMethod) pixel.callMethod.apply(pixel, arguments);
      else pixel.queue.push(arguments);
    }
    pixel.queue = [];
    pixel.push = pixel;
    pixel.loaded = true;
    pixel.version = '2.0';
    window.fbq = window._fbq = pixel;
    // Only explicitly reported conversions, not automatic button heuristics.
    pixel('set', 'autoConfig', false, '1665954447288044');
    pixel('init', '1665954447288044');
    pixel('track', 'PageView');
    load('https://connect.facebook.net/en_US/fbevents.js');
  }
  function record(name) {
    window.gtag('event', name, {send_to: 'G-B5N0T4CN5Q'});
    if (typeof window.clarity === 'function') window.clarity('event', name);
  }
  document.addEventListener('click', event => {
    if (event.target.closest?.('a[href^="tel:" i]')) record('click_to_call');
  }, true);
  // The chat sends this once per conversation, when a visit or callback request is saved.
  let sent = false;
  window.addEventListener('s1-chat-lead', () => {
    if (sent) return; sent = true;
    layer.push({event: 's1fl_lead_submitted'});
    window.oaiq('measure', 'lead_created', {type: 'customer_action'});
    window.clarity('event', 'generate_lead');
    window.fbq('track', 'Lead');
  });
})();
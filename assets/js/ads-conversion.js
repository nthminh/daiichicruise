/* Daiichi Cruise — Real Contact & Booking Click Conversion Tracker (Google Ads AW-18502887757)
 * Fires ONLY on real user clicks (WhatsApp, Zalo, Hotline, Email, Messenger, Direct Booking) or form submit.
 * Never fires on page load. Deduplicated once per browser session.
 */
(function () {
  var SEND_TO = 'AW-18502887757/D8EgCJrPyMgdEM3S7vZE';
  var SESSION_KEY = 'daiichi_real_contact_conv_v1';

  function fireRealConversion(source) {
    try {
      if (window.sessionStorage && window.sessionStorage.getItem(SESSION_KEY) === '1') {
        return;
      }
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'conversion', {
          send_to: SEND_TO,
          value: 1000,
          currency: 'JPY',
          event_category: 'real_contact_booking',
          event_label: source || 'click'
        });
        if (window.sessionStorage) {
          window.sessionStorage.setItem(SESSION_KEY, '1');
        }
      }
    } catch (_) {
      // Ignore storage/analytics errors
    }
  }

  function matchHref(href) {
    if (!href) return null;
    var h = href.toLowerCase();
    if (h.indexOf('wa.me') !== -1 || h.indexOf('whatsapp.com') !== -1) return 'whatsapp';
    if (h.indexOf('zalo.me') !== -1) return 'zalo';
    if (h.indexOf('tel:') === 0) return 'phone';
    if (h.indexOf('mailto:') === 0) return 'email';
    if (h.indexOf('m.me/') !== -1 || h.indexOf('messenger.com') !== -1) return 'messenger';
    if (h.indexOf('daiichitravel.com') !== -1 || h.indexOf('daiichitravel.web.app') !== -1) return 'book_direct';
    return null;
  }

  document.addEventListener('click', function (e) {
    var el = e.target;
    if (!el || !el.closest) return;
    var link = el.closest('a[href]');
    if (link) {
      var kind = matchHref(link.getAttribute('href'));
      if (kind) {
        fireRealConversion(kind);
      }
    }
  }, true);

  window.__daiichiFireRealConversion = fireRealConversion;

  document.addEventListener('submit', function (e) {
    if (e.target && e.target.getAttribute && e.target.getAttribute('data-verified-conversion') === 'true') {
      return;
    }
    fireRealConversion('form_submit');
  }, true);
})();

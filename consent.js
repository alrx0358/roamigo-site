/* Roamigo : balises Google (GTM), Statcounter et Meta, chargées dès la visite (plus de bandeau automatique). Le lien « Gérer les cookies » du pied de page permet encore de refuser. */
(function () {
  /* Dans la fenêtre de paiement (iframe) : pas de balises en double ; l'achat confirmé est transmis à la page parente. */
  if (window.top !== window.self) {
    window.roamigoPurchase = function (i) { try { if (window.parent.roamigoPurchase) window.parent.roamigoPurchase(i); } catch (e) {} };
    (window.__rp || []).forEach(function (i) { window.roamigoPurchase(i); }); window.__rp = [];
    return;
  }
  var GTM = 'GTM-5VDNX99M', KEY = 'roamigo_consent';
  var TXT = {
    en: { t: 'We use cookies to measure our website and our advertising (Google Analytics, Google Ads, Statcounter, Meta). They stay off unless you accept.', ok: 'Accept', no: 'Refuse', more: 'Privacy policy' },
    ar: { t: 'نستخدم ملفات تعريف الارتباط لقياس أداء موقعنا وإعلاناتنا (Google Analytics وGoogle Ads وStatcounter وMeta). تبقى معطّلة ما لم تقبلها.', ok: 'قبول', no: 'رفض', more: 'الخصوصية' },
    es: { t: 'Usamos cookies para medir nuestro sitio web y nuestra publicidad (Google Analytics, Google Ads, Statcounter, Meta). Permanecen desactivadas si no las aceptas.', ok: 'Aceptar', no: 'Rechazar', more: 'Privacidad' },
    fr: { t: 'Nous utilisons des cookies pour mesurer notre site et notre publicité (Google Analytics, Google Ads, Statcounter, Meta). Ils restent désactivés si vous ne les acceptez pas.', ok: 'Accepter', no: 'Refuser', more: 'Confidentialité' }
  };
  function lang() { var l = (document.documentElement.getAttribute('lang') || '').slice(0, 2); if (l === 'fr' || l === 'en' || l === 'es' || l === 'ar') return l; try { var v = localStorage.getItem('roamigo_lang'); return v === 'fr' || v === 'es' || v === 'ar' ? v : 'en'; } catch (e) { return 'en'; } }
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  var loaded = false;
  function loadGtm() {
    if (loaded) return; loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM;
    document.head.appendChild(s);
    window.sc_project = 13381665; window.sc_invisible = 1; window.sc_security = '889569a2';
    var sc = document.createElement('script'); sc.async = true; sc.src = 'https://www.statcounter.com/counter/counter.js';
    document.head.appendChild(sc);
  }
  /* Pixel Meta : charge tout de suite pour les visiteurs américains (sauf refus ou signal GPC), après « Accepter » ailleurs. */
  var META = '1503368071768750', metaOn = false, metaOff = false;
  function isUS() {
    try { return /^(America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Boise|Juneau|Sitka|Yakutat|Nome|Adak|Metlakatla|Menominee|Indiana\/.+|Kentucky\/.+|North_Dakota\/.+)|Pacific\/Honolulu|US\/.+)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone || ''); } catch (e) { return false; }
  }
  function loadMeta() {
    if (metaOn || metaOff) return; metaOn = true;
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', META); window.fbq('track', 'PageView');
  }
  function metaStop() { metaOff = true; if (metaOn && window.fbq) { try { window.fbq('consent', 'revoke'); } catch (e) {} } }
  function track(name, data) { if (metaOn && !metaOff && window.fbq) window.fbq('track', name, data || {}); }
  function close() { var b = document.getElementById('rconsent'); if (b) b.parentNode.removeChild(b); }
  function show() {
    close();
    var t = TXT[lang()], b = document.createElement('div');
    b.id = 'rconsent'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'Cookies');
    b.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483000;max-width:760px;margin:0 auto;background:#fff;color:#111B33;border:1px solid #dfe7f3;border-radius:16px;box-shadow:0 12px 40px rgba(10,26,63,.25);padding:16px 18px;font:14px/1.5 "DM Sans",system-ui,-apple-system,Segoe UI,Roboto,sans-serif;display:flex;flex-wrap:wrap;gap:12px;align-items:center';
    var p = document.createElement('p'); p.style.cssText = 'margin:0;flex:1 1 300px';
    p.appendChild(document.createTextNode(t.t + ' '));
    var a = document.createElement('a'); a.href = '/privacy.html'; a.textContent = t.more; a.style.cssText = 'color:#0066FF;font-weight:600'; p.appendChild(a);
    var w = document.createElement('div'); w.style.cssText = 'display:flex;gap:8px';
    function btn(label, primary, fn) {
      var x = document.createElement('button'); x.type = 'button'; x.textContent = label;
      x.style.cssText = 'font:inherit;font-weight:700;border-radius:99px;padding:9px 18px;cursor:pointer;border:2px solid ' + (primary ? '#0066FF' : '#dfe7f3') + ';background:' + (primary ? '#0066FF' : '#fff') + ';color:' + (primary ? '#fff' : '#111B33');
      x.onclick = fn; return x;
    }
    w.appendChild(btn(t.no, false, function () { set('denied'); close(); metaStop(); }));
    w.appendChild(btn(t.ok, true, function () { set('granted'); close(); loadGtm(); loadMeta(); }));
    b.appendChild(p); b.appendChild(w); document.body.appendChild(b);
  }

  /* Clic sur « Buy » / « Choose this plan » : begin_checkout (Google) et InitiateCheckout (Meta), avec le forfait et son prix. */
  function priceOf(box) {
    var pe = box && box.querySelector('.pr'); if (!pe) return 0;
    var c = pe.cloneNode(true); c.querySelectorAll('s,.rmg-was,.rmg-pill,.rmg-off').forEach(function (x) { x.remove(); });
    var m = String(c.textContent).replace(',', '.').match(/\d+(\.\d+)?/); return m ? parseFloat(m[0]) : 0;
  }
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('.buy, a.btn2[href*="plan="]') : null;
    if (!t) return;
    var id = t.getAttribute('data-plan') || '';
    if (!id) { var mm = /[?&]plan=([A-Z0-9-]+)/.exec(t.getAttribute('href') || ''); if (mm) id = mm[1]; }
    var v = priceOf(t.closest('.pcard, tr'));
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    var g = { plan_id: id, currency: 'USD', items: [{ item_id: id, quantity: 1 }] };
    if (v > 0) { g.value = v; g.items[0].price = v; }
    window.gtag('event', 'begin_checkout', g);
    var d = { currency: 'USD', content_ids: [id], content_type: 'product' }; if (v > 0) d.value = v;
    track('InitiateCheckout', d);
  }, true);

  /* Achat confirmé (appelé par la page de confirmation, une seule fois par commande) : purchase (Google) et Purchase (Meta). */
  window.roamigoPurchase = function (i) {
    if (!i || !i.id) return;
    var key = 'roamigo_purchased_' + i.id;
    try { if (localStorage.getItem(key)) return; localStorage.setItem(key, '1'); } catch (e) {}
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('event', 'purchase', { transaction_id: i.id, value: i.value, currency: i.currency || 'USD',
      items: [{ item_id: i.planId, item_name: i.name, item_category: i.country, quantity: 1, price: i.value }] });
    track('Purchase', { currency: i.currency || 'USD', value: i.value, content_ids: [i.planId], content_type: 'product' });
  };
  (window.__rp || []).forEach(function (i) { window.roamigoPurchase(i); });
  window.__rp = [];
  window.roamigoConsent = { open: show };
  function start() {
    var c = get();
    /* Plus de bandeau automatique : les balises se chargent pour tous, sauf si le visiteur a déjà refusé (via « Gérer les cookies » en bas de page). */
    if (c !== 'denied') { loadGtm(); loadMeta(); }
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();

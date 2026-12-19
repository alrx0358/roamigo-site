/* Pied de page commun Roamigo : à inclure avec <script src="/footer.js"></script> sur chaque page.
   Remplace tout <footer> existant. La langue vient de localStorage "roamigo_lang" (en par défaut).
   Pour la changer sans recharger la page : window.renderRoamigoFooter('fr'). */
(function () {
  var LLC = 'ROAMIGO LLC';
  var ADDR = '30 N Gould St Ste R, Sheridan, WY 82801, United States';
  var MAIL = 'contact@roamigo.travel';
  var T = {
    en: { tag: 'Instant travel eSIMs for 200+ countries. Stay connected, wherever you land.', dest: 'Destinations', co: 'Company', about: 'About us', sup: 'Support', leg: 'Legal',
      all: 'All destinations', contact: 'Contact us', mine: 'My eSIMs', help: 'Help Center', app: 'Open the app', terms: 'Terms of use',
      priv: 'Privacy policy', refund: 'Refund policy', ship: 'Shipping policy', rights: 'All rights reserved.', ck: 'Cookie settings' },
    ar: {"tag": "شرائح eSIM فورية للسفر في أكثر من 200 دولة. ابقَ على اتصال أينما هبطت.", "dest": "الوجهات", "co": "الشركة", "about": "من نحن", "sup": "الدعم", "leg": "قانوني", "all": "كل الوجهات", "contact": "اتصل بنا", "mine": "شرائح eSIM الخاصة بي", "help": "مركز المساعدة", "app": "فتح التطبيق", "terms": "شروط الاستخدام", "priv": "سياسة الخصوصية", "refund": "سياسة الاسترداد", "ship": "سياسة التسليم", "rights": "جميع الحقوق محفوظة.", "ck": "إعدادات ملفات تعريف الارتباط"},
    es: {'tag': 'eSIM de viaje instantáneas en más de 200 países. Mantente conectado, aterrices donde aterrices.', 'dest': 'Destinos', 'co': 'Empresa', 'about': 'Sobre nosotros', 'sup': 'Ayuda', 'leg': 'Legal', 'all': 'Todos los destinos', 'contact': 'Contáctanos', 'mine': 'Mis eSIM', 'help': 'Centro de ayuda', 'app': 'Abrir la app', 'terms': 'Condiciones de uso', 'priv': 'Política de privacidad', 'refund': 'Política de reembolso', 'ship': 'Política de entrega', 'rights': 'Todos los derechos reservados.', 'ck': 'Configurar cookies'},
    fr: { tag: 'Des eSIM de voyage instantanées dans plus de 200 pays. Restez connecté, où que vous atterrissiez.', dest: 'Destinations', co: 'Société', about: 'À propos', sup: 'Aide',
      leg: 'Mentions légales', all: 'Toutes les destinations', contact: 'Nous contacter', mine: 'Mes eSIM', help: 'Centre d’aide', app: 'Ouvrir l’app',
      terms: 'Conditions d’utilisation', priv: 'Confidentialité', refund: 'Remboursement', ship: 'Livraison', rights: 'Tous droits réservés.', ck: 'Gérer les cookies' }
  };
  var COUNTRIES = ['US', 'GB', 'FR', 'DE', 'ES'];
  var LOGO = '<svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><defs><linearGradient id="rfg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0066FF"/><stop offset="1" stop-color="#00D4C8"/></linearGradient></defs><rect width="30" height="30" rx="10" fill="url(#rfg)"/><g fill="none" stroke="#fff" stroke-width="2"><path d="M10 23V20A5 2 0 0 1 20 20V23"/><path d="M6 23V18A9 4 0 0 1 24 18V23" opacity=".75"/></g></svg>';
  var CSS = '#rf{background:linear-gradient(180deg,#fff,#F2F8FF);border-top:1px solid #e3ebf7;padding:56px 24px 30px;font-family:"DM Sans",system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#5b6784;font-size:15px;line-height:1.5;position:relative;z-index:1}' +
    '#rf *{box-sizing:border-box}#rf .w{max-width:1160px;margin:0 auto}' +
    '#rf .g{display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr 1fr;gap:36px}' +
    '#rf .brand{display:inline-flex;align-items:center;gap:9px;font-family:"Bricolage Grotesque","DM Sans",system-ui,sans-serif;font-weight:800;font-size:1.5rem;letter-spacing:-.03em;text-decoration:none;color:#0A1A3F}' +
    '#rf .brand b{background:linear-gradient(90deg,#0066FF,#00D4C8);-webkit-background-clip:text;background-clip:text;color:transparent}' +
    '#rf .tag{margin:12px 0 0;max-width:260px}' +
    '#rf h4{margin:0 0 14px;font-size:15px;font-weight:700;color:#0A1A3F}' +
    '#rf ul{list-style:none;margin:0;padding:0;display:grid;gap:9px}' +
    '#rf a{color:#5b6784;text-decoration:none}#rf ul a:hover,#rf .mail:hover{color:#0066FF}' +
    '#rf .more{color:#0066FF;font-weight:600}' +
    '#rf .bot{margin-top:40px;padding-top:26px;border-top:1px solid #e3ebf7;text-align:center;display:grid;gap:5px;font-size:14px}' +
    '#rf .bot strong{color:#0A1A3F}' +
    '@media(max-width:900px){#rf .g{grid-template-columns:1fr 1fr 1fr}#rf .bc{grid-column:1/-1}}' +
    '@media(max-width:560px){#rf{padding:44px 20px 26px}#rf .g{grid-template-columns:1fr 1fr;gap:28px 20px}}';

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function cname(cc, l) { try { return new Intl.DisplayNames([l], { type: 'region' }).of(cc) || cc; } catch (e) { return cc; } }
  function getLang() { var m = /^\/(fr|es|ar)(\/|$)/.exec(location.pathname); if (m) return m[1]; try { var v = localStorage.getItem('roamigo_lang'); return v === 'fr' || v === 'es' || v === 'ar' ? v : 'en'; } catch (e) { return 'en'; } }

  var SOONT = { en: 'Coming soon on', fr: 'Bientôt sur', es: 'Próximamente en', ar: 'قريبًا على' };
  var SAPPLE = "<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701\"/></svg>";
  var SGPLAY = "<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z\"/></svg>";
  var RESL = { en: ['What is an eSIM?', 'Blog', '/what-is-an-esim', '/blog/'], fr: ['Qu’est-ce qu’une eSIM ?', 'Blog', '/fr/qu-est-ce-qu-une-esim', '/fr/blog/'], es: ['¿Qué es una eSIM?', 'Blog', '/es/que-es-una-esim', '/es/blog/'], ar: ['ما هي شريحة eSIM؟', 'المدونة', '/ar/what-is-an-esim', '/ar/blog/'] };
  var PAYT = { en: 'We accept', fr: 'Moyens de paiement acceptés', es: 'Aceptamos', ar: 'نقبل' };
  var PAYL = [["visa","Visa"],["mastercard","Mastercard"],["amex","American Express"],["discover","Discover"],["diners","Diners Club"],["jcb","JCB"],["unionpay","UnionPay"],["apple-pay","Apple Pay"],["google-pay","Google Pay"],["paypal","PayPal"],["cashapp","Cash App Pay"]];
  var CRED = { en: 'Photo credits', fr: 'Crédits photo', es: 'Créditos de las fotos', ar: 'حقوق الصور' };
  function render(l) {
    l = (l === 'fr' || l === 'es' || l === 'ar') ? l : 'en';
    var t = T[l];
    var old = document.querySelectorAll('footer:not(#rf)');
    for (var i = 0; i < old.length; i++) old[i].parentNode.removeChild(old[i]);
    var f = document.getElementById('rf');
    if (!f) {
      f = document.createElement('footer'); f.id = 'rf';
      var st = document.createElement('style'); st.textContent = CSS + '#rf .bc{display:block;padding:0;border-radius:0;background:none}#rf .tag{max-width:300px;line-height:1.6}#rf .rst{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0 0;padding:0;list-style:none}#rf .rst li{display:flex;align-items:center;gap:8px;background:#0A1A3F;color:#fff;border-radius:10px;padding:6px 12px 6px 10px;font-weight:700;font-size:.92rem;line-height:1.15}#rf .rst small{display:block;font-weight:500;font-size:.68rem;opacity:.8}#rf .rpay{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;padding:18px 0;border-top:1px solid rgba(255,255,255,.12);margin-top:26px}#rf .rpay span{font-size:.8rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;opacity:.8}#rf .rpay ul{display:flex;flex-wrap:wrap;gap:6px;margin:0;padding:0;list-style:none}#rf .rpay li{width:44px;height:28px;box-sizing:border-box;background:#fff;border-radius:5px;display:flex;align-items:center;justify-content:center;padding:4px 5px}#rf .rpay img{max-width:100%;max-height:100%;width:auto;height:auto;display:block}'; document.head.appendChild(st);
      document.body.appendChild(f);
    }
    var dest = COUNTRIES.map(function (c) { return '<li><a href="/app/?country=' + c + '">' + esc(cname(c, l)) + '</a></li>'; }).join('');
    f.innerHTML = '<div class="w"><div class="g">' +
      '<div class="bc"><a class="brand" href="/">' + LOGO + '<b>Roamigo</b></a><p class="tag">' + esc(t.tag) + '</p><ul class="rst"><li>' + SAPPLE + '<span><small>' + SOONT[l] + '</small>App Store</span></li><li>' + SGPLAY + '<span><small>' + SOONT[l] + '</small>Google Play</span></li></ul></div>' +
      '<div><h4>' + t.dest + '</h4><ul>' + dest + '<li><a class="more" href="/#plans">' + t.all + ' →</a></li></ul></div>' +
      '<div><h4>' + t.co + '</h4><ul><li><a href="/about.html">' + t.about + '</a></li><li><a href="/contact.html">' + t.contact + '</a></li><li><a href="/account.html">' + t.mine + '</a></li></ul></div>' +
      '<div><h4>' + t.sup + '</h4><ul><li><a href="/#faq">' + t.help + '</a></li><li><a href="' + RESL[l][2] + '">' + esc(RESL[l][0]) + '</a></li><li><a href="' + RESL[l][3] + '">' + esc(RESL[l][1]) + '</a></li><li><a href="/app/" data-rapp="1">' + t.app + '</a></li></ul></div>' +
      '<div><h4>' + t.leg + '</h4><ul><li><a href="/terms.html">' + t.terms + '</a></li><li><a href="/privacy.html">' + t.priv + '</a></li><li><a href="/refund.html">' + t.refund + '</a></li><li><a href="/shipping.html">' + t.ship + '</a></li><li><a href="/photo-credits">' + CRED[l] + '</a></li></ul></div>' +
      '</div><div class="rpay"><span>' + PAYT[l] + '</span><ul>' + PAYL.map(function (p) { return '<li><img src="/img/pay/' + p[0] + '.svg" alt="' + p[1] + '" title="' + p[1] + '" width="30" height="20" loading="lazy"></li>'; }).join('') + '</ul></div><div class="bot"><strong>' + LLC + '</strong><span>' + ADDR + '</span><a class="mail" href="mailto:' + MAIL + '">' + MAIL + '</a>' +
      '<span>© ' + new Date().getFullYear() + ' ' + LLC + '. ' + t.rights + '</span><a class="mail" id="rfck" href="#">' + esc(t.ck) + '</a></div></div>';
    var ck = document.getElementById('rfck');
    if (ck) ck.onclick = function (e) { e.preventDefault(); if (window.roamigoConsent) window.roamigoConsent.open(); };
  }
  window.renderRoamigoFooter = render;
  if (!window.roamigoConsent && !document.getElementById('rconsent-js')) {
    var cs = document.createElement('script'); cs.id = 'rconsent-js'; cs.src = '/consent.js'; document.head.appendChild(cs);
  }
  /* "Open app" -> message "Coming soon" tant que l'app n'est pas sur les stores.
     Pour réactiver le lien : supprimer ce bloc (de "SOON" jusqu'à la fin du addEventListener). */
  var SOON = { en: ['Coming soon', 'The Roamigo app is on its way.'], fr: ['Bientôt disponible', 'L’application Roamigo arrive bientôt.'], es: ['Próximamente', 'La app de Roamigo está en camino.'], ar: ['قريبًا', 'تطبيق Roamigo قادم قريبًا.'] };
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a') : null;
    if (!a) return;
    var h = a.getAttribute('href') || '';
    var isApp = (h === '/app/' || h === '/app') && (a.hasAttribute('data-rapp') || /open\s+(the\s+)?app|ouvrir\s+l.app|abrir\s+(la\s+)?app|فتح\s+التطبيق/i.test(a.textContent || ''));
    if (!isApp) return;
    e.preventDefault(); e.stopPropagation();
    var l = getLang(), old = document.getElementById('rsoon'); if (old) old.remove();
    var d = document.createElement('div'); d.id = 'rsoon'; d.setAttribute('role', 'status');
    d.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:99999;background:#0A1A3F;color:#fff;padding:14px 22px;border-radius:14px;font:500 15px/1.4 "DM Sans",system-ui,sans-serif;text-align:center;box-shadow:0 10px 30px rgba(10,26,63,.3);max-width:90vw';
    var b = document.createElement('b'); b.style.cssText = 'display:block;font-size:17px'; b.textContent = SOON[l][0];
    d.appendChild(b); d.appendChild(document.createTextNode(SOON[l][1])); document.body.appendChild(d);
    setTimeout(function () { if (d.parentNode) d.remove(); }, 3500);
  }, true);
  /* Attribution publicitaire : on garde utm_*, gclid, fbclid... pendant la visite et on les recopie sur les liens qui mènent à l'achat. */
  var ATTR = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid', 'gbraid', 'wbraid'];
  try {
    var qa = new URLSearchParams(location.search), sv = JSON.parse(sessionStorage.getItem('roamigo_attr') || '{}');
    ATTR.forEach(function (k) { if (qa.get(k)) sv[k] = qa.get(k).slice(0, 200); });
    sessionStorage.setItem('roamigo_attr', JSON.stringify(sv));
  } catch (e) {}
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a') : null;
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (!/^\/(fr\/|es\/|ar\/)?(\?|#|$)/.test(h)) return; // seulement les liens vers l'accueil (qui ouvre le paiement)
    try {
      var sv2 = JSON.parse(sessionStorage.getItem('roamigo_attr') || '{}'), u = new URL(h, location.origin), added = false;
      Object.keys(sv2).forEach(function (k) { if (!u.searchParams.has(k)) { u.searchParams.set(k, sv2[k]); added = true; } });
      if (added) a.setAttribute('href', u.pathname + u.search + u.hash);
    } catch (e) {}
  }, true);

  /* Pages pays : « Choose this plan » ouvre le paiement dans une fenêtre sur la page (l'accueil est chargé en arrière-plan dans un cadre), le visiteur ne quitte pas la page. */
  (function () {
    if (window.top !== window.self || !/^\/(fr\/|es\/|ar\/)?esim\//.test(location.pathname)) return;
    var ov = null, xb = null, prevOv = '';
    function closeCo() {
      if (ov && ov.parentNode) ov.parentNode.removeChild(ov);
      if (xb && xb.parentNode) xb.parentNode.removeChild(xb);
      ov = xb = null; document.documentElement.style.overflow = prevOv;
    }
    function openCo(path, plan) {
      closeCo(); var q = new URLSearchParams(); q.set('plan', plan); q.set('embed', '1');
      try { var sv = JSON.parse(sessionStorage.getItem('roamigo_attr') || '{}'); Object.keys(sv).forEach(function (k) { q.set(k, sv[k]); }); } catch (e) {}
      ov = document.createElement('div'); ov.id = 'rco'; ov.style.cssText = 'position:fixed;inset:0;z-index:2147482000;background:rgba(7,18,48,.62)';
      var f = document.createElement('iframe'); f.src = path + '?' + q.toString(); f.title = 'Checkout';
      f.setAttribute('allow', 'payment *'); f.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0;background:transparent';
      ov.appendChild(f); document.body.appendChild(ov); prevOv = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
    }
    function showX() {
      if (xb || !ov) return; xb = document.createElement('button'); xb.type = 'button'; xb.setAttribute('aria-label', 'Close'); xb.textContent = '×';
      xb.style.cssText = 'position:fixed;top:12px;right:12px;z-index:2147482100;width:42px;height:42px;border-radius:50%;border:0;background:#fff;color:#0A1A3F;font:700 26px/1 system-ui;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.3)';
      xb.onclick = closeCo; document.body.appendChild(xb);
    }
    window.addEventListener('message', function (e) {
      if (e.origin !== location.origin || !e.data || !e.data.roamigo) return;
      if (e.data.roamigo === 'close') closeCo(); else if (e.data.roamigo === 'order') showX();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov) closeCo(); });
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a') : null; if (!a) return;
      var h = a.getAttribute('href') || '', u;
      try { u = new URL(h, location.origin); } catch (x) { return; }
      var plan = u.searchParams.get('plan');
      if (u.origin === location.origin && /^\/(fr\/|es\/|ar\/)?$/.test(u.pathname) && plan && /^[A-Z0-9]{2,6}-\d{1,3}GB-\d{1,3}D$/.test(plan)) {
        e.preventDefault(); e.stopImmediatePropagation(); openCo(u.pathname, plan); return;
      }
      /* « Buy » / « Plans » en haut de page : on descend jusqu'au tableau des forfaits au lieu d'aller à l'accueil */
      var tb = document.querySelector('table.pt');
      if (tb && u.origin === location.origin && /^\/(fr\/|es\/|ar\/)?$/.test(u.pathname) && u.hash === '#plans' && !plan) {
        e.preventDefault(); tb.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, true);
  })();
  if (!document.getElementById('rpromo-js')) {
    var ps = document.createElement('script'); ps.id = 'rpromo-js'; ps.src = '/promo.js'; ps.defer = true; document.head.appendChild(ps);
  }
  if (document.body) render(getLang()); else document.addEventListener('DOMContentLoaded', function () { render(getLang()); });
})();

/* Memorise le choix de langue du visiteur (cookie fonctionnel) pour que la detection par pays ne l'ecrase pas */
document.addEventListener('click', function (e) {
  var t = e.target && e.target.closest ? e.target.closest('.lang button[data-l], .lang button[data-set], a.l[hreflang]') : null;
  if (!t) return;
  var l = t.getAttribute('data-l') || t.getAttribute('data-set') || t.getAttribute('hreflang');
  if (!/^(en|fr|es|ar)$/.test(l)) return;
  try {
    ['en', 'fr', 'es', 'ar'].forEach(function (x) { document.cookie = 'rl_' + x + '=; Max-Age=0; Path=/; SameSite=Lax'; });
    document.cookie = 'rl_' + l + '=1; Max-Age=31536000; Path=/; SameSite=Lax';
  } catch (err) {}
}, true);

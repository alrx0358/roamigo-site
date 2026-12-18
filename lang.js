/* Roamigo - selecteur de langue compact (drapeau + code, menu deroulant). Fonctionne avec les anciens boutons .lang et les liens hreflang des pages pays. */
(function () {
  'use strict';
  var NAMES = { en: 'English', fr: 'Français', es: 'Español', ar: 'العربية' };
  var SVG = {
    en: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 40"><rect width="60" height="40" fill="#012169"/><path d="M0 0L60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" stroke-width="3"/><path d="M30 0V40M0 20H60" stroke="#fff" stroke-width="12"/><path d="M30 0V40M0 20H60" stroke="#C8102E" stroke-width="7"/></svg>',
    fr: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 40"><rect width="20" height="40" fill="#0055A4"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#EF4135"/></svg>',
    es: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 40"><rect width="60" height="40" fill="#AA151B"/><rect y="10" width="60" height="20" fill="#F1BF00"/></svg>',
    ar: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 40"><rect width="60" height="40" fill="#006C35"/><path d="M14 15h32M17 19h26M20 15v4M30 15v4M40 15v4" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M16 29h28" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M40 26v6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>'
  };
  function flag(l) {
    var s = document.createElement('span'); s.className = 'lgf'; s.setAttribute('aria-hidden', 'true');
    s.style.backgroundImage = 'url("data:image/svg+xml,' + encodeURIComponent(SVG[l] || SVG.en) + '")'; return s;
  }
  var css = '.lgd{position:relative;display:inline-block;direction:ltr;vertical-align:middle}' +
    '.lang.lgd{display:inline-block;background:none;padding:0;gap:0;border-radius:0}' +
    '.lgd .lgt{display:inline-flex;align-items:center;gap:7px;border:0;font:inherit;font-weight:700;font-size:.82rem;line-height:1;border-radius:99px;padding:7px 11px;cursor:pointer;white-space:nowrap}' +
    '.lgd.dark .lgt{background:rgba(255,255,255,.16);color:#fff}' +
    '.lgd.dark .lgt:hover{background:rgba(255,255,255,.26)}' +
    '.lgd.light .lgt{background:#fff;color:#0A1A3F;box-shadow:inset 0 0 0 2px #e3e8f2}' +
    '.lgd.light .lgt:hover{box-shadow:inset 0 0 0 2px #c9d3e6}' +
    '.lgd .lgt:focus-visible,.lgd .lgm>*:focus-visible{outline:2px solid #00C9B7;outline-offset:2px}' +
    '.lgf{display:inline-block;width:20px;height:14px;border-radius:3px;background-size:cover;background-position:center;box-shadow:0 0 0 1px rgba(0,0,0,.18);flex:none}' +
    '.lgc{width:7px;height:7px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg) translateY(-2px);margin-left:1px;transition:transform .15s}' +
    '.lgd.open .lgc{transform:rotate(225deg) translateY(-2px)}' +
    '.lgd .lgm{display:none;position:absolute;top:calc(100% + 8px);right:0;left:auto;min-width:170px;background:#fff;border-radius:14px;box-shadow:0 14px 40px rgba(10,26,63,.28);padding:6px;z-index:2000;flex-direction:column;gap:2px}' +
    '.lgd.open .lgm{display:flex}' +
    '.lgd .lgm button,.lgd .lgm a{display:flex;align-items:center;gap:11px;width:100%;box-sizing:border-box;border:0;background:none;color:#0A1A3F;font:inherit;font-weight:600;font-size:.93rem;padding:10px 12px;border-radius:10px;cursor:pointer;text-decoration:none;text-align:left;white-space:nowrap;margin:0;line-height:1.2}' +
    '.lgd .lgm button:hover,.lgd .lgm a:hover{background:#f2f5fb}' +
    '.lgd .lgm button[aria-pressed=true],.lgd .lgm a[aria-current=true]{background:#eaf1ff;color:#0A1A3F}' +
    '.lgd .lgm [aria-pressed=true]::after,.lgd .lgm [aria-current=true]::after{content:"✓";margin-left:auto;color:#1450e6;font-weight:800}' +
    '@media(max-width:480px){.lgd .lgt{padding:6px 9px;gap:6px;font-size:.78rem}.lgf{width:18px;height:13px}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var all = [];
  function closeAll(except) { all.forEach(function (g) { if (g !== except) setOpen(g, false); }); }
  function setOpen(g, on) {
    g.classList.toggle('open', on); g.querySelector('.lgt').setAttribute('aria-expanded', on ? 'true' : 'false');
    if (on) { var m = g.querySelector('.lgm'); m.style.right = '0'; m.style.left = 'auto';
      var r = m.getBoundingClientRect(); if (r.left < 8) { m.style.left = '0'; m.style.right = 'auto'; } }
  }
  function mk(group, tone, getCur) {
    var t = document.createElement('button'); t.type = 'button'; t.className = 'lgt';
    t.setAttribute('aria-haspopup', 'true'); t.setAttribute('aria-expanded', 'false'); t.setAttribute('aria-label', 'Language');
    var menu = group.querySelector('.lgm');
    group.insertBefore(t, menu);
    group.classList.add('lgd', tone);
    function refresh() {
      var l = getCur() || 'en'; t.textContent = '';
      t.appendChild(flag(l)); var sp = document.createElement('span'); sp.textContent = l.toUpperCase(); t.appendChild(sp);
      var c = document.createElement('i'); c.className = 'lgc'; c.setAttribute('aria-hidden', 'true'); t.appendChild(c);
    }
    refresh(); all.push(group);
    t.addEventListener('click', function (e) { e.stopPropagation(); var on = !group.classList.contains('open'); closeAll(group); setOpen(group, on); });
    menu.addEventListener('click', function () { setTimeout(function () { setOpen(group, false); refresh(); }, 0); });
    new MutationObserver(refresh).observe(menu, { attributes: true, subtree: true, attributeFilter: ['aria-pressed'] });
  }
  document.addEventListener('click', function () { closeAll(null); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(null); });

  function init() {
    // 1) pages avec boutons .lang (accueil, pages legales, compte...)
    [].slice.call(document.querySelectorAll('.lang')).forEach(function (g) {
      if (g.classList.contains('lgd')) return;
      var btns = [].slice.call(g.querySelectorAll('button[data-l],button[data-set]')); if (!btns.length) return;
      var menu = document.createElement('div'); menu.className = 'lgm'; menu.setAttribute('role', 'group');
      btns.forEach(function (b) { var l = b.getAttribute('data-l') || b.getAttribute('data-set'); b.textContent = ''; b.appendChild(flag(l)); var n = document.createElement('span'); n.textContent = NAMES[l] || l; b.appendChild(n); menu.appendChild(b); });
      g.appendChild(menu);
      mk(g, 'dark', function () { var p = menu.querySelector('button[aria-pressed=true]'); return p ? (p.getAttribute('data-l') || p.getAttribute('data-set')) : (document.documentElement.lang || 'en').slice(0, 2); });
    });
    // 2) pages pays / hubs : liens hreflang
    var nav = document.querySelector('header nav'); var links = nav ? [].slice.call(nav.querySelectorAll('a.l[hreflang]')) : [];
    if (links.length) {
      var cur = (document.documentElement.lang || 'en').slice(0, 2), alt = {};
      [].slice.call(document.querySelectorAll('link[rel=alternate][hreflang]')).forEach(function (l) {
        var h = l.getAttribute('hreflang'); if (NAMES[h]) { try { alt[h] = new URL(l.href).pathname; } catch (e) {} }
      });
      links.forEach(function (a) { var h = a.getAttribute('hreflang'); if (NAMES[h] && !alt[h]) alt[h] = a.getAttribute('href'); });
      var g = document.createElement('div'); g.className = 'lgd light'; var menu = document.createElement('div'); menu.className = 'lgm'; menu.setAttribute('role', 'group');
      ['en', 'fr', 'es', 'ar'].forEach(function (l) {
        if (!alt[l]) return; var a = document.createElement('a'); a.className = 'l'; a.href = alt[l]; a.setAttribute('hreflang', l); a.setAttribute('lang', l);
        if (l === cur) a.setAttribute('aria-current', 'true'); a.appendChild(flag(l)); var n = document.createElement('span'); n.textContent = NAMES[l]; a.appendChild(n); menu.appendChild(a);
      });
      links.forEach(function (a) { a.parentNode.removeChild(a); });
      g.appendChild(menu); nav.appendChild(g); mk(g, 'light', function () { return cur; });
      // le style "nav a.l" (bordure, arrondi) ne doit pas s'appliquer aux elements du menu
      var fix = document.createElement('style'); fix.textContent = 'nav .lgm a.l{border:0;border-radius:10px;padding:10px 12px;font-size:.93rem}'; document.head.appendChild(fix);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* Promo de Noël Roamigo : -50 % affiché sur les forfaits (prix d'origine = double du prix actuel, barré).
   Le prix réellement facturé ne change pas. La promo disparaît toute seule après la date de fin.
   Pour l'arrêter plus tôt : retirer la ligne "promo.js" de footer.js. */
(function () {
  var END = Date.parse('2027-01-06T05:00:00Z'); // fin du 5 janvier 2027 (heure de New York)
  if (Date.now() >= END) return;
  var RED = '#D7373B';
  var CSS =
    '.rmg-hat{position:absolute;top:-40px;left:-14px;width:84px;height:76px;transform:rotate(-16deg);pointer-events:none;z-index:4}' +
    '.rmg-off{position:absolute;top:12px;right:12px;background:' + RED + ';color:#fff;font-size:.85rem;font-weight:700;padding:3px 10px;border-radius:8px;z-index:3}' +
    '.pcard.rmg{padding-top:34px}.pcard.rmg .tag{left:auto;right:20px}' +
    '.pgrid.rmg-g{padding-top:26px}' +
    '.rmg-was{color:#8892a8;font-weight:500;font-size:.62em;text-decoration:line-through;margin-right:8px}' +
    '.pcard .pr .rmg-was{font-size:.6em}' +
    '.rmg-line{display:flex;align-items:center;gap:8px;margin:14px 0 6px;color:' + RED + ';font-weight:700;font-size:.98rem}' +
    '.rmg-line svg{width:30px;height:27px;flex:none}' +
    '.rmg-pill{display:inline-block;margin-left:8px;background:' + RED + ';color:#fff;font-size:.72rem;font-weight:700;padding:2px 8px;border-radius:7px;vertical-align:middle;white-space:nowrap}' +
    '.mcard s.rmg-was{color:#fff;opacity:.7;font-size:.8em;margin-right:6px}';
  var SPRITE =
    '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
    '<g id="rmg-flake" stroke="#fff" stroke-width="1.4" stroke-linecap="round"><line x1="-5" y1="0" x2="5" y2="0"/><line x1="-2.5" y1="-4.3" x2="2.5" y2="4.3"/><line x1="-2.5" y1="4.3" x2="2.5" y2="-4.3"/></g>' +
    '<g id="rmg-hatg">' +
    '<path d="M14 70C14 38 32 10 58 10C70 10 80 18 86 30C80 28 75 34 79 46C82 55 86 63 90 70Z" fill="#D7373B"/>' +
    '<path d="M58 10C70 10 80 18 86 30C80 28 75 34 79 46C82 55 86 63 90 70L74 70C72 50 70 28 58 10Z" fill="#B82B2F"/>' +
    '<use href="#rmg-flake" x="32" y="36"/><use href="#rmg-flake" x="50" y="24"/><use href="#rmg-flake" x="44" y="52"/><use href="#rmg-flake" x="64" y="44"/><use href="#rmg-flake" x="26" y="58"/>' +
    '<circle cx="58" cy="36" r="1.2" fill="#fff"/><circle cx="36" cy="22" r="1.2" fill="#fff"/><circle cx="70" cy="58" r="1.2" fill="#fff"/><circle cx="38" cy="46" r="1.2" fill="#fff"/>' +
    '<rect x="6" y="64" width="92" height="20" rx="10" fill="#fff" stroke="#E2E2E2"/><circle cx="87" cy="28" r="9" fill="#fff" stroke="#E2E2E2"/>' +
    '</g></defs></svg>';
  var HAT = '<svg viewBox="0 0 104 90" aria-hidden="true"><use href="#rmg-hatg"/></svg>';

  function fr() { return (document.documentElement.lang || '').slice(0, 2) === 'fr' || /^\/fr(\/|$)/.test(location.pathname); }
  function ar() { return (document.documentElement.lang || '').slice(0, 2) === 'ar' || /^\/ar(\/|$)/.test(location.pathname); }
  function es() { return (document.documentElement.lang || '').slice(0, 2) === 'es' || /^\/es(\/|$)/.test(location.pathname); }
  function num(t) { var m = String(t).replace(',', '.').match(/\d+(\.\d+)?/); return m ? parseFloat(m[0]) : NaN; }
  function sar(x) { var c = Math.round(x * 100), n = Math.ceil((c - 99) / 100); if (n < 0) n = 0; return (n + 0.99).toFixed(2); }
  function money(v) { return ar() ? sar(v) + ' ر.س' : fr() ? v.toFixed(2).replace('.', ',') + ' $' : '$' + v.toFixed(2); }
  function off() { return fr() ? '-50 %' : '-50%'; }
  function lineText() { return ar() ? 'عرض عيد الميلاد: خصم 50% حتى 5 يناير' : es() ? 'Oferta de Navidad: 50 % de descuento hasta el 5 de enero' : fr() ? 'Offre de Noël : -50 % jusqu’au 5 janvier' : 'Christmas offer: 50% off until January 5'; }

  function lineBefore(el) {
    var prev = el.previousElementSibling;
    if (prev && prev.classList.contains('rmg-line')) { var s = prev.querySelector('span'); if (s.textContent !== lineText()) s.textContent = lineText(); return; }
    var d = document.createElement('div'); d.className = 'rmg-line'; d.innerHTML = HAT + '<span></span>'; d.querySelector('span').textContent = lineText();
    el.parentNode.insertBefore(d, el);
  }

  function decorate() {
    if (!document.getElementById('rmg-css')) {
      var st = document.createElement('style'); st.id = 'rmg-css'; st.textContent = CSS; document.head.appendChild(st);
      var sp = document.createElement('div'); sp.innerHTML = SPRITE; document.body.appendChild(sp.firstChild);
    }
    document.querySelectorAll('.pcard:not(.rmg)').forEach(function (c) {
      var pr = c.querySelector('.pr'); if (!pr) return;
      var v = num(pr.textContent); if (isNaN(v)) return;
      c.classList.add('rmg');
      pr.innerHTML = '<s class="rmg-was">' + money(v * 2) + '</s><span>' + money(v) + '</span>';
      c.insertAdjacentHTML('afterbegin', '<span class="rmg-hat">' + HAT + '</span><span class="rmg-off">' + off() + '</span>');
    });
    document.querySelectorAll('.pgrid:not(.rmg-g)').forEach(function (g) { g.classList.add('rmg-g'); lineBefore(g); });
    document.querySelectorAll('table.pt td.pr').forEach(function (td) {
      if (td.querySelector('.rmg-was')) return;
      var v = num(td.textContent); if (isNaN(v)) return;
      td.innerHTML = '<s class="rmg-was">' + money(v * 2) + '</s>' + money(v) + '<span class="rmg-pill">' + off() + '</span>';
    });
    document.querySelectorAll('table.pt').forEach(function (t) { lineBefore(t); });
    document.querySelectorAll('.mcard u').forEach(function (u) {
      var v = num(u.textContent); if (isNaN(v)) return;
      var prev = u.previousElementSibling, want = money(v * 2);
      if (prev && prev.classList.contains('rmg-was')) { if (prev.textContent !== want) prev.textContent = want; return; }
      var s = document.createElement('s'); s.className = 'rmg-was'; s.textContent = want; u.parentNode.insertBefore(s, u);
    });
  }

  var busy = false;
  function schedule() { if (busy) return; busy = true; requestAnimationFrame(function () { busy = false; try { decorate(); } catch (e) {} }); }
  function start() { decorate(); new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, characterData: true }); }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();

/* City Stone Houses — cookie consent (Google Consent Mode v2).
   Defaults to "denied" (set inline in <head>). Only analytics_storage is ever granted; ad_* stay denied.
   window.csCookieSettings() reopens the settings panel. */
(function () {
  var KEY = 'cookie_consent';
  function update(analytics) {
    if (typeof window.gtag !== 'function') return;
    window.gtag('consent', 'update', {
      analytics_storage: analytics ? 'granted' : 'denied',
      ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'
    });
  }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function lang() {
    var l = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
    return T[l] ? l : 'en';
  }
  var T = {
    el: { t: 'Σεβόμαστε την ιδιωτικότητά σας', m: 'Με τα στατιστικά (Google Analytics) βλέπουμε ποιες σελίδες βοηθούν τους επισκέπτες, ώστε να βελτιώνουμε το site και τις προσφορές για απευθείας κράτηση. Δεν χρησιμοποιούμε διαφημιστικά cookies.',
          s: 'Ρυθμίσεις', n: 'Αποδοχή μόνο απαραίτητων', a: 'Αποδοχή όλων', p: 'Ενημέρωση Προστασίας Δεδομένων',
          n1: 'Απαραίτητα', n2: 'Για τη λειτουργία του site (π.χ. γλώσσα, η επιλογή σας για τα cookies). Πάντα ενεργά.',
          a1: 'Στατιστικά (Google Analytics)', a2: 'Ανώνυμα στατιστικά επισκεψιμότητας.', v: 'Αποθήκευση επιλογών' },
    en: { t: 'We respect your privacy', m: 'Statistics (Google Analytics) show us which pages help our visitors, so we can improve the site and our direct-booking offers. We do not use advertising cookies.',
          s: 'Settings', n: 'Accept necessary only', a: 'Accept all', p: 'Privacy notice',
          n1: 'Necessary', n2: 'Needed for the site to work (e.g. language, your cookie choice). Always on.',
          a1: 'Statistics (Google Analytics)', a2: 'Anonymous visitor statistics.', v: 'Save choices' },
    de: { t: 'Wir respektieren Ihre Privatsphäre', m: 'Mit Statistiken (Google Analytics) sehen wir, welche Seiten unseren Gästen helfen, und verbessern so die Website und unsere Angebote für Direktbuchungen. Wir verwenden keine Werbe-Cookies.',
          s: 'Einstellungen', n: 'Nur notwendige akzeptieren', a: 'Alle akzeptieren', p: 'Datenschutzhinweis',
          n1: 'Notwendig', n2: 'Für den Betrieb der Website (z. B. Sprache, Ihre Cookie-Auswahl). Immer aktiv.',
          a1: 'Statistiken (Google Analytics)', a2: 'Anonyme Besucherstatistiken.', v: 'Auswahl speichern' },
    fr: { t: 'Nous respectons votre vie privée', m: 'Les statistiques (Google Analytics) nous montrent quelles pages aident nos visiteurs, pour améliorer le site et nos offres de réservation directe. Nous n’utilisons pas de cookies publicitaires.',
          s: 'Paramètres', n: 'Accepter les nécessaires', a: 'Tout accepter', p: 'Politique de confidentialité',
          n1: 'Nécessaires', n2: 'Indispensables au fonctionnement du site (langue, votre choix de cookies). Toujours actifs.',
          a1: 'Statistiques (Google Analytics)', a2: 'Statistiques de visite anonymes.', v: 'Enregistrer' },
    it: { t: 'Rispettiamo la tua privacy', m: 'Le statistiche (Google Analytics) ci mostrano quali pagine aiutano i visitatori, per migliorare il sito e le offerte per la prenotazione diretta. Non usiamo cookie pubblicitari.',
          s: 'Impostazioni', n: 'Accetta solo necessari', a: 'Accetta tutti', p: 'Informativa privacy',
          n1: 'Necessari', n2: 'Servono al funzionamento del sito (lingua, la tua scelta sui cookie). Sempre attivi.',
          a1: 'Statistiche (Google Analytics)', a2: 'Statistiche anonime sulle visite.', v: 'Salva scelte' },
    tr: { t: 'Gizliliğinize saygı duyuyoruz', m: 'İstatistikler (Google Analytics) hangi sayfaların ziyaretçilere yardımcı olduğunu gösterir; böylece siteyi ve doğrudan rezervasyon tekliflerimizi geliştiririz. Reklam çerezi kullanmıyoruz.',
          s: 'Ayarlar', n: 'Yalnızca gerekli olanlar', a: 'Tümünü kabul et', p: 'Gizlilik bildirimi',
          n1: 'Gerekli', n2: 'Sitenin çalışması için gerekli (dil, çerez tercihiniz). Her zaman açık.',
          a1: 'İstatistikler (Google Analytics)', a2: 'Anonim ziyaretçi istatistikleri.', v: 'Seçimleri kaydet' }
  };
  var NAVY = '#0b3a53';
  var BTN = 'border:0;border-radius:30px;padding:11px 20px;font:600 14px/1.2 inherit;cursor:pointer;';
  function el(tag, css, txt) { var e = document.createElement(tag); if (css) e.style.cssText = css; if (txt != null) e.textContent = txt; return e; }
  function close() { var b = document.getElementById('cs-consent'); if (b) b.remove(); }

  function show(openSettings) {
    if (!document.body) return;
    close();
    var L = lang(), s = T[L];
    var cur = null; try { cur = localStorage.getItem(KEY); } catch (e) {}
    var wrap = el('div', 'position:fixed;left:0;right:0;bottom:0;z-index:99999;display:flex;justify-content:center;padding:0 12px 12px;pointer-events:none;');
    wrap.id = 'cs-consent';
    var card = el('div', 'pointer-events:auto;background:#fff;color:#1d2b33;max-width:760px;width:100%;border-radius:18px;box-shadow:0 10px 40px rgba(0,0,0,.25);padding:20px 22px;font:14px/1.5 inherit;box-sizing:border-box;');
    card.setAttribute('role', 'dialog'); card.setAttribute('aria-label', s.t);
    card.appendChild(el('div', 'font-weight:700;font-size:16px;margin-bottom:6px;color:' + NAVY, s.t));
    card.appendChild(el('div', 'margin-bottom:10px;', s.m));
    var link = el('a', 'color:' + NAVY + ';text-decoration:underline;font-size:13px;', s.p);
    link.href = '/privacy.html#' + L;
    card.appendChild(link);

    // settings panel
    var panel = el('div', 'display:none;margin-top:14px;border-top:1px solid #e3e8ec;padding-top:12px;');
    function row(title, desc, control) {
      var r = el('div', 'display:flex;justify-content:space-between;gap:14px;align-items:center;padding:8px 0;');
      var t = el('div'); t.appendChild(el('div', 'font-weight:600;', title)); t.appendChild(el('div', 'font-size:13px;color:#5a7480;', desc));
      r.appendChild(t); r.appendChild(control); return r;
    }
    var always = el('span', 'font-size:12px;color:#5a7480;white-space:nowrap;', '✓');
    var chk = document.createElement('input'); chk.type = 'checkbox'; chk.checked = (cur === 'granted');
    chk.style.cssText = 'width:22px;height:22px;accent-color:' + NAVY + ';cursor:pointer;flex:none;';
    chk.setAttribute('aria-label', s.a1);
    panel.appendChild(row(s.n1, s.n2, always));
    panel.appendChild(row(s.a1, s.a2, chk));
    var saveBtn = el('button', BTN + 'background:' + NAVY + ';color:#fff;margin-top:8px;', s.v); saveBtn.type = 'button';
    saveBtn.onclick = function () { save(chk.checked ? 'granted' : 'denied'); update(chk.checked); close(); };
    panel.appendChild(saveBtn);
    card.appendChild(panel);

    // buttons
    var bar = el('div', 'display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-top:14px;');
    var bS = el('button', BTN + 'background:#fff;color:' + NAVY + ';border:2px solid ' + NAVY + ';', '⚙ ' + s.s); bS.type = 'button';
    var right = el('div', 'display:flex;flex-wrap:wrap;gap:10px;');
    var bN = el('button', BTN + 'background:' + NAVY + ';color:#fff;', s.n); bN.type = 'button';
    var bA = el('button', BTN + 'background:' + NAVY + ';color:#fff;', s.a); bA.type = 'button';
    bS.onclick = function () { panel.style.display = panel.style.display === 'none' ? 'block' : 'none'; };
    bN.onclick = function () { save('denied'); update(false); close(); };
    bA.onclick = function () { save('granted'); update(true); close(); };
    right.appendChild(bN); right.appendChild(bA);
    bar.appendChild(bS); bar.appendChild(right);
    card.appendChild(bar);
    wrap.appendChild(card);
    document.body.appendChild(wrap);
    if (openSettings) panel.style.display = 'block';
  }

  window.csCookieSettings = function () { show(true); };
  var choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) {}
  if (choice === 'granted') { update(true); return; }
  if (choice === 'denied') { return; }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { show(false); });
  else show(false);
})();

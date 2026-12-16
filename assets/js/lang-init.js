// Runs in <head> before first paint so the page never flashes the wrong language.
// Priority: ?lang= > shared .atomistics.ai cookie (ail_lang) > localStorage['ail-lang'] > default 'en'.
(function () {
  var lang = 'en';
  var saved = null;
  var cookieLang = null;
  try { saved = localStorage.getItem('ail-lang'); } catch (e) {}
  if (saved === 'en' || saved === 'zh') lang = saved;
  try {
    var cm = document.cookie.match(/(?:^|;\s*)ail_lang=(en|zh)(?:;|$)/);
    if (cm) cookieLang = cm[1];
  } catch (e) {}
  if (cookieLang) lang = cookieLang;
  var qm = /[?&]lang=(en|zh)\b/.exec(location.search);
  if (qm) lang = qm[1];

  function writeLang(next) {
    try { localStorage.setItem('ail-lang', next); } catch (e) {}
    try {
      var h = location.hostname;
      var dom = (h === 'atomistics.ai' || h.slice(-14) === '.atomistics.ai') ? '; domain=.atomistics.ai' : '';
      document.cookie = 'ail_lang=' + next + dom + '; path=/; max-age=31536000; samesite=lax';
    } catch (e) {}
  }

  if (qm) writeLang(lang);
  else if (cookieLang && cookieLang !== saved) { try { localStorage.setItem('ail-lang', lang); } catch (e) {} }
  else if (!cookieLang && (saved === 'en' || saved === 'zh')) writeLang(lang);

  document.documentElement.setAttribute('data-lang', lang);
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
})();

// Shared header + footer for every page. Include right after <body data-page="...">.
(function () {
  var page = document.body.getAttribute('data-page') || 'home';

  var NAV = [
    { id: 'home',         href: 'index.html',        en: 'Home',         zh: '首页' },
    { id: 'research',     href: 'research.html',     en: 'Research',     zh: '研究方向' },
    { id: 'people',       href: 'people.html',       en: 'People',       zh: '团队成员' },
    { id: 'news',         href: 'news.html',         en: 'News',         zh: '新闻动态' },
    { id: 'resources',    href: 'resources.html',   en: 'Resources',    zh: '开放资源',
      children: [
        { href: 'resources.html#publications', en: 'Publications', zh: '论文成果' },
        { href: 'https://slides.atomistics.ai/', en: 'Research slides', zh: '研究演示' },
        { href: '/StudyGuide/', en: 'Course recommendation', zh: '课程推荐' },
        { href: 'https://github.com/AtomisticIntelligence', en: 'GitHub organization', zh: 'GitHub 组织', external: true }
      ] },
    { id: 'join',         href: 'join.html',         en: 'Join Us',      zh: '加入我们', cta: true },
    { id: 'portal',       href: 'https://portal.atomistics.ai/', en: 'Team Portal', zh: '组内门户', portal: true }
  ];

  var PORTAL_ICON = '<svg class="nav__portal-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="10" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>';

  function t(en, zh) { return '<span class="l-en">' + en + '</span><span class="l-zh">' + zh + '</span>'; }

  function linkHtml(n, extra) {
    var cls = [n.cta ? 'nav__cta' : '', n.portal ? 'nav__portal' : '', n.id === page ? 'is-active' : '', extra || ''].join(' ').trim();
    var label = (n.portal ? PORTAL_ICON : '') + t(n.en, n.zh);
    var a = '<a href="' + n.href + '"' + (cls ? ' class="' + cls + '"' : '') +
      (n.id === page ? ' aria-current="page"' : '') + '>' + label + '</a>';
    if (!n.children) return a;
    var sub = n.children.map(function (c) {
      return '<a href="' + c.href + '"' + (c.external ? ' target="_blank" rel="noopener"' : '') + '>' + t(c.en, c.zh) + '</a>';
    }).join('');
    return '<div class="nav__item nav__item--sub">' + a +
      '<div class="nav__sub"><div class="nav__sub-inner">' + sub + '</div></div></div>';
  }

  // The primary links are centred in the bar; Join / Team Portal belong to the
  // right-hand action group and are repeated inside the mobile menu.
  function isAction(n) { return !!(n.cta || n.portal); }
  var primaryLinks = NAV.filter(function (n) { return !isAction(n); }).map(function (n) { return linkHtml(n); }).join('');
  var barActions = NAV.filter(isAction).map(function (n) { return linkHtml(n, 'nav__bar-only'); }).join('');
  var menuActions = NAV.filter(isAction).map(function (n) { return linkHtml(n, 'nav__menu-only'); }).join('');

  var header =
    '<header class="nav" id="top">' +
      '<div class="nav__inner">' +
        '<a class="brand" href="index.html" aria-label="Atomistic Intelligence Lab">' +
          '<img class="brand__logo" src="assets/img/logo/AtomisticIntelligenceLab_horizontal_whitepurple.svg" alt="Atomistic Intelligence Lab">' +
        '</a>' +
        '<nav class="nav__links" id="nav-links" aria-label="Main">' + primaryLinks + menuActions + '</nav>' +
        '<div class="nav__tools">' + barActions +
          '<button class="lang-toggle" id="lang-toggle" type="button" aria-label="切换语言 / Switch language">' +
            '<span class="lang-toggle__opt lang-toggle__opt--zh">中</span>' +
            '<span class="lang-toggle__opt lang-toggle__opt--en">EN</span>' +
          '</button>' +
          '<button class="nav__burger" id="nav-burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="nav-links">' +
            '<span></span><span></span><span></span>' +
          '</button>' +
        '</div>' +
      '</div>' +
    '</header>';

  var footer =
    '<footer class="footer">' +
      '<div class="wrap footer__inner">' +
        '<div>' +
          '<div class="footer__brand">' +
            '<img class="footer__logo" src="assets/img/logo/AtomisticIntelligenceLab_horizontal_white.svg" alt="Atomistic Intelligence Lab">' +
            '<span class="footer__cn l-zh">原子智能实验室</span>' +
          '</div>' +
          '<div>' + t('Institute of AI Innovation and Industry (AI³), Fudan University', '复旦大学人工智能创新与产业研究院（AI³）') + '</div>' +
        '</div>' +
        '<div class="footer__links">' +
          '<a href="https://portal.atomistics.ai/">' + t('Team Portal', '组内门户') + '</a>' +
          '<a href="https://github.com/AtomisticIntelligence" target="_blank" rel="noopener">GitHub</a>' +
          '<a href="https://scholar.google.com/citations?user=PRPXA0QAAAAJ&amp;hl=en" target="_blank" rel="noopener">Google Scholar</a>' +
          '<a href="https://ai3.fudan.edu.cn/" target="_blank" rel="noopener">Fudan AI³</a>' +
        '</div>' +
      '</div>' +
      '<div class="wrap footer__copy">© ' + Math.max(2026, new Date().getFullYear()) + ' ' +
        t('Atomistic Intelligence Lab, Fudan University', '复旦大学 原子智能实验室') + '</div>' +
    '</footer>';

  document.body.insertAdjacentHTML('afterbegin', header);
  document.addEventListener('DOMContentLoaded', function () {
    document.body.insertAdjacentHTML('beforeend', footer);
  });
})();

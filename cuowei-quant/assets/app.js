/* 错位的量化金融 · 阅读页交互（无依赖，highlight.js 可选） */
(function () {
  'use strict';

  /* ---------- 深色模式 ---------- */
  var root = document.documentElement;
  var KEY = 'cw-theme';

  function applyTheme(mode) {
    root.setAttribute('data-theme', mode);
    document.querySelectorAll('link[data-hljs]').forEach(function (link) {
      link.media = link.getAttribute('data-hljs') === mode ? 'all' : 'not all';
    });
    var btn = document.getElementById('theme-toggle');
    if (btn) btn.textContent = mode === 'dark' ? '☀' : '◐';
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { }
  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (prefersDark ? 'dark' : 'light'));

  var toggle = document.getElementById('theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem(KEY, next); } catch (e) { }
    });
  }

  /* ---------- 阅读进度 ---------- */
  var bar = document.getElementById('progress');
  function updateProgress() {
    if (!bar) return;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var pct = h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0;
    bar.style.width = pct.toFixed(2) + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  /* ---------- 代码块：语言标注 + 复制 ---------- */
  var blocks = document.querySelectorAll('.content pre > code');
  Array.prototype.forEach.call(blocks, function (code) {
    var pre = code.parentElement;
    var cls = (code.className || '').match(/language-([\w-]+)/);
    var lang = cls ? cls[1] : '';
    pre.classList.add('code-block');
    if (lang && lang !== 'text') pre.setAttribute('data-lang', lang);

    if (window.hljs) {
      try {
        // 知乎导出的代码块语言标记都是 text，交给 hljs 自动识别
        if (!lang || lang === 'text' || !window.hljs.getLanguage(lang)) code.className = '';
        window.hljs.highlightElement(code);
      } catch (e) { }
    }

    var btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.type = 'button';
    btn.textContent = '复制';
    btn.addEventListener('click', function () {
      var text = code.innerText;
      var done = function () {
        btn.textContent = '已复制';
        setTimeout(function () { btn.textContent = '复制'; }, 1400);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { });
      } else {
        var ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); } catch (e) { }
        document.body.removeChild(ta);
      }
    });
    pre.appendChild(btn);
  });

  /* ---------- 侧栏目录高亮 ---------- */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc a'));
  if (tocLinks.length) {
    var headings = tocLinks.map(function (a) {
      return document.getElementById(decodeURI(a.getAttribute('href').slice(1)));
    }).filter(Boolean);

    var spy = function () {
      var offset = window.innerHeight * 0.28;
      var current = headings[0];
      headings.forEach(function (h) {
        if (h.getBoundingClientRect().top <= offset) current = h;
      });
      tocLinks.forEach(function (a) {
        var id = decodeURI(a.getAttribute('href').slice(1));
        a.classList.toggle('active', current && id === current.id);
      });
    };
    window.addEventListener('scroll', spy, { passive: true });
    spy();
  }

  /* ---------- 键盘翻页 ---------- */
  var prev = document.querySelector('.chapter-nav .nav-prev');
  var next = document.querySelector('.chapter-nav .nav-next');
  document.addEventListener('keydown', function (e) {
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'ArrowLeft' && prev) location.href = prev.href;
    if (e.key === 'ArrowRight' && next) location.href = next.href;
  });
})();

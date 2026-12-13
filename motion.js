/* ============================================================
   滚动入场动效 · 渐进增强
   - 尊重 prefers-reduced-motion（不启用）
   - 兼容 JS 动态渲染的卡片（MutationObserver）
   - IntersectionObserver 不可用时立即全部显示
   ============================================================ */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return; // 保持内容完全可见，不做任何隐藏

  root.classList.add('js-motion');

  // 需要入场的区块（动态卡片由 observeNode 处理）
  var sectionSelector = '.section-head, .sub-section-head, .danxia-feature, .science-note, .origin-flow, .view-grid, .feature-grid, .route-grid, .food-grid, .gallery-strip, .danxia-hero-strip, .photo-duo';
  var cardSelector = '.popular-card, .spot-card, .gallery-item, .spot-item, .feature-card, .view-card, .route-card, .food-card, .origin-step, .overview-card, .switch-card, .district';
  // 下拉菜单、弹层内的元素不参与滚动入场，避免打开时不可见
  var excluded = '.drop, .layer, .recommend-row';

  var seen = new WeakSet();
  var io = null;

  function mark(el) {
    if (!el || seen.has(el)) return;
    if (el.matches(excluded) || el.closest(excluded)) return;
    seen.add(el);
    el.setAttribute('data-reveal', '');
    var parent = el.parentElement;
    var siblings = parent ? Array.prototype.filter.call(parent.children, function (c) {
      return c.matches && c.matches(cardSelector);
    }) : [];
    var idx = siblings.indexOf(el);
    if (idx > 0) el.style.setProperty('--reveal-delay', Math.min(idx * 45, 360) + 'ms');
    if (io) io.observe(el);
    else el.classList.add('in');
  }

  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
  }

  function scan(scope) {
    var node = scope || document;
    if (node.matches && node.matches(sectionSelector + ', ' + cardSelector)) mark(node);
    Array.prototype.forEach.call(node.querySelectorAll(sectionSelector + ', ' + cardSelector), mark);
  }

  scan();

  // 监听动态渲染：app.js / page.js 在脚本中生成卡片
  if ('MutationObserver' in window) {
    var mo = new MutationObserver(function (records) {
      records.forEach(function (r) {
        Array.prototype.forEach.call(r.addedNodes, function (n) {
          if (n.nodeType === 1) scan(n);
        });
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    // 一定时间后断开，避免长期开销
    setTimeout(function () { mo.disconnect(); }, 4000);
  } else {
    setTimeout(scan, 120);
    setTimeout(scan, 500);
  }

  // 顶部导航随滚动加深阴影
  var header = document.querySelector('.site-header, .sub-header');
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 12) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 兜底：页面加载 2.5s 后仍未进入视口的元素直接显示，避免异常空白
  setTimeout(function () {
    Array.prototype.forEach.call(document.querySelectorAll('[data-reveal]:not(.in)'), function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 1.2) el.classList.add('in');
    });
  }, 2500);
})();

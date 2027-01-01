/* Laptop homepage: keeps the hero's welcome block on screen, and runs the chapter markers.
   Chapter markers: each section opens with its number, its name and a line in its own colour that draws across as it comes into view.
   Phone layout is left alone for now. */
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css = document.createElement('style');
  css.textContent =
    /* chapter marker */
    '.chap{position:relative;z-index:2;display:flex;align-items:center;gap:18px;padding:40px 34px 0;margin:0;border:0;height:auto}' +
    '.chap-n{display:block;overflow:hidden;font-family:"Tumbler Karma",sans-serif;font-size:48px;line-height:1.02;padding-top:4px}' +
    '.chap-n b{display:block;font-weight:400;transform:translateY(105%);transition:transform .7s cubic-bezier(.2,.9,.25,1.15)}' +
    '.chap-t{position:relative;display:block;padding:7px 12px 5px;font-family:"Inter Tight",sans-serif;font-weight:600;font-size:18px;letter-spacing:.14em;white-space:nowrap}' +
    '.chap-t span{position:relative;z-index:1;color:#fff;opacity:0}' +
    '.chap-t::after{content:"";position:absolute;inset:0;background:currentColor;transform:scaleX(0);transform-origin:left;border-radius:4px}' +
    '.chap-line{flex:1;height:3px;background:currentColor;border-radius:3px;transform:scaleX(0);transform-origin:left;transition:transform 1.25s cubic-bezier(.75,0,.2,1) .3s}' +
    '.chap-d{font-family:"Inter Tight",sans-serif;font-weight:600;font-size:13px;letter-spacing:.12em;color:rgba(255,255,255,.6);white-space:nowrap;opacity:0;transform:translateY(10px);transition:opacity .5s ease 1.2s,transform .6s cubic-bezier(.2,.8,.2,1) 1.2s}' +
    '.chap.on .chap-n b{transform:none}' +
    '.chap.on .chap-t::after{animation:chapwipe .8s cubic-bezier(.7,0,.25,1) .12s both}' +
    '.chap.on .chap-t span{animation:chaptext .8s steps(1) .12s both}' +
    '.chap.on .chap-line{transform:scaleX(1)}' +
    '.chap.on .chap-d{opacity:1;transform:none}' +
    '@keyframes chapwipe{0%{transform:scaleX(0);transform-origin:left}48%{transform:scaleX(1);transform-origin:left}52%{transform:scaleX(1);transform-origin:right}100%{transform:scaleX(0);transform-origin:right}}' +
    '@keyframes chaptext{0%{opacity:0}50%{opacity:1}100%{opacity:1}}' +
    /* section headings rise out of a slot as they come into view */
    '.h-pre{clip-path:inset(0 0 100% 0);transform:translateY(45%)}' +
    '.h-pre.h-on{clip-path:inset(-20% -5% -20% -5%);transform:none;transition:clip-path .9s cubic-bezier(.2,.8,.2,1),transform .9s cubic-bezier(.2,.8,.2,1)}' +
    '@media (prefers-reduced-motion: reduce){.h-pre{clip-path:none!important;transform:none!important}}' +
    '@media (prefers-reduced-motion: reduce){.chap .chap-n b,.chap .chap-line,.chap .chap-d{transform:none!important;opacity:1!important;transition:none!important}.chap .chap-t span{opacity:1!important;animation:none!important}.chap .chap-t::after{display:none}}';
  document.head.appendChild(css);

  var hero = null, vid = null, txt = null, ticking = false;

  function find() {
    var top = document.getElementById('top');
    if (!top) return true;
    var h = top.firstElementChild;
    if (!h || !h.querySelector('.nv')) return false;
    if (h !== hero) {
      hero = h; vid = h.querySelector('.nv');
      txt = null;
      // the welcome block: the last direct child that holds the buttons
      [].forEach.call(h.children, function (c) { if (c.querySelector && c.querySelector('a') && /Karibu|portfolio/i.test(c.textContent)) txt = c; });
    }
    return true;
  }

  function update() {
    ticking = false;
    if (!find()) return;
    var vh = window.innerHeight;
    // on screens shorter than the hero (most laptops), lift the welcome line and buttons so they sit inside the screen
    if (txt) {
      var r = hero.getBoundingClientRect(), k = r.height / (hero.offsetHeight || r.height || 1), over = hero.classList.contains('ph-hero') ? 0 : Math.max(0, r.height - vh);   /* phones: no lift. On iPhone the screen height changes as Safari's bar hides, which made the welcome lines jump */
      txt.style.transform = over > 1 ? 'translateY(' + (-over / k).toFixed(1) + 'px)' : '';
    }
    if (!reduce) [].forEach.call(document.querySelectorAll('#top > :not(:first-child) h2, .ph-sec h2, .ph-stop-t'), function (el) {
      var t = el.getBoundingClientRect().top;
      if (!el.classList.contains('h-pre')) { if (t > vh * 0.95) el.classList.add('h-pre'); else return; }
      if (t < vh * 0.88) el.classList.add('h-on'); else if (t > vh) el.classList.remove('h-on');
    });
    // the numbers under the hero count up the first time they're seen
    [].forEach.call(document.querySelectorAll('[data-count]'), function (el) {
      if (el.dataset.done) return;
      var r = el.getBoundingClientRect(); if (r.top > vh * 0.92 || r.bottom < 0) return;
      el.dataset.done = '1'; var n = +el.getAttribute('data-count'); if (reduce || !n) return;
      var t0 = performance.now();
      (function f(t) { var q = Math.min(1, (t - t0) / 1100); el.textContent = Math.round(n * (1 - Math.pow(1 - q, 3))) + (el.getAttribute('data-suffix') || ''); if (q < 1) requestAnimationFrame(f); })(t0);
    });
    [].forEach.call(document.querySelectorAll('.chap'), function (c) {
      var t = c.getBoundingClientRect().top;
      if (t < vh * 0.86) c.classList.add('on');
      else if (t > vh) c.classList.remove('on');   // plays again next time you scroll down to it
    });
  }
  /* keyboard: links and buttons inside hidden cards (the work carousel keeps ten cards out of sight) are skipped by Tab */
  var FOC = 'a[href],button,input,select,textarea,video[controls],[tabindex]';
  function tabs() {
    [].forEach.call(document.querySelectorAll('[aria-hidden="true"]'), function (box) {
      [].forEach.call(box.querySelectorAll(FOC), function (el) { if (el.getAttribute('tabindex') !== '-1') { el.setAttribute('tabindex', '-1'); el.dataset.tabOff = '1'; } });
    });
    [].forEach.call(document.querySelectorAll('[data-tab-off]'), function (el) { if (!el.closest('[aria-hidden="true"]')) { el.removeAttribute('tabindex'); delete el.dataset.tabOff; } });
  }
  /* phone: the corner buttons slide up out of the way while you scroll down to read, and come back when you scroll up */
  var lastY = 0;
  function tuck() {
    var y = window.scrollY, phone = window.innerWidth <= 820, root = document.documentElement;
    if (!phone || y < 120 || y < lastY - 4) root.classList.remove('ui-tuck');
    else if (y > lastY + 4) root.classList.add('ui-tuck');
    if (Math.abs(y - lastY) > 4) lastY = y;
  }
  var tabT = 0;
  function ask() { if (!ticking) { ticking = true; requestAnimationFrame(function () { update(); tuck(); if (!tabT) tabT = setTimeout(function () { tabT = 0; tabs(); }, 250); }); } }
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', ask);
  // the page is drawn after this script runs; keep looking until the hero exists, then whenever React redraws
  new MutationObserver(ask).observe(document.documentElement, { childList: true, subtree: true });
  ask();
})();

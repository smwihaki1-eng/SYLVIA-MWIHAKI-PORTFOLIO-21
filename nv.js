/* The video hero: Sylvia's charms loop, playing where the signpost canvas sits.
   Same hook as the pile (window.NH_mount(canvas, cfg, mode) -> {stop, quiet}), so the page needs no other change.
   Laptop: the 16:9 loop fills the screen. Phone: the 9:16 phone loop fills the screen. */
(function () {
  var BASE = (document.currentScript && document.currentScript.src) ? document.currentScript.src.replace(/[^\/]*$/, '') : 'hero/';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css = document.createElement('style');
  css.textContent =
    '.nv{position:absolute;overflow:hidden;background:#0A0709;pointer-events:none}' +
    '.nv video{position:absolute;display:block;object-fit:cover;background:#0A0709}' +
    '.nv-ph video{-webkit-mask:linear-gradient(#000 88%,transparent);mask:linear-gradient(#000 88%,transparent)}';
  document.head.appendChild(css);

  function mount(canvas, cfg, mode) {
    var host = canvas.parentElement; if (!host) return null;
    if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    canvas.style.visibility = 'hidden';
    if (cfg && cfg.input) cfg.input.style.display = 'none';
    var phone = mode === 'phone';
    var box = document.createElement('div'); box.className = phone ? 'nv nv-ph' : 'nv';
    box.setAttribute('role', 'img');
    box.setAttribute('aria-label', 'A heap of frosted acrylic chain links, daisies and design charms on black, swaying around a steel name tag that reads Sylvia Mwihaki.');
    box.style.zIndex = canvas.style.zIndex || 0;
    var v = document.createElement('video');
    var src = BASE + (phone ? 'loop2-phone' : 'loop3');
    v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true; v.preload = 'auto';
    v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', ''); v.setAttribute('aria-hidden', 'true');
    v.poster = src + '.jpg'; v.src = src + '.mp4';
    box.appendChild(v);
    host.insertBefore(box, canvas.nextSibling);

    function place() {
      var W = canvas.offsetWidth, H = canvas.offsetHeight;
      box.style.left = canvas.offsetLeft + 'px'; box.style.top = canvas.offsetTop + 'px';
      box.style.width = W + 'px'; box.style.height = H + 'px';
      if (!phone) { v.style.cssText = 'left:0;top:0;width:100%;height:100%'; return; }
      // phone: her tall 9:16 loop fills the screen; the welcome text sits over the bottom of it
      v.style.cssText = 'left:0;top:0;width:100%;height:100%';
    }
    place();
    var ro = window.ResizeObserver ? new ResizeObserver(place) : null; if (ro) ro.observe(canvas); else window.addEventListener('resize', place);

    function play() { if (reduce) return; var q = v.play(); if (q && q.catch) q.catch(function () {}); }
    // pause when the hero is off screen, so it isn't decoding while people read the rest of the page
    var io = window.IntersectionObserver ? new IntersectionObserver(function (e) { if (e[0].isIntersecting) play(); else v.pause(); }) : null;
    if (io) io.observe(box); else play();
    // some phones block autoplay until the first touch
    function nudge() { if (v.paused) play(); }
    document.addEventListener('touchstart', nudge, { once: true, passive: true });

    return {
      stop: function () { if (ro) ro.disconnect(); if (io) io.disconnect(); v.pause(); v.removeAttribute('src'); v.load(); box.remove(); canvas.style.visibility = ''; if (cfg && cfg.input) cfg.input.style.display = ''; },
      quiet: function () {}
    };
  }
  window.NH_mount = mount;
})();

/* Hero exit.
   SLICE (?tx=slice): as you scroll, the video breaks into slanted bands, like the stripes in the countdown, and the bands
   slide past each other in opposite directions, each showing a strip of pink, lime, orange or amber where it pulls away.
   It all stays inside the hero's own frame, so the brands and agencies coming up are never covered.
   Scroll back up and it rejoins into one picture.
   DRIFT (default, her pick): the video sinks at half speed behind the hero's bottom edge. */
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  var mode = /[?&]tx=slice/.test(location.search) ? 'slice' : 'drift';   /* she chose Drift; ?tx=slice shows the other one */
  var COLS = ['#FF3EA5', '#D6F20B', '#FF6A12', '#FFB01F'];
  var BANDS = 7, ANG = -18 * Math.PI / 180;
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  var cv = null, cx = null, box = null, vid = null, hero = null;
  function find() {
    var b = document.querySelector('.nv'); if (!b) return false;
    var v = b.querySelector('video') || b.querySelector('.pile-host'); if (!v) return false;   /* the charm pile drifts too */
    var top = document.getElementById('top');
    var h = top && top.firstElementChild && top.firstElementChild.contains(b) ? top.firstElementChild : b.closest('.ph-hero');
    if (!h) return false;
    if (b !== box) {
      box = b; vid = v; hero = h;
      if (mode === 'slice') {
        cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true');
        cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:none;pointer-events:none;z-index:1';
        box.appendChild(cv); cx = cv.getContext('2d');
      }
    }
    return true;
  }

  function progress() { var r = hero.getBoundingClientRect(); return clamp(-r.top / (r.height * 0.8)); }

  function draw() {
    var p = progress();
    if (mode === 'drift') {
      vid.style.transformOrigin = '50% 50%';
      var sc = vid.tagName === 'VIDEO' ? ' scale(' + (1 + 0.06 * p).toFixed(4) + ')' : '';   /* no scale on the pile, so a click still lands on the charm under it */
      if (vid.tagName !== 'VIDEO') window.__pileCut = Math.min(1, p * 2.2);
      vid.style.transform = p > 0 ? 'translateY(' + (p * box.offsetHeight * (vid.tagName === 'VIDEO' ? 0.45 : (window.innerWidth < 900 ? 0 : -0.16))).toFixed(1) + 'px)' + sc : '';
      return false;
    }
    if (p <= 0.001) { cv.style.display = 'none'; vid.style.visibility = ''; return false; }
    var W = box.offsetWidth, H = box.offsetHeight, dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    if (vid.readyState < 2) return true;
    cv.style.display = 'block'; vid.style.visibility = 'hidden';
    var c = cx; c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.fillStyle = '#0A0709'; c.fillRect(0, 0, W, H);
    // cover-fit the video, then let the whole picture sink a little as the hero leaves
    var vw = vid.videoWidth || 16, vh = vid.videoHeight || 9, s = Math.max(W / vw, H / vh), dw = vw * s, dh = vh * s;
    var e = ease(p), sink = p * H * 0.28;
    var dx = Math.cos(ANG), dy = Math.sin(ANG), nx = -dy, ny = dx;      // along the band, and across it
    var span = Math.abs(W * nx) + Math.abs(H * ny), bw = span / BANDS, L = Math.hypot(W, H) * 1.5;
    var c0x = W / 2, c0y = H / 2 + sink;
    for (var i = 0; i < BANDS; i++) {
      var off = -span / 2 + i * bw;                                      // where this band sits, across
      var slide = (i % 2 ? 1 : -1) * e * W * (0.18 + 0.05 * (i % 3));     // how far it slides along itself
      c.save();
      c.beginPath();
      var ax = c0x + nx * off, ay = c0y + ny * off, bx = c0x + nx * (off + bw + 0.6), by = c0y + ny * (off + bw + 0.6);
      c.moveTo(ax - dx * L, ay - dy * L); c.lineTo(ax + dx * L, ay + dy * L); c.lineTo(bx + dx * L, by + dy * L); c.lineTo(bx - dx * L, by - dy * L); c.closePath();
      c.clip();
      c.fillStyle = COLS[i % COLS.length]; c.fillRect(-W, -H, W * 3, H * 3);   // the colour that shows where the band pulls away
      c.drawImage(vid, (W - dw) / 2 + dx * slide, (H - dh) / 2 + sink + dy * slide, dw, dh);
      c.restore();
    }
    return true;
  }

  var ticking = false, loopOn = false;
  function frame() {
    ticking = false;
    if (!find()) return;
    var live = draw();
    // while the bands are out, keep redrawing so the video stays in motion inside them
    if (live && !loopOn) { loopOn = true; requestAnimationFrame(function again() { if (!find() || !draw()) { loopOn = false; return; } requestAnimationFrame(again); }); }
  }
  function ask() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', ask);
  new MutationObserver(ask).observe(document.documentElement, { childList: true, subtree: true });
  ask();
})();

(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var anim = document.documentElement.classList.contains('anim');
  var mqDesktop = window.matchMedia('(min-width: 981px)');

  function clamp01(v){ return v < 0 ? 0 : v > 1 ? 1 : v; }

  /* ---- Hero parallax — layers drift with the cursor ---- */
  (function () {
    if (!anim) return;
    var scene = document.getElementById('scene');
    if (!scene || !window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    var layers = Array.prototype.slice.call(scene.querySelectorAll('.hlayer'));
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    function tick(){
      cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06;
      layers.forEach(function (l) {
        var d = parseFloat(l.getAttribute('data-depth')) || 0;
        l.style.transform = 'translate(' + (cx * d).toFixed(2) + 'px,' + (cy * d * 0.45).toFixed(2) + 'px)';
      });
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) raf = requestAnimationFrame(tick); else raf = 0;
    }
    document.addEventListener('mousemove', function (e) {
      tx = (e.clientX / window.innerWidth - 0.5) * -1;   /* max ±depth/2 px */
      ty = (e.clientY / window.innerHeight - 0.5) * -1;
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
  })();

  /* ---- Portfolio wall — the hover glow follows the cursor (pointer:fine only;
          without this the CSS wash still shows at its default position) ---- */
  (function () {
    if (!anim || !window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    var wall = document.querySelector('.wall');
    if (!wall || !wall.addEventListener) return;
    wall.addEventListener('pointermove', function (e) {
      var t = e.target && e.target.closest ? e.target.closest('.wtile') : null;
      if (!t) return;
      var r = t.getBoundingClientRect();
      if (!r.width || !r.height) return;
      t.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
      t.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    }, { passive: true });
  })();

  /* =========================================================================
     THE CENTERPIECE — split steps ↔ growing plant.
     One progress value p (0→1) drives everything: the horizontal travel of
     the step cards, the vine filling bottom→top, the active card, the meter,
     and the plant growing from seed to bloom.
     Desktop: the section pins and scroll scrubs p.
     Mobile / reduced-motion / no-JS: cards scroll natively; on mobile the
     horizontal scroll position drives p instead.
     ========================================================================= */
  (function () {
    var stage = document.getElementById('process');
    var pin = stage ? stage.querySelector('.steps-pin') : null;
    var view = document.getElementById('sview');
    var track = document.getElementById('strack');
    var plant = document.getElementById('plant');
    if (!stage || !pin || !view || !track || !plant) return;

    var paths = Array.prototype.slice.call(plant.querySelectorAll('.pgrow'));
    var leaves = Array.prototype.slice.call(plant.querySelectorAll('.pleaf'));
    var cards = Array.prototype.slice.call(track.querySelectorAll('.scard'));
    var nodes = Array.prototype.slice.call(stage.querySelectorAll('.vnode'));
    var vfill = document.getElementById('vfill');
    var vtip = document.getElementById('vtip');
    var mfill = document.getElementById('mfill');
    var stepNow = document.getElementById('stepNow');
    var stageLabel = document.getElementById('stageLabel');

    paths.forEach(function (p) {
      var L = 320;
      try { L = p.getTotalLength(); } catch (e) {}
      p._len = L;
      p.style.strokeDasharray = L + ' ' + L;
    });

    function easeOut(t){ return t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(1 - t, 3); }

    function growPlant(p){
      paths.forEach(function (el) {
        var a = parseFloat(el.getAttribute('data-from'));
        var b = parseFloat(el.getAttribute('data-to'));
        var f = clamp01((p - a) / (b - a));
        el.style.strokeDashoffset = (el._len * (1 - f)).toFixed(1);
      });
      leaves.forEach(function (el) {
        var at = parseFloat(el.getAttribute('data-at'));
        var s = easeOut((p - at) / 0.08);
        var pop = (s > 0 && s < 1) ? 1 + 0.22 * Math.sin(s * Math.PI) : 1;
        el.setAttribute('transform', el.getAttribute('data-t') + ' scale(' + (s * pop).toFixed(3) + ')');
      });
    }

    var labels = [
      [0.03, 'a seed, planted'],
      [0.17, 'first leaves'],
      [0.36, 'taking root, branching'],
      [0.58, 'leafing out'],
      [0.84, 'reaching the light'],
      [0.97, 'in bloom'],
      [1.01, 'grown — funded']
    ];
    function labelFor(p){
      for (var i = 0; i < labels.length; i++) if (p < labels[i][0]) return labels[i][1];
      return labels[labels.length - 1][1];
    }

    function apply(p){
      growPlant(p);
      var idx = Math.min(5, Math.floor(p * 6));
      cards.forEach(function (c, i) { c.classList.toggle('on', i === idx); });
      nodes.forEach(function (n, i) { n.classList.toggle('on', p * 6 >= i + 0.55); });
      if (vfill) vfill.style.height = (p * 100).toFixed(2) + '%';
      if (vtip) vtip.classList.toggle('on', p > 0.97);
      if (mfill) mfill.style.width = (p * 100).toFixed(2) + '%';
      if (stepNow) stepNow.textContent = String(idx + 1);
      if (stageLabel) stageLabel.textContent = labelFor(p);
      // desktop: translate the track horizontally
      if (anim && mqDesktop.matches) {
        var max = track.scrollWidth - view.clientWidth;
        if (max > 0) track.style.transform = 'translate3d(' + (-p * max).toFixed(1) + 'px,0,0)';
      } else {
        track.style.transform = '';
      }
    }

    /* sticky engages when stage top reaches navH (= viewport height − pin height) */
    function progress(){
      var navH = window.innerHeight - pin.offsetHeight;
      var rect = stage.getBoundingClientRect();
      var total = stage.offsetHeight - pin.offsetHeight;
      if (total <= 10) return 1;
      return clamp01((navH - rect.top) / total);
    }

    var cur = -1, target = 0, raf = 0;
    function tick(){
      cur = cur < 0 ? target : cur + (target - cur) * 0.16;
      if (Math.abs(target - cur) < 0.0012) { cur = target; apply(cur); raf = 0; return; }
      apply(cur);
      raf = requestAnimationFrame(tick);
    }
    function onScroll(){
      if (!(anim && mqDesktop.matches)) return;
      target = progress();
      if (!raf) raf = requestAnimationFrame(tick);
    }
    function onTrackScroll(){
      if (anim && mqDesktop.matches) return;
      var max = view.scrollWidth - view.clientWidth;
      target = max > 0 ? clamp01(view.scrollLeft / max) : 0;
      if (!raf) raf = requestAnimationFrame(tick);
    }

    if (reduce) {
      growPlant(1);
      nodes.forEach(function (n) { n.classList.add('on'); });
      if (vtip) vtip.classList.add('on');
      if (mfill) mfill.style.width = '100%';
      if (stageLabel) stageLabel.textContent = labelFor(1);
      cards.forEach(function (c) { c.classList.remove('on'); });
    } else {
      apply(0);
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', function(){ cur = -1; onScroll(); onTrackScroll(); }, { passive: true });
      view.addEventListener('scroll', onTrackScroll, { passive: true });
      onScroll(); onTrackScroll();
    }
  })();

  /* ---- Count-up on stat numbers ---- */
  function countUp(el){
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (isNaN(target)) return;
    if (reduce) { el.textContent = target; return; }
    var start = null, dur = 1200, done = false;
    function finish(){ if (!done){ done = true; el.textContent = target; } }
    var guard = setTimeout(finish, 1600);
    function step(ts){
      if (done) return;
      if (start === null){ start = ts; el.textContent = '0'; }
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(eased * target);
      if (p < 1) requestAnimationFrame(step); else { clearTimeout(guard); finish(); }
    }
    requestAnimationFrame(step);
  }

  /* ---- Scroll reveal (visible-by-default; deterministic rect check) ---- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  function reveal(el){ if (el.classList.contains('in')) return; el.classList.add('in'); el.querySelectorAll('[data-count]').forEach(countUp); }
  function showAll(){ reveals.forEach(function(el){ el.classList.add('in'); el.querySelectorAll('[data-count]').forEach(function(c){ c.textContent = c.getAttribute('data-count'); }); }); reveals = []; }
  function checkReveals(){
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    for (var i = reveals.length - 1; i >= 0; i--){
      var el = reveals[i];
      if (el.getBoundingClientRect().top < vh * 0.90){ reveal(el); reveals.splice(i, 1); }
    }
  }
  if (reduce){ showAll(); }
  else {
    checkReveals();
    window.addEventListener('scroll', checkReveals, { passive: true });
    window.addEventListener('resize', checkReveals, { passive: true });
    setTimeout(showAll, 3000);
  }

  /* ---- Submit form (storyboard: no real submit) ---- */
  var form = document.getElementById('cform');
  if (form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var note = document.getElementById('cnote');
      form.querySelector('.cinput-row').style.display = 'none';
      if (note){ note.className = 'cthanks'; note.textContent = '✓ Received. A partner at Do will read it.'; }
    });
  }
})();

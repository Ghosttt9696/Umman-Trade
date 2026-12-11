/* UMMAN TRADE — site scripts (no dependencies) */

/* Goals for visitor statistics (Yandex Metrika / Google Analytics), if they are connected */
function trackGoal(name) {
  try {
    if (window.ym && window.__ym) window.ym(window.__ym, 'reachGoal', name);
    if (window.gtag) window.gtag('event', name === 'lead' || name === 'whatsapp_lead' ? 'generate_lead' : name, { method: name });
  } catch (e) { /* statistics are optional */ }
}
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href]');
  if (!a) return;
  var h = a.getAttribute('href');
  if (h.indexOf('tel:') === 0) trackGoal('phone_click');
  else if (h.indexOf('https://wa.me/') === 0) trackGoal('whatsapp_click');
  else if (h.indexOf('mailto:') === 0) trackGoal('email_click');
  else if (a.hasAttribute('download')) trackGoal('doc_download');
});
(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');

  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } },
  };

  // Remember the language the visitor is reading
  store.set('lang', doc.lang);
  document.querySelectorAll('[data-lang]').forEach(function (a) {
    a.addEventListener('click', function () { store.set('lang', a.getAttribute('data-lang')); });
  });

  // ---------- header shadow on scroll ----------
  var header = document.querySelector('[data-header]');
  var onScroll = function () { header && header.classList.toggle('is-scrolled', window.scrollY > 8); };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // ---------- mobile menu ----------
  var burger = document.querySelector('[data-burger]');
  var nav = document.querySelector('[data-nav]');
  function setMenu(open) {
    if (!burger || !nav) return;
    burger.setAttribute('aria-expanded', String(open));
    burger.querySelector('.sr-only').textContent = burger.getAttribute(open ? 'data-label-close' : 'data-label-open');
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  }
  if (burger) {
    burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    window.matchMedia('(min-width: 1121px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });
  }

  // ---------- New Year theme ----------
  // Shown from 10 Dec 2026 through 15 Jan 2027 (visitor's local time).
  // Preview at any time with ?festive=1, hide with ?festive=0.
  (function festive() {
    var FROM = new Date(2026, 11, 10); // 10 Dec 2026, 00:00
    var UNTIL = new Date(2027, 0, 16); // up to the end of 15 Jan 2027
    var forced = /[?&]festive=([01])/.exec(location.search);
    var now = new Date();
    if (!(forced ? forced[1] === '1' : now >= FROM && now < UNTIL)) return;
    doc.classList.add('is-festive');

    // string of lights under the header
    if (header) {
      var garland = document.createElement('div');
      garland.className = 'garland';
      garland.setAttribute('aria-hidden', 'true');
      garland.innerHTML = new Array(65).join('<span></span>');
      header.appendChild(garland);
    }

    // falling snow
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var canvas = document.createElement('canvas');
    var ctx = canvas.getContext && canvas.getContext('2d');
    if (!ctx || !window.requestAnimationFrame) return;
    canvas.className = 'snow';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);

    // Snowflake sprites: three six-armed designs, drawn once and reused every frame.
    // A white halo under a blue line keeps them visible on both light and dark sections.
    var SPRITE = 64; // px, sprite canvas size (drawn scaled down)
    var designs = [
      [[0.5, 0.32], [0.78, 0.18]], // [position along the arm, branch length] (fractions of radius)
      [[0.35, 0.22], [0.62, 0.28], [0.85, 0.12]],
      [[0.6, 0.38]],
    ];
    var sprites = designs.map(function (branches) {
      var c = document.createElement('canvas');
      c.width = c.height = SPRITE;
      var g = c.getContext('2d');
      var R = SPRITE / 2 - 5;
      g.translate(SPRITE / 2, SPRITE / 2);
      g.lineCap = 'round';
      function arms() {
        g.beginPath();
        for (var a = 0; a < 6; a++) {
          var ang = (a * Math.PI) / 3, cos = Math.cos(ang), sin = Math.sin(ang);
          g.moveTo(0, 0); g.lineTo(cos * R, sin * R);
          branches.forEach(function (b) {
            var px = cos * R * b[0], py = sin * R * b[0], len = R * b[1];
            [-1, 1].forEach(function (side) {
              var ba = ang + side * (Math.PI / 4);
              g.moveTo(px, py); g.lineTo(px + Math.cos(ba) * len, py + Math.sin(ba) * len);
            });
          });
        }
        g.stroke();
      }
      g.strokeStyle = 'rgba(255, 255, 255, 0.9)'; g.lineWidth = 8; arms();
      g.strokeStyle = '#7fa6d6'; g.lineWidth = 3.4; arms();
      return c;
    });

    var w = 0, h = 0, flakes = [];
    function flake(anywhere) {
      var s = 7 + Math.random() * 11; // on-screen size, px
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : -s,
        s: s,
        img: sprites[(Math.random() * sprites.length) | 0],
        vy: 0.35 + s * 0.05 + Math.random() * 0.35,
        sway: 0.4 + Math.random() * 0.8,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.02,
        a: 0.6 + Math.random() * 0.35,
      };
    }
    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var target = Math.min(90, Math.round((w * h) / 16000));
      while (flakes.length < target) flakes.push(flake(true));
      flakes.length = target;
    }
    resize();
    window.addEventListener('resize', resize);

    var last = 0;
    function frame(t) {
      var k = last ? Math.min(t - last, 50) / 16.7 : 1;
      last = t;
      var dpr = canvas.width / w;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.phase += 0.012 * k;
        f.y += f.vy * k;
        f.x += Math.sin(f.phase) * f.sway * 0.5 * k;
        f.rot += f.spin * k;
        if (f.y > h + f.s) { flakes[i] = flake(false); continue; }
        if (f.x < -f.s) f.x = w + f.s; else if (f.x > w + f.s) f.x = -f.s;
        ctx.globalAlpha = f.a;
        ctx.setTransform(dpr, 0, 0, dpr, f.x * dpr, f.y * dpr);
        ctx.rotate(f.rot);
        ctx.drawImage(f.img, -f.s / 2, -f.s / 2, f.s, f.s);
      }
      window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
  })();

  // ---------- request form ----------
  var form = document.querySelector('[data-request-form]');
  if (!form) return;

  // Pre-select a product from ?product=yarn
  var m = /[?&]product=([a-z]+)/.exec(location.search);
  if (m && form.product) {
    form.product.value = m[1];
    if (location.hash === '#request') setTimeout(function () { form.name.focus({ preventScroll: true }); }, 400);
  }

  var errorBox = form.querySelector('.form-error');
  var labelOf = function (name) {
    var el = form.elements[name];
    var span = el && el.closest('label') && el.closest('label').querySelector('span');
    return span ? span.textContent.replace(/\s*\*$/, '') : name;
  };

  form.addEventListener('input', function (e) { e.target.classList.remove('is-invalid'); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var via = (e.submitter && e.submitter.value) || 'email';

    var missing = ['name', 'phone'].filter(function (n) { return !form.elements[n].value.trim(); });
    missing.forEach(function (n) { form.elements[n].classList.add('is-invalid'); });
    if (missing.length) {
      errorBox.textContent = form.getAttribute('data-required');
      errorBox.hidden = false;
      form.elements[missing[0]].focus();
      return;
    }
    errorBox.hidden = true;

    var lines = [];
    ['name', 'company', 'phone', 'email', 'product', 'volume', 'message'].forEach(function (n) {
      var el = form.elements[n];
      if (!el) return;
      var v = el.tagName === 'SELECT' ? el.options[el.selectedIndex].text : el.value.trim();
      if (v) lines.push(labelOf(n) + ': ' + v);
    });
    var subject = form.getAttribute('data-subject') + ' — ' + form.elements.name.value.trim();
    var text = lines.join('\n');

    if (via === 'whatsapp' && form.getAttribute('data-whatsapp')) {
      window.open('https://wa.me/' + form.getAttribute('data-whatsapp') + '?text=' + encodeURIComponent(subject + '\n\n' + text), '_blank', 'noopener');
      trackGoal('whatsapp_lead');
      return;
    }

    var endpoint = form.getAttribute('data-endpoint');
    if (!endpoint || !window.fetch) {
      location.href = 'mailto:' + form.getAttribute('data-email') +
        '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
      return;
    }

    // Send the request straight to our inbox through the form service
    var payload = { _subject: subject, _template: 'table', _captcha: 'false' };
    if (form.elements._honey && form.elements._honey.value) payload._honey = form.elements._honey.value;
    ['name', 'company', 'phone', 'email', 'product', 'volume', 'message'].forEach(function (n) {
      var el = form.elements[n];
      if (!el) return;
      var v = el.tagName === 'SELECT' ? el.options[el.selectedIndex].text : el.value.trim();
      if (v) payload[labelOf(n)] = v;
    });
    if (form.elements.email && form.elements.email.value.trim()) payload._replyto = form.elements.email.value.trim();
    payload['Language / Язык'] = document.documentElement.lang;

    var okBox = form.querySelector('.form-success');
    var btn = e.submitter && e.submitter.value === 'email' ? e.submitter : form.querySelector('button[value="email"]');
    var btnLabel = btn && btn.querySelector('span');
    var oldLabel = btnLabel ? btnLabel.textContent : '';
    if (btn) btn.disabled = true;
    if (btnLabel) btnLabel.textContent = form.getAttribute('data-sending');
    okBox.hidden = true;

    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    })
      .then(function (r) {
        return r.text().then(function (raw) {
          var d = {}; try { d = JSON.parse(raw); } catch (e) { /* not JSON */ }
          return { ok: r.ok, status: r.status, data: d, raw: raw };
        });
      })
      .then(function (res) {
        if (!res.ok || String(res.data.success) !== 'true') {
          // details for troubleshooting (browser console, F12)
          if (window.console) console.error('[form] send failed', res.status, res.data.message || String(res.raw).slice(0, 300));
          throw new Error(res.data.message || 'send failed (' + res.status + ')');
        }
        form.reset();
        trackGoal('lead');
        okBox.textContent = form.getAttribute('data-success');
        okBox.hidden = false;
      })
      .catch(function (err) {
        if (window.console) console.error('[form]', err && err.message);
        var needsActivation = /activat/i.test(String(err && err.message));
        errorBox.textContent = form.getAttribute(needsActivation ? 'data-not-activated' : 'data-failed');
        errorBox.hidden = false;
      })
      .then(function () {
        if (btn) btn.disabled = false;
        if (btnLabel) btnLabel.textContent = oldLabel;
      });
  });
})();

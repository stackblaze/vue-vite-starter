// Confetti: a burst from both corners on load, and one wherever you click.
// No dependencies. Off for visitors who prefer reduced motion.
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var COLORS = ['#FF4500', '#FF8437', '#FFB347', '#FFD580', '#C0200A', '#161412'];
  var canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:10';
  document.body.appendChild(canvas);
  var ctx = canvas.getContext('2d');
  var ratio = Math.min(window.devicePixelRatio || 1, 2);
  var width = 0, height = 0, pieces = [], running = false;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function shoot(x, y, angle, spread, count, power) {
    for (var i = 0; i < count; i++) {
      var a = angle + (Math.random() - 0.5) * spread;
      var v = power * (0.55 + Math.random() * 0.45);
      pieces.push({
        x: x, y: y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        w: 6 + Math.random() * 5,
        h: 9 + Math.random() * 8,
        rot: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.3,
        flip: Math.random() * Math.PI,
        flipSpeed: 0.08 + Math.random() * 0.12,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        age: 0,
        ttl: 160 + Math.random() * 80,
      });
    }
    if (!running) { running = true; requestAnimationFrame(frame); }
  }

  function frame() {
    ctx.clearRect(0, 0, width, height);
    pieces = pieces.filter(function (p) {
      p.age++;
      p.vx *= 0.985;
      p.vy = p.vy * 0.985 + 0.32;
      p.x += p.vx + Math.sin(p.flip) * 0.6;
      p.y += p.vy;
      p.rot += p.spin;
      p.flip += p.flipSpeed;
      if (p.age > p.ttl || p.y > height + 40) return false;
      ctx.save();
      ctx.globalAlpha = Math.min(1, (p.ttl - p.age) / 30);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(1, Math.cos(p.flip));
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
      return true;
    });
    if (pieces.length) requestAnimationFrame(frame);
    else running = false;
  }

  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('pointerdown', function (e) {
    if (e.target.closest && e.target.closest('a, button, input, textarea, select')) return;
    shoot(e.clientX, e.clientY, -Math.PI / 2, Math.PI * 2, 70, 13);
  });

  setTimeout(function () {
    var power = Math.max(22, Math.min(34, height / 26));
    shoot(0, height, -Math.PI / 3, 0.7, 140, power);
    shoot(width, height, (-Math.PI * 2) / 3, 0.7, 140, power);
  }, 300);
})();

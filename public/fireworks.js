// Ember fireworks: a burst on load and one wherever you click.
// No dependencies. Off for visitors who prefer reduced motion.
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var COLORS = ['#FFE3A3', '#FFD580', '#FFB347', '#FF8437', '#FF5A1F', '#FF4500'];
  var canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0';
  document.body.prepend(canvas);
  var ctx = canvas.getContext('2d');
  var ratio = Math.min(window.devicePixelRatio || 1, 2);
  var width = 0, height = 0, rockets = [], sparks = [], running = false;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }

  function launch(x, y) {
    rockets.push({ x: x, y: height + 10, tx: x, ty: y, vy: -(height - y) / 42 - 4 });
    start();
  }

  function burst(x, y) {
    var count = 70 + Math.floor(Math.random() * 40);
    var color = pick(COLORS);
    for (var i = 0; i < count; i++) {
      var angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
      var speed = 1.5 + Math.random() * 4.5;
      sparks.push({
        x: x, y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: 0.011 + Math.random() * 0.012,
        color: Math.random() < 0.25 ? '#FFF4DC' : color,
        size: 1.2 + Math.random() * 1.6,
      });
    }
  }

  function frame() {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'lighter';

    rockets = rockets.filter(function (r) {
      var fromY = r.y;
      r.y += r.vy;
      r.vy *= 0.985;
      ctx.strokeStyle = '#FFD580';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(r.x, fromY);
      ctx.lineTo(r.x, r.y);
      ctx.stroke();
      if (r.y <= r.ty || r.vy > -1) { burst(r.x, r.y); return false; }
      return true;
    });

    sparks = sparks.filter(function (s) {
      s.vx *= 0.97;
      s.vy = s.vy * 0.97 + 0.06;
      s.x += s.vx;
      s.y += s.vy;
      s.life -= s.decay;
      if (s.life <= 0) return false;
      ctx.globalAlpha = s.life;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
      return true;
    });
    ctx.globalAlpha = 1;

    if (rockets.length || sparks.length) {
      requestAnimationFrame(frame);
    } else {
      running = false;
      ctx.clearRect(0, 0, width, height);
    }
  }

  function start() {
    if (running) return;
    running = true;
    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('pointerdown', function (e) {
    if (e.target.closest && e.target.closest('a, button, input, textarea, select')) return;
    launch(e.clientX, e.clientY);
  });

  // The opening show, on both sides of the headline.
  for (var i = 0; i < 6; i++) {
    (function (left, delay) {
      setTimeout(function () {
        var side = left ? 0.06 + Math.random() * 0.2 : 0.74 + Math.random() * 0.2;
        launch(width * side, height * (0.12 + Math.random() * 0.3));
      }, delay);
    })(i % 2 === 0, 250 + i * 420);
  }
})();

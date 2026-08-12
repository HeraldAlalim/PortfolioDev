// starfield.js
// Renders a drifting, twinkling star field with occasional shooting stars
// on a full-viewport canvas that sits behind the glassmorphism UI.

(function () {
  const canvas = document.getElementById("starfield");
  const ctx = canvas.getContext("2d");

  let width, height, stars, shootingStars;

  const STAR_COUNT_DENSITY = 0.00012; // stars per pixel of viewport
  const SHOOTING_STAR_CHANCE = 0.006; // per frame

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    seedStars();
  }

  function seedStars() {
    const count = Math.floor(width * height * STAR_COUNT_DENSITY);
    stars = new Array(count).fill(0).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.3 + 0.2,
      baseAlpha: Math.random() * 0.6 + 0.3,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      twinklePhase: Math.random() * Math.PI * 2,
      drift: Math.random() * 0.03 + 0.005,
      hue: Math.random() > 0.85 ? 265 : 210, // mostly cool white/blue, some violet
    }));
    shootingStars = [];
  }

  function spawnShootingStar() {
    const startX = Math.random() * width * 0.6;
    const startY = Math.random() * height * 0.3;
    shootingStars.push({
      x: startX,
      y: startY,
      len: Math.random() * 120 + 80,
      speed: Math.random() * 9 + 7,
      angle: (Math.PI / 180) * (35 + Math.random() * 15),
      life: 1,
    });
  }

  function draw(time) {
    ctx.clearRect(0, 0, width, height);

    // base stars
    for (const s of stars) {
      const twinkle = Math.sin(time * s.twinkleSpeed + s.twinklePhase) * 0.35;
      const alpha = Math.max(0, Math.min(1, s.baseAlpha + twinkle));
      s.y += s.drift * 0.15; // gentle downward drift, like slow parallax
      if (s.y > height) s.y = 0;

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${s.hue}, 90%, 88%, ${alpha})`;
      ctx.fill();
    }

    // shooting stars
    if (Math.random() < SHOOTING_STAR_CHANCE) spawnShootingStar();

    shootingStars.forEach((sh) => {
      const dx = Math.cos(sh.angle) * sh.speed;
      const dy = Math.sin(sh.angle) * sh.speed;
      const tailX = sh.x - Math.cos(sh.angle) * sh.len;
      const tailY = sh.y - Math.sin(sh.angle) * sh.len;

      const grad = ctx.createLinearGradient(sh.x, sh.y, tailX, tailY);
      grad.addColorStop(0, `rgba(230, 225, 255, ${sh.life})`);
      grad.addColorStop(1, "rgba(230, 225, 255, 0)");

      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(sh.x, sh.y);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();

      sh.x += dx;
      sh.y += dy;
      sh.life -= 0.012;
    });

    shootingStars = shootingStars.filter(
      (sh) => sh.life > 0 && sh.x < width + 100 && sh.y < height + 100
    );

    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  requestAnimationFrame(draw);
})();

// starfield.js
// Renders a lightweight black-and-white monochrome galaxy starfield inside the
// Work Experience section canvas (#galaxy-starfield) with zero scroll lag.

(function () {
  function initGalaxy() {
    const canvas = document.getElementById("galaxy-starfield");
    if (!canvas) {
      setTimeout(initGalaxy, 150);
      return;
    }

    const ctx = canvas.getContext("2d", { alpha: true });
    let width = 0;
    let height = 0;
    let stars = [];
    let shootingStars = [];
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let isVisible = true;
    let rafId = null;
    let lastFrame = 0;

    const STAR_DENSITY = 0.00007; // crisp, lightweight density
    const SHOOTING_CHANCE = 0.025;

    function drawStaticStars() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        ctx.fillStyle = `rgba(255, 255, 255, ${s.baseAlpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function resize() {
      const parent = canvas.parentElement;
      width = canvas.width = parent ? parent.clientWidth : window.innerWidth;
      height = canvas.height = parent ? parent.clientHeight : window.innerHeight;
      seedStars();
      if (reducedMotion) drawStaticStars();
    }

    function seedStars() {
      const count = Math.min(90, Math.floor(width * height * STAR_DENSITY));
      stars = new Array(count).fill(0).map(() => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.35 + 0.3,
        baseAlpha: Math.random() * 0.65 + 0.2,
        speed: Math.random() * 0.002 + 0.0008,
        phase: Math.random() * Math.PI * 2,
        drift: Math.random() * 0.08 + 0.02,
      }));
      shootingStars = [];
    }

    function spawnShootingStar() {
      shootingStars.push({
        x: Math.random() * width * 0.9,
        y: Math.random() * height * 0.55,
        len: Math.random() * 140 + 80,
        speed: Math.random() * 9 + 7,
        angle: (Math.PI / 180) * (25 + Math.random() * 25),
        life: 1,
      });
    }

    function draw(time) {
      if (!isVisible) {
        rafId = null;
        return;
      }

      if (time - lastFrame < 33) {
        rafId = requestAnimationFrame(draw);
        return;
      }
      lastFrame = time;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = Math.sin(time * s.speed + s.phase) * 0.32;
        const alpha = Math.max(0.08, Math.min(1, s.baseAlpha + twinkle));
        s.y += s.drift;
        if (s.y > height) s.y = 0;

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (Math.random() < SHOOTING_CHANCE && shootingStars.length < 5) {
        spawnShootingStar();
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const sh = shootingStars[i];
        const dx = Math.cos(sh.angle) * sh.speed;
        const dy = Math.sin(sh.angle) * sh.speed;
        const tailX = sh.x - Math.cos(sh.angle) * sh.len;
        const tailY = sh.y - Math.sin(sh.angle) * sh.len;

        const grad = ctx.createLinearGradient(sh.x, sh.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${sh.life})`);
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(sh.x, sh.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        sh.x += dx;
        sh.y += dy;
        sh.life -= 0.015;

        if (sh.life <= 0 || sh.x > width + 120 || sh.y > height + 120) {
          shootingStars.splice(i, 1);
        }
      }

      rafId = requestAnimationFrame(draw);
    }

    // Pause canvas animation when Work Experience section is off-screen (zero lag!)
    if (!reducedMotion && "IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0].isIntersecting;
          if (isVisible && !rafId) {
            rafId = requestAnimationFrame(draw);
          }
        },
        { rootMargin: "200px" }
      );
      if (canvas.parentElement) obs.observe(canvas.parentElement);
    }

    window.addEventListener("resize", resize, { passive: true });
    resize();
    if (!reducedMotion) {
      rafId = requestAnimationFrame(draw);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initGalaxy);
  } else {
    initGalaxy();
  }
})();

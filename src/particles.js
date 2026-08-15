(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", init);

  function init() {
    const canvas = document.getElementById("particles-canvas");
    if (!canvas) {
      console.warn("particles.js: #particles-canvas not found.");
      return;
    }
    const ctx = canvas.getContext("2d");

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    window.addEventListener("resize", resize);

    const mouse = { x: null, y: null, radius: 150 };

    window.addEventListener("mousemove", function (e) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener("mouseout", function () {
      mouse.x = null;
      mouse.y = null;
    });

    const PARTICLE_COUNT = 80;
    const LINE_MAX_DIST = 120;
    const AI_DOT_COUNT = Math.floor(Math.random() * 4) + 5;
    const COLORS = [
      "59,130,246",
      "139,92,246",
      "6,182,212",
    ];

    function random(min, max) {
      return Math.random() * (max - min) + min;
    }

    function pick(arr) {
      return arr[Math.floor(Math.random() * arr.length)];
    }

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = random(-0.3, 0.3);
        this.vy = random(-0.3, 0.3);
        this.radius = random(0.5, 2);
        this.opacity = random(0.1, 0.5);
        this.color = pick(COLORS);
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(" + this.color + "," + this.opacity + ")";
        ctx.fill();
      }

      update() {
        if (this.x > width + this.radius) this.x = -this.radius;
        else if (this.x < -this.radius) this.x = width + this.radius;

        if (this.y > height + this.radius) this.y = -this.radius;
        else if (this.y < -this.radius) this.y = height + this.radius;

        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            this.vx += (dx / dist) * force * 0.02;
            this.vy += (dy / dist) * force * 0.02;
          }
        }

        this.vx *= 0.999;
        this.vy *= 0.999;

        this.x += this.vx;
        this.y += this.vy;
      }
    }

    class AiDot {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = random(-0.15, 0.15);
        this.vy = random(-0.15, 0.15);
        this.radius = random(2, 4);
        this.opacity = random(0.35, 0.7);
        this.color = pick(COLORS);
        this.pulse = random(0, Math.PI * 2);
        this.pulseSpeed = random(0.005, 0.015);
      }

      draw() {
        this.pulse += this.pulseSpeed;
        const glow = 0.5 + 0.5 * Math.sin(this.pulse);
        const currentOpacity = this.opacity * (0.7 + 0.3 * glow);
        const currentRadius = this.radius + glow * 0.8;

        ctx.beginPath();
        ctx.arc(this.x, this.y, currentRadius + 3, 0, Math.PI * 2);
        ctx.fillStyle =
          "rgba(" + this.color + "," + currentOpacity * 0.15 + ")";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(this.x, this.y, currentRadius, 0, Math.PI * 2);
        ctx.fillStyle =
          "rgba(" + this.color + "," + currentOpacity + ")";
        ctx.fill();
      }

      update() {
        if (this.x > width + this.radius) this.x = -this.radius;
        else if (this.x < -this.radius) this.x = width + this.radius;

        if (this.y > height + this.radius) this.y = -this.radius;
        else if (this.y < -this.radius) this.y = height + this.radius;

        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            this.vx += (dx / dist) * force * 0.01;
            this.vy += (dy / dist) * force * 0.01;
          }
        }

        this.vx *= 0.9995;
        this.vy *= 0.9995;

        this.x += this.vx;
        this.y += this.vy;
      }
    }

    const particles = [];
    const aiDots = [];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push(new Particle());
    }
    for (let i = 0; i < AI_DOT_COUNT; i++) {
      aiDots.push(new AiDot());
    }

    function drawLines() {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < LINE_MAX_DIST) {
            const opacity = (1 - dist / LINE_MAX_DIST) * 0.05;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = "rgba(59,130,246," + opacity + ")";
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }

        for (let a = 0; a < aiDots.length; a++) {
          const dx = particles[i].x - aiDots[a].x;
          const dy = particles[i].y - aiDots[a].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < LINE_MAX_DIST) {
            const opacity = (1 - dist / LINE_MAX_DIST) * 0.03;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(aiDots[a].x, aiDots[a].y);
            ctx.strokeStyle =
              "rgba(139,92,246," + opacity + ")";
            ctx.lineWidth = 0.4;
            ctx.stroke();
          }
        }
      }
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
      }
      for (let i = 0; i < aiDots.length; i++) {
        aiDots[i].update();
      }

      drawLines();

      for (let i = 0; i < particles.length; i++) {
        particles[i].draw();
      }

      for (let i = 0; i < aiDots.length; i++) {
        aiDots[i].draw();
      }

      requestAnimationFrame(animate);
    }

    const originalResize = resize;
    window.removeEventListener("resize", resize);

    window.addEventListener("resize", function () {
      originalResize.call(window);

      particles.forEach(function (p) {
        if (p.x > width) p.x = Math.random() * width;
        if (p.y > height) p.y = Math.random() * height;
      });
      aiDots.forEach(function (d) {
        if (d.x > width) d.x = Math.random() * width;
        if (d.y > height) d.y = Math.random() * height;
      });
    });

    animate();
  }
})();

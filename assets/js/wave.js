// A single static projection of a rippled mesh, aligned to the portrait.
// Draw again only when the layout changes, never on a timer or on scroll.
(function () {
  "use strict";
  const canvas = document.querySelector(".wave");
  const portrait = document.querySelector(".portrait");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  function draw() {
    const {width, height, left} = canvas.getBoundingClientRect();
    const frame = portrait.getBoundingClientRect();
    const center = frame.left + frame.width / 2 - left;
    const scale = Math.min(devicePixelRatio || 1, 2);
    const compact = width <= 700;
    const unit = compact ? frame.width * 1.5 : height;
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.scale(scale, scale);
    ctx.globalCompositeOperation = "lighter";

    const start = compact ? width * .4 : Math.max(width * .28, center - 2.5 * unit);
    const fade = x => Math.max(0, Math.min(1, (x - start) / (center - start)));
    const project = (u, v) => unit * (
      .53 + .34 * v + .225 * Math.cos(4.65 * u + 1.35 * v - .35)
      + .065 * Math.sin(5 * u - 3.3 * v) + .07 * Math.max(0, -u - 1) ** 2
    );
    const shade = ctx.createLinearGradient(start, 0, width, 0);
    shade.addColorStop(0, "transparent");
    shade.addColorStop(.28, "#096dff3d");
    shade.addColorStop(.53, "#1de7ff");
    shade.addColorStop(.74, "#127fff");
    shade.addColorStop(1, "#12d9ff");
    ctx.strokeStyle = shade;
    ctx.lineWidth = .9;
    const step = compact ? 4 : 6;
    for (let row = 0; row <= 48; row++) {
      const v = row / 48;
      ctx.beginPath();
      for (let x = start; x <= width + step; x += step) {
        const u = (x - center) / unit;
        const y = project(u, v);
        ctx.lineTo(x, y);
        const light = fade(x) * (.4 + .6 * Math.cos(4 * v + u) ** 2);
        ctx.fillStyle = v < .43 ? "#45eaff" : "#288bff";
        ctx.globalAlpha = light * .84;
        const r = (.65 + light) * (compact ? .73 : 1);
        ctx.fillRect(x, y, r, r);
      }
      ctx.globalAlpha = row % 6 === 0 ? .5 : .15;
      ctx.stroke();
    }

    // Stable positions keep the traces and points in place during resizing.
    let seed = 39;
    function random() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }
    for (let i = 0; i < 460; i++) {
      const x = start + random() * (width - start);
      const y = random() * (compact ? unit : height);
      const size = random() * 1.55 + .5;
      ctx.globalAlpha = fade(x) * (.15 + random() * .75);
      ctx.fillStyle = i % 2 ? "#50ccff" : "#4294ff";
      if (i % 24 === 0) {
        ctx.fillRect(x - 3, y, 7, 1);
        ctx.fillRect(x, y - 3, 1, 7);
      } else ctx.fillRect(x, y, size, size);
    }
  }

  draw();
  if (window.ResizeObserver) {
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    observer.observe(portrait);
  } else window.addEventListener("resize", draw);
}());

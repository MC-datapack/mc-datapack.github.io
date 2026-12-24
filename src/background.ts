const FLUID_GLOW_RADIUS = 150;
const FLUID_FADE_MS = 1000;
const FLUID_FLIP_THRESHOLD = 0.05;

const splats = [];
const recordSplat = (x: number, y: number) => {
  splats.push({ x, y, t: performance.now() });
  if (splats.length > 300) splats.splice(0, splats.length - 300);
};
window.addEventListener("mousemove", (e) => recordSplat(e.clientX, e.clientY));

const coverageAt = (x: number, y: number, now: number) => {
  let peak = 0;
  for (const s of splats) {
    const dx = x - s.x;
    const dy = y - s.y;
    const c =
      Math.exp(-(dx * dx + dy * dy) / (2 * FLUID_GLOW_RADIUS ** 2)) *
      Math.exp(-(now - s.t) / FLUID_FADE_MS);
    if (c > peak) peak = c;
  }
  return peak;
};

setInterval(() => {
  const now = performance.now();
  for (let i = splats.length - 1; i >= 0; i--) {
    if (now - splats[i].t > FLUID_FADE_MS * 3) splats.splice(i, 1);
  }
  const targets = document.querySelectorAll(
    "main header > *, main .label, main .p-name, main .p-desc, main .rants li",
  );
  targets.forEach((el) => {
    const r = el.getBoundingClientRect();
    const nx = r.width > 300 ? 3 : 1;
    const ny = r.height > 140 ? 2 : 1;
    let covered = false;
    for (let ix = 0; ix < nx && !covered; ix++) {
      for (let iy = 0; iy < ny && !covered; iy++) {
        if (coverageAt(r.left + (r.width * (ix + 0.5)) / nx, r.top + (r.height * (iy + 0.5)) / ny, now,) > FLUID_FLIP_THRESHOLD) {
          covered = true;
        }
      }
    }
    el.classList.toggle("on-light", covered);
  });
}, 120);
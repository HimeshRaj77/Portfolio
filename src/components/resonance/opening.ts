import type { Engine } from "./engine";

/* The first visit opens on the Blender film as text. Characters fill in as the page really loads,
   then a ripple turns them into the live threads behind. Frames come from /film/opening.txt:
   one line per frame, one character per cell, holding brightness, slope and warmth. */

const COLS = 144, ROWS = 45, FPS = 10;
const LEAST = 1900, MOST = 6000, RIPPLE = 1500;
const FLAT = " .:-=+*#%@", RISING = " .:/=/*#%@", FALLING = " .:\\=\\*#%@";
const COLD = ["#1e4236", "#2b5c4b", "#4c8f77", "#93e0be"], WARM = ["#6b4630", "#a56a47", "#d99a6c", "#ffe0c2"];

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
const noise = (i: number) => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

export function playOpening(root: HTMLElement, engine: Engine, done: () => void) {
  const canvas = root.querySelector("canvas")!, count = root.querySelector<HTMLElement>("[data-count]")!, labels = root.querySelector<HTMLElement>("[data-labels]")!;
  const g = canvas.getContext("2d"), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const born = performance.now(), seeds = Float32Array.from({ length: COLS * ROWS }, (_, i) => noise(i));
  let frames: string[] = [], loaded = 0, shown = 0, leaving = 0, raf = 0, over = false;
  let W = 0, H = 0, cw = 0, ch = 0, left = 0, topEdge = 0, scale = 1;
  let sprites: HTMLCanvasElement | null = null;
  document.documentElement.style.overflow = "hidden";

  // Same framing as the live camera: the film spans the longer side and sits higher on phones.
  function fit() {
    scale = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    canvas.width = Math.round(W * scale); canvas.height = Math.round(H * scale);
    const span = Math.max(W, H);
    cw = span / COLS; ch = (span * 0.625) / ROWS;
    left = (W - span) / 2; topEdge = (H - span * 0.625) / 2 - (H > W ? H * 0.14 : 0);
    // Every glyph in every colour, drawn once.
    const w = Math.ceil(cw * scale) + 2, h = Math.ceil(ch * scale) + 2, inks = [...COLD, ...WARM];
    sprites = document.createElement("canvas");
    sprites.width = w * 30; sprites.height = h * inks.length;
    const s = sprites.getContext("2d")!;
    s.font = `${ch * scale * 0.86}px ui-monospace, Menlo, Consolas, monospace`; s.textAlign = "center"; s.textBaseline = "middle";
    inks.forEach((ink, y) => {
      s.fillStyle = ink;
      [FLAT, RISING, FALLING].forEach((set, o) => { for (let lv = 1; lv < 10; lv++) s.fillText(set[lv], (o * 10 + lv + 0.5) * w, (y + 0.5) * h); });
    });
  }

  function draw(now: number) {
    raf = requestAnimationFrame(draw);
    if (!g || !sprites) return;
    // The number follows real progress, never faster than the least time on screen.
    const target = Math.min(loaded, clamp((now - born) / (LEAST - 200)));
    shown += (target - shown) * 0.14;
    if (target - shown < 0.004) shown = target;
    count.textContent = `${Math.round(shown * 100)}%`;

    const out = leaving ? clamp((now - leaving) / RIPPLE) : 0, reach = Math.hypot(W, H) * 0.62;
    const cx = W / 2, cy = H * 0.42, radius = out * out * (3 - 2 * out) * (reach + 260) - 60;
    g.setTransform(scale, 0, 0, scale, 0, 0);
    g.globalCompositeOperation = "source-over";
    g.fillStyle = "#0b1713"; g.fillRect(0, 0, W, H);
    if (leaving && radius > 0) {
      const hole = g.createRadialGradient(cx, cy, Math.max(0, radius - 160), cx, cy, radius);
      hole.addColorStop(0, "#000"); hole.addColorStop(1, "transparent");
      g.globalCompositeOperation = "destination-out"; g.fillStyle = hole; g.fillRect(0, 0, W, H);
      g.globalCompositeOperation = "source-over";
    }
    root.dataset.drawn = "";
    if (!frames.length) { if (out === 1) finish(); return; }
    const step = still ? 0 : Math.floor(((now - born) / 1000) * FPS), lap = frames.length * 2 - 2, turn = step % lap;
    const frame = frames[turn < frames.length ? turn : lap - turn];
    const w = sprites.width / 30, h = sprites.height / 8;
    for (let row = 0; row < ROWS; row++) {
      const y = topEdge + row * ch;
      if (y < -ch || y > H) continue;
      for (let col = 0; col < COLS; col++) {
        const x = left + col * cw;
        if (x < -cw || x > W) continue;
        const i = row * COLS + col;
        let code = frame.charCodeAt(i);
        if (code === 32) continue;
        code = (code === 126 ? 92 : code) - 35;
        let level = Math.floor(code / 6);
        const slope = Math.floor((code % 6) / 2), warm = code % 2, seed = seeds[i];
        // Brightest strands arrive first, the quiet ones last.
        const born = shown * 1.25 - (1 - level / 9) * 0.55 - seed * 0.45;
        if (born <= 0) continue;
        let ink = level > 7 ? 3 : level > 4 ? 2 : level > 2 ? 1 : 0, dx = 0, dy = 0, alpha = clamp(born * 9);
        if (leaving) {
          const ox = x + cw / 2 - cx, oy = y + ch / 2 - cy, far = Math.hypot(ox, oy) || 1, gap = far - radius + seed * 150;
          if (gap < 0) continue;
          const near = Math.exp(-gap / 70);
          dx = (ox / far) * near * 16; dy = (oy / far) * near * 16;
          if (near > 0.35) { ink = 3; level = Math.min(9, level + 3); }
          alpha *= clamp(gap / 40);
        }
        g.globalAlpha = alpha;
        g.drawImage(sprites, (slope * 10 + level) * w, (warm * 4 + ink) * h, w, h, x + dx - 1 / scale, y + dy - 1 / scale, w / scale, h / scale);
      }
    }
    g.globalAlpha = 1;
    if (out === 1) finish();
  }

  function finish() {
    if (over) return;
    over = true;
    cancelAnimationFrame(raf);
    removeEventListener("resize", fit);
    document.documentElement.style.overflow = "";
    done();
  }

  // What the reader is really waiting for, by weight.
  const pictures = [...document.querySelectorAll<HTMLImageElement>("[data-shot] img")];
  const picture = (img: HTMLImageElement) => { img.loading = "eager"; return img.decode().catch(() => {}); };
  const jobs: [number, Promise<unknown>][] = [
    [0.15, fetch("/film/opening.txt").then((r) => (r.ok ? r.text() : "")).then((text) => { frames = text ? text.split("\n") : []; }).catch(() => {})],
    [0.15, document.fonts.ready],
    [0.4, engine.steady()],
    ...pictures.slice(0, 3).map((img): [number, Promise<unknown>] => [0.1, picture(img)]),
  ];

  fit();
  addEventListener("resize", fit);
  raf = requestAnimationFrame(draw);
  const all = Promise.all(jobs.map(([weight, job]) => job.then(() => { loaded = Math.min(1, loaded + weight); })));
  Promise.race([all, wait(MOST)]).then(() => { loaded = 1; return wait(Math.max(0, LEAST - (performance.now() - born)) + 260); }).then(() => {
    if (over) return;
    pictures.slice(3).forEach(picture);
    labels.style.opacity = "0";
    if (still || !g) { engine.begin(); finish(); return; }
    leaving = performance.now();
    engine.begin(innerWidth / 2, innerHeight * 0.42);
  });

  return () => {
    if (over) return;
    over = true;
    cancelAnimationFrame(raf);
    removeEventListener("resize", fit);
    document.documentElement.style.overflow = "";
  };
}

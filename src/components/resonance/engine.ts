import { createMembrane, type DrawState, type Figure, type Membrane } from "./membrane";

/* Reads the page, never owns it: every element works without this script.
   Hooks are data attributes:
   data-fig="erp"    a stretch of page with its own thread figure
   data-hold         the figure is already formed here (case-study header and footer band)
   data-letter       one letter of a title
   data-side, data-context   text that arrives with the title
   data-shot, data-one, data-two   product screen, its first image, its second image
   data-lift         an image that tilts upright as it scrolls in
   data-pale         a light section that covers the threads
   data-pluck        a link that rings the lit thread */

type Part = {
  el: HTMLElement;
  fig: Figure;
  hold: boolean;
  letters: HTMLElement[];
  side: HTMLElement | null;
  context: HTMLElement | null;
  shot: HTMLElement | null;
  one: HTMLElement | null;
  two: HTMLElement | null;
  landed: boolean;
  top: number;
  h: number;
};

type Box = { el: HTMLElement; top: number; h: number };

type Pose = { fig: Figure; t: number };

export type Engine = {
  rescan(): void;
  stop(): void;
  /** Resolves once the threads have drawn smoothly for a moment. */
  steady(): Promise<void>;
  /** Brings the first title in, with a ripple from the given point. */
  begin(x?: number, y?: number): void;
};

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => {
  const u = clamp((x - a) / (b - a));
  return u * u * (3 - 2 * u);
};
const ease = (dt: number, rate: number) => 1 - Math.exp(-dt * rate);

// How far each figure's own time runs while its chapter scrolls past.
const RANGE: Record<Figure, [number, number]> = {
  hero: [0.3, 0.62], erp: [0.02, 0.8], loan: [0.05, 0.4], speech: [0.1, 1], sentinel: [0.35, 1], atithi: [0, 0.35], rest: [0, 0.5],
};

// Where the Blender film holds each figure: [first frame, frames], with 26-frame transitions between them.
const FPS = 24, CUT = 26;
const FILM = {} as Record<Figure, [number, number]>;
{
  let at = 0;
  for (const [fig, frames] of [["hero", 72], ["erp", 67], ["loan", 57], ["speech", 72], ["sentinel", 57], ["atithi", 57], ["rest", 62]] as [Figure, number][]) {
    FILM[fig] = [at, frames];
    at += frames + CUT;
  }
}

export function startEngine(stage: HTMLElement, canvas: HTMLCanvasElement, film: HTMLVideoElement, waiting = false): Engine {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const forceFilm = new URLSearchParams(location.search).has("film");
  const nav = document.querySelector<HTMLElement>("[data-nav]");
  const off = new AbortController();
  const { signal } = off;

  let mem: Membrane | null = null;
  try {
    if (!forceFilm) mem = createMembrane(canvas);
  } catch (error) {
    console.error("Live threads unavailable, using the film instead.", error);
  }
  stage.dataset.mode = mem ? "live" : "film";
  if (!mem) {
    film.src = film.dataset.src ?? "";
    film.preload = "auto";
    film.load();
  }

  let parts: Part[] = [], pales: Box[] = [], lifts: Box[] = [];
  let vh = innerHeight, ys = scrollY, prevY = scrollY, last = performance.now();
  let kick = 0, time = 0, idle = 0, mx = 0, my = 0, tx = 0, ty = 0, seek = -1, dirty = true, snap = true, raf = 0;
  // A page change blends the figure you left into the one you arrive at, and brings the title in.
  let shown: Pose | null = null, from: Pose | null = null, shift = 1, intro = waiting ? 0 : 1, quiet = -1, drawn = 0;
  let settle = () => {};
  const steady = new Promise<void>((resolve) => { settle = resolve; });

  const all = (selector: string, root: ParentNode = document) => [...root.querySelectorAll<HTMLElement>(selector)];

  function scan() {
    parts = all("[data-fig]").map((el) => ({
      el, fig: el.dataset.fig as Figure, hold: el.hasAttribute("data-hold"), letters: all("[data-letter]", el),
      side: el.querySelector<HTMLElement>("[data-side]"), context: el.querySelector<HTMLElement>("[data-context]"),
      shot: el.querySelector<HTMLElement>("[data-shot]"), one: el.querySelector<HTMLElement>("[data-one]"), two: el.querySelector<HTMLElement>("[data-two]"),
      landed: false, top: 0, h: 0,
    }));
    pales = all("[data-pale]").map((el) => ({ el, top: 0, h: 0 }));
    lifts = all("[data-lift]").map((el) => ({ el, top: 0, h: 0 }));
  }
  function measure() {
    vh = innerHeight;
    for (const box of [...parts, ...pales]) {
      const r = box.el.getBoundingClientRect();
      box.top = r.top + scrollY;
      box.h = r.height;
    }
    // Lifted images carry a transform, so measure the frame around them.
    for (const box of lifts) box.top = (box.el.parentElement ?? box.el).getBoundingClientRect().top + scrollY;
    dirty = true;
  }

  function strikeAt(el: HTMLElement) {
    const r = el.getBoundingClientRect();
    mem?.strike(r.left + r.width / 2, r.bottom - r.height * 0.2, 0.2);
  }

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const raw = (now - last) / 1000, dt = Math.min(raw, 0.1), y = scrollY;
    last = now;
    if (snap) { ys = y; snap = false; }
    const before = ys;
    ys = still ? y : ys + (y - ys) * ease(dt, 10);
    if (Math.abs(y - ys) < 0.1) ys = y;

    if (nav) {
      const onPale = pales.some((p) => ys + 32 > p.top && ys + 32 < p.top + p.h);
      nav.toggleAttribute("data-on-pale", onPale);
      nav.toggleAttribute("data-solid", y > vh * 0.6);
      if (Math.abs(y - prevY) > 6) { nav.toggleAttribute("data-away", y > prevY && y > vh * 0.3); prevY = y; }
    }
    if (!parts.length || (still && ys === before && !dirty)) return;

    // Scroll speed rings the threads: quick to rise, about 1.4 s to die away.
    const speed = clamp(Math.abs(ys - before) / Math.max(dt, 0.001) / vh / 2.6, 0, 1.2);
    kick = still ? 0 : speed > kick ? kick + (speed - kick) * ease(dt, 12) : kick * Math.exp(-dt * 2.6);
    if (!still) {
      time += dt; idle += dt * (0.22 + kick * 1.1);
      mx += (tx - mx) * ease(dt, 5); my += (ty - my) * ease(dt, 5);
      shift = Math.min(1, shift + dt / 1.3); if (!waiting) intro = Math.min(1, intro + dt / 1.1);
    }

    let i = 0;
    while (i < parts.length - 1 && parts[i + 1].top - ys < vh) i++;
    const cur = parts[i], prev = i ? parts[i - 1] : null, topOf = (p: Part) => p.top - ys;
    // Behind a light section nobody sees the change, so the next figure is simply there.
    const hidden = prev && pales.some((p) => p.top >= prev.top && p.top < cur.top);
    const mix = prev && !hidden ? ss(1, 0.08, topOf(cur) / vh) : 1;
    const enter = (p: Part) => (p === parts[0] ? 0.35 + 0.65 * intro : clamp((vh - topOf(p)) / Math.min(vh, p.h)));
    const prog = (p: Part) => {
      const [a, b] = RANGE[p.fig], first = p === parts[0];
      if (p.hold) return a + (b - a) * (0.55 + 0.45 * (first ? clamp(-topOf(p) / (p.h * 0.8)) : enter(p)));
      const start = first ? 0 : vh * 0.75;
      return a + (b - a) * clamp((start - topOf(p)) / (p.h - vh * 0.35 + start - (first ? vh * 0.3 : 0)));
    };
    const settled = (p: Part) => RANGE[p.fig][0] + (RANGE[p.fig][1] - RANGE[p.fig][0]) * 0.8;
    const covered = pales.some((p) => ys > p.top && ys + vh < p.top + p.h);
    const nextPale = pales.find((p) => p.top > cur.top);
    const flat = nextPale ? 1 - 0.85 * ss(nextPale.top - vh, nextPale.top - vh * 0.2, ys) : 1;

    // Case-study headers stack more text, so the threads stay dark a little higher up.
    const calm = cur.hold && cur === parts[0] && cur.fig !== "loan" ? 0.17 : 0;
    quiet = quiet < 0 || still ? calm : quiet + (calm - quiet) * ease(dt, 4);

    if (mem && !covered && document.visibilityState === "visible") {
      let state: DrawState, restless = kick, open = 0;
      if (still) {
        const p = prev && mix <= 0.5 ? prev : cur;
        state = { a: p.fig, ta: settled(p) };
      } else if (prev && mix < 1) {
        state = { a: prev.fig, b: cur.fig, mix, ta: prog(prev), tb: prog(cur) };
        restless += Math.sin(Math.PI * mix) * 0.3;
        open = 0.85 * ss(0.08, 0.4, mix) * (1 - ss(0.55, 0.95, mix));
      } else if (from && shift < 1) {
        state = { a: from.fig, b: cur.fig, mix: ss(0, 1, shift), ta: from.t, tb: prog(cur) };
        restless += Math.sin(Math.PI * shift) * 0.35;
      } else {
        state = { a: cur.fig, ta: prog(cur) };
      }
      mem.draw({ ...state, kick: restless, idle, time, dt: raw, amp: (1 + kick * 0.35) * flat, open, quiet });
      shown = { fig: cur.fig, t: still ? settled(cur) : prog(cur) };
      stage.dataset.ready = "";
    } else if (!mem && film.readyState >= 1 && !covered) {
      const hold = (p: Part) => {
        const [a, b] = RANGE[p.fig];
        return FILM[p.fig][0] + (((still ? settled(p) : prog(p)) - a) / (b - a)) * (FILM[p.fig][1] - 1);
      };
      const t = ((mix >= 1 || still ? hold(cur) : FILM[cur.fig][0] - CUT * (1 - mix)) + 0.5) / FPS;
      if (Math.abs(t - seek) > 0.02 && !film.seeking) film.currentTime = seek = t;
      stage.dataset.ready = "";
    }
    if (stage.dataset.ready === "" && ++drawn === 40) settle();
    // Keep asking until the first film frame can be shown.
    dirty = !mem && film.readyState < 2 && !film.error;
    if (still) return;

    for (const p of parts) {
      const top = topOf(p);
      if (top > vh * 1.1 || top + p.h < -10) { if (top > vh) p.landed = false; continue; }
      const e = enter(p), q = clamp(-top / Math.max(p.h - vh, 1)), leaves = !p.hold && p.fig !== "rest";
      const gone = leaves ? clamp((vh - (top + p.h)) / vh) : 0, n = p.letters.length;
      if (p.context) p.context.style.opacity = (ss(0.7, 1, e + q * 0.3) * (1 - ss(0.02, 0.2, gone))).toFixed(3);
      for (let k = 0; k < n; k++) {
        const r = ss(0.42 + 0.3 * k / n, 0.72 + 0.3 * k / n, e + q * 0.4), out = 1 - ss(0.06 + 0.16 * k / n, 0.26 + 0.16 * k / n, gone);
        const phase = k * 0.85 - time * 13, style = p.letters[k].style;
        style.transform = `translate3d(0,${((1 - r) * 60 + Math.sin(phase) * kick * 7).toFixed(2)}px,0) rotate(${(Math.cos(phase) * kick * 1.6).toFixed(2)}deg)`;
        style.opacity = (r * out).toFixed(3);
      }
      if (p.side) {
        const r = ss(0.7, 1, e + q * 0.3);
        p.side.style.opacity = (r * (1 - ss(0.04, 0.26, gone))).toFixed(3);
        p.side.style.transform = `translate3d(0,${((1 - r) * 40).toFixed(1)}px,0)`;
      }
      if (p.shot) {
        // The screen lies on the threads, stands up, and sends out one ripple when it lands.
        const up = ss(0.38, 1.12, e + q * 0.9);
        p.shot.style.transform = `translate3d(0,${((1 - up) * 34 - q * 2.4).toFixed(2)}vh,0) rotateX(${((1 - up) * 68 - my * 2.2 * up).toFixed(2)}deg) rotateY(${(mx * 3 * up).toFixed(2)}deg) scale(${(0.84 + 0.16 * up).toFixed(4)})`;
        p.shot.style.opacity = (ss(0.02, 0.34, up) * (1 - ss(0.45, 0.85, gone))).toFixed(3);
        if (up > 0.9 && !p.landed) { p.landed = true; strikeAt(p.shot); } else if (up < 0.3) p.landed = false;
        if (p.two) {
          const two = ss(0.46, 0.74, q);
          p.two.style.clipPath = `inset(${((1 - two) * 100).toFixed(2)}% 0 0 0)`;
          if (p.one) p.one.style.transform = `translate3d(0,${(-two * 14).toFixed(2)}%,0)`;
        }
      }
    }
    for (const box of lifts) {
      const top = box.top - ys;
      if (top > vh * 1.2 || top < -vh * 1.5) continue;
      const u = ss(1.02, 0.42, top / vh);
      box.el.style.transform = u === 1 ? "none" : `perspective(1600px) translate3d(0,${((1 - u) * 48).toFixed(1)}px,0) rotateX(${((1 - u) * 26).toFixed(2)}deg)`;
    }
  }

  if (!still) {
    addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      tx = (e.clientX / innerWidth) * 2 - 1; ty = (e.clientY / vh) * 2 - 1;
      mem?.point(e.clientX, e.clientY);
    }, { passive: true, signal });
    document.documentElement.addEventListener("pointerleave", () => { mem?.leave(); tx = ty = 0; }, { signal });
    addEventListener("pointerdown", (e) => mem?.strike(e.clientX, e.clientY, 0.3), { passive: true, signal });
    const pluck = (e: Event) => { if (e.target instanceof Element && e.target.closest("[data-pluck]")) mem?.pluck(0.55); };
    addEventListener("pointerover", pluck, { passive: true, signal });
    addEventListener("focusin", pluck, { signal });
    // A chapter's link fades with scroll, so keyboard focus brings the page to where that chapter is settled.
    addEventListener("focusin", (e) => {
      const link = e.target;
      if (!(link instanceof HTMLElement) || !link.matches(":focus-visible")) return;
      const p = parts.find((part) => !part.hold && part.el.contains(link));
      if (!p) return;
      requestAnimationFrame(() => {
        const end = p.top + p.h - vh;
        if (scrollY >= p.top && scrollY <= end) return;
        scrollTo({ top: p.shot ? p.top + (end - p.top) * 0.25 : p.top, behavior: "instant" });
      });
    }, { signal });
  }
  addEventListener("resize", measure, { signal });
  const sizes = new ResizeObserver(() => {
    if (parts.some((p) => !p.el.isConnected)) scan();
    measure();
  });
  sizes.observe(document.body);
  document.fonts?.ready.then(() => { if (!signal.aborted) measure(); });

  scan();
  measure();
  raf = requestAnimationFrame(frame);

  return {
    steady: () => (still ? Promise.resolve() : steady),
    begin(x, y) {
      waiting = false;
      if (!still && x !== undefined && y !== undefined) mem?.strike(x, y, 0.42);
    },
    rescan() {
      waiting = false;
      from = shown;
      shift = from ? 0 : 1;
      intro = 0;
      snap = true;
      kick = 0;
      scan();
      measure();
      if (still) return;
      // Set the starting pose before the new page paints.
      for (const letter of parts[0]?.letters ?? []) letter.style.opacity = "0";
      if (parts[0]?.side) parts[0].side.style.opacity = "0";
      if (parts[0]?.context) parts[0].context.style.opacity = "0";
    },
    stop() {
      cancelAnimationFrame(raf);
      off.abort();
      sizes.disconnect();
      mem?.dispose();
    },
  };
}

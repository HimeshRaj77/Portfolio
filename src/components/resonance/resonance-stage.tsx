"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import styles from "@/components/site.module.css";
import { startEngine, type Engine } from "./engine";
import { playOpening } from "./opening";

export function ResonanceStage() {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const engine = useRef<Engine | null>(null);
  const cover = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  // Only a first arrival on the home page opens this way; the root layout marks later visits.
  const [opening, setOpening] = useState(pathname === "/");

  // Runs before the engine exists on first load, so only later page changes rescan.
  useLayoutEffect(() => {
    engine.current?.rescan();
  }, [pathname]);

  useEffect(() => {
    if (!stage.current || !canvas.current || !film.current) return;
    const play = cover.current && !document.documentElement.hasAttribute("data-opened");
    const running = startEngine(stage.current, canvas.current, film.current, Boolean(play));
    engine.current = running;
    const finish = () => {
      setOpening(false);
      try { sessionStorage.setItem("opened", "1"); } catch {}
    };
    const cancel = play && cover.current ? playOpening(cover.current, running, finish) : undefined;
    return () => {
      cancel?.();
      running.stop();
      engine.current = null;
    };
  }, []);

  return (
    <>
      <div ref={stage} className={styles.stage} aria-hidden="true">
        <canvas ref={canvas} />
        <video ref={film} data-src="/film/resonance.mp4" muted playsInline preload="none" tabIndex={-1} />
      </div>
      {opening && (
        <div ref={cover} className={styles.cover} data-cover="">
          <canvas aria-hidden="true" />
          <p className="sr-only" role="status">Loading</p>
          <p className={styles.coverLabels} data-labels="" aria-hidden="true"><span>Himesh Raj</span><span data-count="">0%</span></p>
        </div>
      )}
    </>
  );
}

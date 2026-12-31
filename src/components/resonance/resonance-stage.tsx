"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

import styles from "@/components/site.module.css";
import { startEngine, type Engine } from "./engine";

export function ResonanceStage() {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const engine = useRef<Engine | null>(null);
  const pathname = usePathname();

  // Runs before the engine exists on first load, so only later page changes rescan.
  useLayoutEffect(() => {
    engine.current?.rescan();
  }, [pathname]);

  useEffect(() => {
    if (!stage.current || !canvas.current || !film.current) return;
    const running = startEngine(stage.current, canvas.current, film.current);
    engine.current = running;
    return () => {
      running.stop();
      engine.current = null;
    };
  }, []);

  return (
    <div ref={stage} className={styles.stage} aria-hidden="true">
      <canvas ref={canvas} />
      <video ref={film} data-src="/film/resonance.mp4" muted playsInline preload="none" tabIndex={-1} />
    </div>
  );
}

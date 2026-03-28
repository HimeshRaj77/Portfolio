"use client";

import { memo, useEffect, useId, useRef, useState } from "react";

type MermaidDiagramTheme = "site" | "default";
type ColorTheme = "dark" | "light";

type MermaidProps = {
  chart: string;
  className?: string;
  lazy?: boolean;
  ariaLabel?: string;
  diagramTheme?: MermaidDiagramTheme;
};

let isMermaidInitialized = false;
let mermaidConfigKey: string | null = null;

function getMermaidConfig(diagramTheme: MermaidDiagramTheme, colorTheme: ColorTheme) {
  if (diagramTheme === "default") {
    return {
      startOnLoad: false,
      theme: "default" as const,
      securityLevel: "loose" as const,
    };
  }

  const isLight = colorTheme === "light";

  return {
    startOnLoad: false,
    theme: "base" as const,
    securityLevel: "loose" as const,
    fontFamily: "Space Grotesk, sans-serif",
    themeVariables: {
      primaryColor: isLight ? "#fff6e2" : "#11100b",
      primaryTextColor: isLight ? "#2f2308" : "#f5e7c2",
      primaryBorderColor: isLight ? "#d6bb75" : "#6f5a2b",
      lineColor: isLight ? "#b88a1a" : "#d4af37",
      secondaryColor: isLight ? "#fffdf7" : "#050505",
      tertiaryColor: isLight ? "#fff2d1" : "#1a160c",
      background: isLight ? "#fffdf7" : "#050505",
      mainBkg: isLight ? "#fff6e2" : "#11100b",
      textColor: isLight ? "#2f2308" : "#f5e7c2",
      edgeLabelBackground: isLight ? "#fff6e2" : "#11100b",
    },
  };
}

function MermaidComponent({
  chart,
  className,
  lazy = true,
  ariaLabel = "System diagram",
  diagramTheme = "site",
}: MermaidProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(!lazy);
  const [hasError, setHasError] = useState(false);
  const [colorTheme, setColorTheme] = useState<ColorTheme>("dark");
  const instanceId = useId();

  useEffect(() => {
    const root = document.documentElement;

    const readTheme = () => {
      const activeTheme = root.dataset.theme === "light" ? "light" : "dark";
      setColorTheme(activeTheme);
    };

    readTheme();

    const observer = new MutationObserver(readTheme);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!lazy || isVisible || !containerRef.current) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "120px" }
    );

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, [lazy, isVisible]);

  useEffect(() => {
    let isCancelled = false;

    async function renderDiagram() {
      if (!containerRef.current || (!isVisible && lazy)) {
        return;
      }

      try {
        const mermaidModule = await import("mermaid");
        const mermaid = mermaidModule.default;

        const configKey = `${diagramTheme}-${colorTheme}`;
        if (!isMermaidInitialized || mermaidConfigKey !== configKey) {
          mermaid.initialize(getMermaidConfig(diagramTheme, colorTheme));
          isMermaidInitialized = true;
          mermaidConfigKey = configKey;
        }

        containerRef.current.innerHTML = '<pre class="mermaid"></pre>';
        const mermaidNode = containerRef.current.querySelector(".mermaid") as HTMLElement | null;

        if (!mermaidNode) {
          return;
        }

        mermaidNode.textContent = chart;

        await mermaid.init(undefined, mermaidNode);

        if (!isCancelled) {
          setHasError(false);
        }
      } catch (error) {
        console.error("Mermaid rendering error:", error);
        if (!isCancelled) {
          setHasError(true);
          if (containerRef.current) {
            containerRef.current.innerHTML = "";
          }
        }
      }
    }

    void renderDiagram();

    return () => {
      isCancelled = true;
    };
  }, [chart, isVisible, lazy, instanceId, diagramTheme, colorTheme]);

  return (
    <div className={className}>
      <div
        ref={containerRef}
        role="img"
        aria-label={ariaLabel}
        className="w-full overflow-x-auto rounded border border-surface-border bg-background/30 p-3"
      />
      {hasError ? <p className="mt-2 text-xs text-muted">Diagram unavailable.</p> : null}
    </div>
  );
}

export const Mermaid = memo(MermaidComponent);

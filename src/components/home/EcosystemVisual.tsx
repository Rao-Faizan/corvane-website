"use client";

import { Suspense, useState, useSyncExternalStore } from "react";
import { Canvas } from "@react-three/fiber";

import { EcosystemScene } from "./ecosystem-3d/EcosystemScene";

const noopSubscribe = () => () => {};

/** True once hydrated on the client — false on the server, so WebGL never runs during SSR. */
function useMounted() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

/** Tracks `prefers-reduced-motion`, reactively, without ever calling setState from an effect body. */
function useReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

/** Static placeholder shown before the WebGL canvas mounts (and if WebGL fails). */
function ScenePlaceholder() {
  return (
    <div
      className="absolute inset-0 rounded-[28px]"
      style={{ background: "linear-gradient(160deg, #f1f6ff 0%, #f8fbff 55%, #ffffff 100%)" }}
    />
  );
}

/**
 * Hero visual: an interactive 3D "technology ecosystem" scene — Quadgentics
 * as the central platform, wired to six capability tiles. Built with
 * react-three-fiber; mounts client-side only, with a static fallback while
 * the canvas initialises or if WebGL is unavailable.
 */
export function EcosystemVisual() {
  const mounted = useMounted();
  const reducedMotion = useReducedMotion();
  const [failed, setFailed] = useState(false);

  const isSmall = mounted && typeof window !== "undefined" && window.innerWidth < 768;

  return (
    <div
      aria-hidden
      className="relative mx-auto aspect-video w-full max-w-[380px] sm:max-w-[560px] lg:max-w-[660px]"
    >
      <ScenePlaceholder />
      {mounted && !failed && (
        <Canvas
          dpr={isSmall ? [1, 1.25] : [1, 2]}
          shadows={!isSmall}
          camera={{ fov: 36, position: [0, 5.9, 9.7] }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          className="!absolute inset-0"
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);
          }}
          onError={() => setFailed(true)}
        >
          <Suspense fallback={null}>
            <EcosystemScene animate={!reducedMotion} quality={isSmall ? "low" : "high"} />
          </Suspense>
        </Canvas>
      )}
    </div>
  );
}

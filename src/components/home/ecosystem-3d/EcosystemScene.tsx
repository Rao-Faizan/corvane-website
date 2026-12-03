"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Html, Lightformer, RoundedBox } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import * as THREE from "three";
import { Cloud, Cpu, Database, Puzzle, Settings, ShieldCheck } from "lucide-react";

export const NAVY = "#102a6b";
export const NAVY_DEEP = "#071a4d";
export const WHITE = "#ffffff";
export const CYAN = "#22d8ff";
export const CYAN_BRIGHT = "#bdf4ff";
export const VIOLET = "#7c5cf5";

interface Capability {
  label: string;
  icon: React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;
  x: number;
}

/* ---------------------------------------------------------------------------
 * Layout: one straight row of tiles directly beneath a centred hub.
 * ------------------------------------------------------------------------ */
const TILE_SPACING = 1.62;
const TILE_Z = 2.62;
const TILE_H = 0.32;
const TILE_TOP = TILE_H / 2;

const CAPABILITIES: Capability[] = [
  { label: "AI & Intelligence", icon: Cpu },
  { label: "Cloud Infrastructure", icon: Cloud },
  { label: "Automation", icon: Settings },
  { label: "Data & Analytics", icon: Database },
  { label: "Cybersecurity", icon: ShieldCheck },
  { label: "System Integration", icon: Puzzle },
].map((c, i, arr) => ({ ...c, x: (i - (arr.length - 1) / 2) * TILE_SPACING }));

/** Hub stack, measured bottom-up so every layer sits exactly on the one below. */
const BASE = { w: 3.8, h: 0.3, d: 2.1 };
const PLATE = { w: 3.1, h: 0.6, d: 1.78 };
const COLLAR = { w: 1.45, h: 0.28, d: 1.05 };
const CUBE = 0.9;
const BASE_Y = BASE.h / 2;
const PLATE_Y = BASE.h + PLATE.h / 2;
const COLLAR_Y = BASE.h + PLATE.h + COLLAR.h / 2;
const CUBE_Y = BASE.h + PLATE.h + COLLAR.h + 0.38 + CUBE / 2;

/**
 * Html labels are sized in CSS pixels, so without this they balloon relative
 * to the scene on a small canvas. Scale them with the canvas width instead.
 */
function useUiScale() {
  const width = useThree((s) => s.size.width);
  return Math.max(0.6, Math.min(1.2, width / 520));
}

/** Glossy white acrylic — what every light surface in the scene is made of. */
function AcrylicMaterial({ color = WHITE }: { color?: string }) {
  return <meshPhysicalMaterial color={color} roughness={0.14} metalness={0.02} clearcoat={1} clearcoatRoughness={0.12} />;
}

/** A thin emissive slab read as a lit edge between layers — this is what bloom catches. */
function EdgeGlow({ y, w, d, intensity = 2.2 }: { y: number; w: number; d: number; intensity?: number }) {
  return (
    <mesh position={[0, y, 0]}>
      <boxGeometry args={[w, 0.035, d]} />
      <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={intensity} toneMapped={false} />
    </mesh>
  );
}

/** One capability tile: lit base edge, glossy white card, and an icon + label on its face. */
function CapabilityTile({ label, icon: Icon, x }: Capability) {
  const ui = useUiScale();
  return (
    <group position={[x, 0, TILE_Z]}>
      <EdgeGlow y={0.02} w={1.44} d={1.44} intensity={2} />
      <RoundedBox args={[1.36, TILE_H, 1.36]} radius={0.09} smoothness={5} position={[0, TILE_TOP, 0]} castShadow receiveShadow>
        <AcrylicMaterial />
      </RoundedBox>
      <Html position={[0, TILE_TOP + 0.05, 0.16]} center distanceFactor={7.8 * ui} style={{ pointerEvents: "none" }} occlude={false}>
        <div className="flex w-[54px] flex-col items-center gap-[3px] text-center select-none">
          <span
            className="flex size-6 items-center justify-center rounded-lg"
            style={{ background: "linear-gradient(145deg,#e8f1ff,#cfe0ff)", boxShadow: "0 1px 3px rgba(16,42,107,0.25)" }}
          >
            <Icon size={12} color={NAVY} strokeWidth={2.2} />
          </span>
          <span className="flex h-[18px] items-start justify-center text-[7.5px] leading-[1.15] font-bold" style={{ color: NAVY }}>
            {label}
          </span>
        </div>
      </Html>
    </group>
  );
}

/** A glowing tube from the hub to one tile, with a light particle animated along it. */
function Connector({ targetX, delay, animate }: { targetX: number; delay: number; animate: boolean }) {
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.12, BASE.d / 2 - 0.05),
        new THREE.Vector3(targetX * 0.45, 0.12, 1.45),
        new THREE.Vector3(targetX, 0.12, 1.8),
        new THREE.Vector3(targetX, 0.12, TILE_Z - 0.74),
      ]),
    [targetX],
  );

  const tubeGeometry = useMemo(() => new THREE.TubeGeometry(curve, 64, 0.034, 10, false), [curve]);
  const nodes = useMemo(() => [0, 0.5, 1].map((t) => curve.getPointAt(t)), [curve]);
  const particleRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = animate ? (state.clock.elapsedTime * 0.18 + delay) % 1 : delay;
    particleRef.current?.position.copy(curve.getPointAt(t));
  });

  return (
    <group>
      <mesh geometry={tubeGeometry}>
        <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={2.6} toneMapped={false} />
      </mesh>
      {/* bright junction nodes where the run leaves the hub and meets the tile */}
      {nodes.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.062, 14, 14]} />
          <meshStandardMaterial color={CYAN_BRIGHT} emissive={CYAN_BRIGHT} emissiveIntensity={3} toneMapped={false} />
        </mesh>
      ))}
      <mesh ref={particleRef}>
        <sphereGeometry args={[0.058, 14, 14]} />
        <meshStandardMaterial color={"#ffffff"} emissive={"#ffffff"} emissiveIntensity={4} toneMapped={false} />
      </mesh>
    </group>
  );
}

/** A glowing ring lying flat on the XZ plane. */
function GlowRing({ y, inner, outer, opacity = 0.9 }: { y: number; inner: number; outer: number; opacity?: number }) {
  return (
    <mesh position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[inner, outer, 64]} />
      <meshStandardMaterial
        color={CYAN}
        emissive={CYAN}
        emissiveIntensity={2.4}
        toneMapped={false}
        side={THREE.DoubleSide}
        transparent
        opacity={opacity}
      />
    </mesh>
  );
}

/** Screen panel flanking the hub: a dark glassy slab with a lit base and a dashboard graphic. */
function SidePanel({ side }: { side: "left" | "right" }) {
  const sign = side === "left" ? -1 : 1;
  const ui = useUiScale();
  return (
    <group position={[sign * 1.62, CUBE_Y - 0.02, -0.18]} rotation={[0, sign * -0.42, 0]}>
      <RoundedBox args={[1.2, 0.84, 0.045]} radius={0.03} smoothness={4}>
        <meshPhysicalMaterial color={NAVY_DEEP} roughness={0.18} metalness={0.55} clearcoat={1} clearcoatRoughness={0.1} />
      </RoundedBox>
      <mesh position={[0, -0.44, 0]}>
        <boxGeometry args={[1.2, 0.025, 0.05]} />
        <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={2.2} toneMapped={false} />
      </mesh>
      <Html position={[0, 0, 0.035]} center distanceFactor={2.6 * ui} style={{ pointerEvents: "none", zIndex: 10 }} occlude={false}>
        <div className="flex h-[140px] w-[205px] items-center justify-center overflow-hidden rounded-[5px] bg-[#071a4d] p-3">
          {side === "left" ? (
            <svg viewBox="0 0 120 70" className="h-full w-full">
              <path d="M4 55 Q18 20 34 42 T60 28 T86 45 T116 15" stroke={CYAN} strokeWidth="2.5" fill="none" strokeLinecap="round" />
              {[10, 28, 46, 64, 82, 100].map((cx) => (
                <circle key={cx} cx={cx} r="2.6" cy={38 + ((cx * 7) % 20)} fill={CYAN_BRIGHT} />
              ))}
            </svg>
          ) : (
            <div className="flex h-full w-full items-end justify-center gap-2.5">
              {[26, 42, 30, 54, 36, 46].map((h, i) => (
                <div
                  key={i}
                  className="w-3 rounded-t-sm"
                  style={{ height: h, background: i % 2 === 0 ? CYAN : VIOLET, boxShadow: `0 0 8px ${i % 2 === 0 ? CYAN : VIOLET}` }}
                />
              ))}
            </div>
          )}
        </div>
      </Html>
    </group>
  );
}

/** The central Quadgentics hub: lit layered base, nameplate, glass cube with the Q mark, two screens. */
function CentralHub() {
  const ui = useUiScale();
  return (
    <group>
      {/* deep blue foundation with a lit rim */}
      <RoundedBox args={[BASE.w, BASE.h, BASE.d]} radius={0.06} position={[0, BASE_Y, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial color={NAVY} roughness={0.22} metalness={0.65} clearcoat={1} clearcoatRoughness={0.15} />
      </RoundedBox>
      <EdgeGlow y={BASE.h - 0.015} w={BASE.w + 0.06} d={BASE.d + 0.06} intensity={1.8} />

      {/* glossy white nameplate slab, floating on a cyan seam */}
      <EdgeGlow y={BASE.h + 0.02} w={PLATE.w + 0.1} d={PLATE.d + 0.1} intensity={2.4} />
      <RoundedBox args={[PLATE.w, PLATE.h, PLATE.d]} radius={0.09} position={[0, PLATE_Y, 0]} castShadow receiveShadow>
        <AcrylicMaterial />
      </RoundedBox>
      <Html
        position={[0, PLATE_Y + 0.03, PLATE.d / 2 + 0.02]}
        center
        distanceFactor={7 * ui}
        style={{ pointerEvents: "none" }}
        occlude={false}
      >
        <div className="flex w-[130px] flex-col items-center gap-[3px] text-center select-none">
          <span className="text-[13px] leading-none font-extrabold tracking-tight" style={{ color: NAVY }}>
            QUADGENTICS
          </span>
          <span className="text-[6.5px] leading-none font-semibold tracking-[0.18em] uppercase" style={{ color: VIOLET }}>
            Technology Ecosystem
          </span>
        </div>
      </Html>

      {/* collar + the glowing well the cube sits in */}
      <RoundedBox args={[COLLAR.w, COLLAR.h, COLLAR.d]} radius={0.05} position={[0, COLLAR_Y, 0]} castShadow>
        <meshPhysicalMaterial color={NAVY_DEEP} roughness={0.2} metalness={0.7} clearcoat={1} />
      </RoundedBox>
      <GlowRing y={COLLAR_Y + COLLAR.h / 2 + 0.012} inner={0.5} outer={0.6} />
      <pointLight position={[0, COLLAR_Y + 0.3, 0]} intensity={1.6} color={CYAN} distance={2.2} />

      {/* glass cube with the Q mark */}
      <Float speed={1.4} rotationIntensity={0} floatIntensity={0.35} floatingRange={[-0.04, 0.06]}>
        <mesh position={[0, CUBE_Y, 0]} castShadow>
          <boxGeometry args={[CUBE, CUBE, CUBE]} />
          <meshPhysicalMaterial
            color={"#dcebff"}
            transmission={0.92}
            thickness={0.6}
            roughness={0.05}
            ior={1.4}
            metalness={0}
            clearcoat={1}
            transparent
            opacity={0.9}
          />
        </mesh>
        <Html
          position={[0, CUBE_Y, CUBE / 2 + 0.02]}
          center
          distanceFactor={5 * ui}
          style={{ pointerEvents: "none", zIndex: 10 }}
          occlude={false}
        >
          <div
            className="text-5xl leading-none font-black select-none"
            style={{ color: NAVY, fontFamily: "var(--font-manrope), sans-serif" }}
          >
            Q
          </div>
        </Html>
      </Float>

      <SidePanel side="left" />
      <SidePanel side="right" />
    </group>
  );
}

/** Near-frontal elevated camera, centred on X so the tile row reads as one straight line. */
const CAMERA_HOME = new THREE.Vector3(0, 5.9, 9.7);
const CAMERA_TARGET = new THREE.Vector3(0, 0.72, 1.3);

function CameraRig({ animate }: { animate: boolean }) {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3());
  useFrame(() => {
    target.current.copy(CAMERA_HOME);
    if (animate) {
      target.current.x += pointer.x * 0.45;
      target.current.y += pointer.y * 0.28;
    }
    camera.position.lerp(target.current, 0.04);
    camera.lookAt(CAMERA_TARGET);
  });
  return null;
}

export function EcosystemScene({ animate = true, quality = "high" }: { animate?: boolean; quality?: "high" | "low" }) {
  const high = quality === "high";
  return (
    <>
      <fog attach="fog" args={["#f4f8ff", 17, 32]} />
      {/*
       * Defensive warm-up: drei's very first <Html> in a scene can fail to mount
       * (its portal container races with creation) while every subsequent one
       * works fine. Burn that slot here so real content never hits it, no
       * matter how the scene below gets reordered.
       */}
      <Html style={{ display: "none" }}>warmup</Html>
      <CameraRig animate={animate} />

      {/* Key / fill / rim — contrast is what makes the white surfaces read as glossy acrylic. */}
      <ambientLight intensity={0.6} color={"#e8f1ff"} />
      <directionalLight
        position={[4.5, 7.5, 5]}
        intensity={1.5}
        color={"#ffffff"}
        castShadow={high}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[-5, 3, -3]} intensity={0.5} color={"#5aa8ff"} />
      <directionalLight position={[0, 2, -6]} intensity={0.35} color={CYAN} />

      {/* Procedural studio environment (no external HDR fetch). */}
      <Environment resolution={256} environmentIntensity={0.6}>
        <Lightformer form="rect" intensity={2} color="#ffffff" position={[0, 6, 3]} scale={[9, 4, 1]} />
        <Lightformer form="rect" intensity={2} color={CYAN} position={[-6, 2, -3]} rotation-y={Math.PI / 3} scale={[5, 4, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#dbe8ff" position={[6, 2, 3]} rotation-y={-Math.PI / 3} scale={[5, 4, 1]} />
      </Environment>

      <CentralHub />
      {CAPABILITIES.map((c) => (
        <CapabilityTile key={c.label} {...c} />
      ))}
      {CAPABILITIES.map((c, i) => (
        <Connector key={c.label} targetX={c.x} delay={i / CAPABILITIES.length} animate={animate} />
      ))}

      <ContactShadows position={[0, 0.002, 1.1]} opacity={0.32} scale={14} blur={3} far={2.2} color="#0b1f5c" />

      {/* Softly reflective floor — picks up the glow and grounds the whole scene. */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.005, 0]} receiveShadow>
        <planeGeometry args={[42, 42]} />
        <meshStandardMaterial color="#f4f8ff" roughness={0.85} metalness={0.04} />
      </mesh>

      {high && (
        <EffectComposer enableNormalPass={false}>
          <Bloom mipmapBlur luminanceThreshold={1.0} luminanceSmoothing={0.15} intensity={0.55} radius={0.65} />
        </EffectComposer>
      )}
    </>
  );
}

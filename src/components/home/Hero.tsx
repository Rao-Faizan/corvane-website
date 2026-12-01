import { Cloud, Code2, Smartphone, Sparkles, Workflow } from "lucide-react";

import { ButtonLink } from "@/components/shared/ButtonLink";
import { Container } from "@/components/shared/Container";

const BLUE = "#1070ff";
const PURPLE = "#6a2ef0";

/** One node per focus area from the tagline: AI · Web · Mobile · Cloud · Automation. */
const nodes = [
  { Icon: Sparkles, label: "AI", x: 50, y: 11, z: 70, color: PURPLE },
  { Icon: Code2, label: "Web", x: 85, y: 33, z: 24, color: BLUE },
  { Icon: Cloud, label: "Cloud", x: 73, y: 75, z: 46, color: BLUE },
  { Icon: Workflow, label: "Automation", x: 27, y: 77, z: 16, color: PURPLE },
  { Icon: Smartphone, label: "Mobile", x: 15, y: 33, z: 56, color: BLUE },
] as const;

/**
 * Hero visual: an original "service constellation" — one node per focus area,
 * connected to a central core, floating at different depths. Zero JavaScript
 * beyond CSS transforms; motion disabled under reduced-motion.
 */
function ServiceConstellation() {
  return (
    <div
      aria-hidden
      className="hero-stage relative mx-auto aspect-square w-full max-w-[320px] sm:max-w-[480px] lg:max-w-[520px]"
    >
      <div
        className="absolute inset-[6%] rounded-[32px] opacity-90"
        style={{ background: "linear-gradient(135deg, #eef4ff 0%, #f3edff 55%, #ffffff 100%)" }}
      />
      <div
        className="absolute inset-[6%] rounded-[32px] border border-[#2457e5]/10"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(36 87 229 / .06) 1px, transparent 1px), linear-gradient(to bottom, rgb(36 87 229 / .06) 1px, transparent 1px)",
          backgroundSize: "12.5% 12.5%",
        }}
      />
      <div
        className="hero-scan absolute top-[14%] right-[12%] size-[26%] rounded-full blur-2xl"
        style={{ background: `radial-gradient(circle, ${PURPLE} 0%, transparent 70%)`, opacity: 0.3 }}
      />
      <div
        className="absolute bottom-[12%] left-[14%] size-[22%] rounded-full blur-2xl"
        style={{ background: `radial-gradient(circle, ${BLUE} 0%, transparent 70%)`, opacity: 0.25 }}
      />

      <div className="hero-orbit absolute inset-0">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
          <defs>
            <linearGradient id="heroLine" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={BLUE} />
              <stop offset="100%" stopColor={PURPLE} />
            </linearGradient>
          </defs>
          {nodes.map((n) => (
            <line
              key={n.label}
              x1={50}
              y1={50}
              x2={n.x}
              y2={n.y}
              stroke="url(#heroLine)"
              strokeWidth={0.5}
              strokeDasharray="2 2.5"
              opacity={0.45}
            />
          ))}
        </svg>

        {/* Central glowing core */}
        <div
          className="hero-core absolute top-1/2 left-1/2 size-14 rounded-full shadow-[0_18px_40px_-12px_rgba(60,40,200,0.55)] sm:size-16"
          style={{ background: `linear-gradient(135deg, ${BLUE}, ${PURPLE})` }}
        />

        {nodes.map((n) => (
          <div
            key={n.label}
            className="hero-node absolute flex size-14 flex-col items-center justify-center gap-1 rounded-2xl border border-white bg-white/95 shadow-[0_20px_40px_-18px_rgba(30,20,90,0.35)] sm:size-16"
            style={
              {
                left: `${n.x}%`,
                top: `${n.y}%`,
                "--hero-node-z": `${n.z}px`,
                "--hero-node-duration": `${5 + n.z / 14}s`,
                "--hero-node-delay": `${n.z / 40}s`,
                transform: `translate(-50%, -50%) translateZ(${n.z}px)`,
              } as React.CSSProperties
            }
          >
            <n.Icon aria-hidden className="size-5 sm:size-6" style={{ color: n.color }} strokeWidth={1.75} />
            <span className="text-[0.5625rem] font-semibold tracking-[0.02em] text-ink/70 sm:text-[0.625rem]">
              {n.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-paper pt-32 pb-20 sm:pt-40 lg:pt-44 lg:pb-28">
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <p className="eyebrow mb-8">Your Technology Partner</p>
          <h1 id="hero-title" className="text-display font-semibold">
            <span className="block">We Build</span>
            <span className="block text-accent-strong">for the Future.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lead text-muted text-pretty">
            We transform ideas into powerful digital solutions through AI, software development, automation and
            creative technology.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact">Get a Free Consultation</ButtonLink>
            <ButtonLink href="/services" variant="secondary">
              Explore Services
            </ButtonLink>
          </div>
        </div>
        <div className="lg:col-span-5">
          <ServiceConstellation />
        </div>
      </Container>
    </section>
  );
}

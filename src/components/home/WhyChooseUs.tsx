import { Cpu, Gauge, Sparkles, Users } from "lucide-react";

import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";

/** "Why Choose Us?", from the website content brief. */
const reasons = [
  {
    icon: Cpu,
    title: "Modern Technology",
    text: "Using the latest tools and technologies.",
  },
  {
    icon: Sparkles,
    title: "Creative Approach",
    text: "Turning ideas into meaningful digital experiences.",
  },
  {
    icon: Gauge,
    title: "Scalable Solutions",
    text: "Building systems that grow with your business.",
  },
  {
    icon: Users,
    title: "Client Focused",
    text: "Understanding your goals and delivering accordingly.",
  },
];

export function WhyChooseUs() {
  return (
    <Section tone="ink" labelledBy="why-title" className="grid-lines">
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              id="why-title"
              eyebrow="Why Choose Us?"
              title="Innovation meets expertise."
              description="We combine technology, creativity and strategic thinking to deliver solutions that make a difference."
            />
          </div>
        </div>
        <ul className="lg:col-span-6 lg:col-start-7">
          {reasons.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="reveal flex gap-6 border-t border-ink-line py-9 first:border-t-0 first:pt-0 lg:first:pt-2"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-accent-strong">
                <Icon aria-hidden className="size-5" strokeWidth={1.75} />
              </span>
              <div>
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-ink-muted">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

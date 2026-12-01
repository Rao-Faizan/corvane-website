import { Check } from "lucide-react";

import { ButtonLink } from "@/components/shared/ButtonLink";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";

/** "Services Overview" teaser, from the website content brief. */
const overview = [
  "AI & Automation",
  "Web Development",
  "Mobile App Development",
  "Custom Software Development",
  "ERP & Business Solutions",
  "UI/UX & Graphic Design",
  "Digital Marketing",
  "Cloud Solutions",
];

export function ServicesSection() {
  return (
    <Section id="services" labelledBy="services-title">
      <SectionHeading
        id="services-title"
        eyebrow="Services Overview"
        title="Technology that drives growth."
        description="We help businesses grow with innovative digital solutions designed to simplify operations and create new opportunities."
        align="split"
      />
      <ul className="mt-16 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
        {overview.map((item) => (
          <li key={item} className="reveal flex items-center gap-3 border-t border-line py-4 text-lg font-medium">
            <Check aria-hidden className="size-5 shrink-0 text-accent-strong" strokeWidth={1.75} />
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-12 flex justify-start">
        <ButtonLink href="/services" variant="secondary">
          Explore All Services
        </ButtonLink>
      </div>
    </Section>
  );
}

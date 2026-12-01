import type { Metadata } from "next";

import { CaseStudyCard } from "@/components/home/CaseStudies";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Partnership } from "@/components/home/Partnership";
import { EmptyState } from "@/components/shared/EmptyState";
import { PageHero } from "@/components/shared/PageHero";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { getCaseStudies } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About & Projects",
  description:
    "Quadgentics is a Karachi-based software house focused on building innovative digital products and technology solutions.",
  path: "/about",
});

const projectCategories = ["Web Development", "SaaS Solutions", "AI & Automation", "Mobile Applications", "Graphic Design"];

export default async function AboutPage() {
  const studies = await getCaseStudies();
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Meet Quadgentics."
        description="Quadgentics is a Karachi-based software house focused on building innovative digital products and technology solutions. We bring together software development, artificial intelligence, automation and creative design to help businesses transform ideas into reality."
      />

      <Section labelledBy="mission-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-6">Our Mission</p>
            <h2 id="mission-title" className="text-headline font-semibold text-balance">
              Empowering businesses with innovative technology.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-lead text-muted text-pretty">
              To empower businesses with innovative technology and creative digital solutions that make a lasting
              impact.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="mist" labelledBy="vision-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-6">Our Vision</p>
            <h2 id="vision-title" className="text-headline font-semibold text-balance">
              A trusted technology partner, worldwide.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-lead text-muted text-pretty">
              To become a trusted technology partner for businesses worldwide through innovation, quality and
              continuous growth.
            </p>
          </div>
        </div>
      </Section>

      <Partnership
        eyebrow="Our Partnership"
        title="Strong Partnerships. Greater Possibilities."
        body="Quadgentics collaborates with Antech Solution to expand its capabilities and deliver a wider range of software, AI and digital services."
      />

      <Section id="projects" labelledBy="projects-title">
        <SectionHeading
          id="projects-title"
          eyebrow="Our Projects"
          title="Our work speaks through innovation."
          description="Explore our selected projects across different industries and digital platforms."
          align="split"
        />
        <div className="mt-10 flex flex-wrap gap-2">
          {projectCategories.map((c) => (
            <span key={c} className="inline-flex rounded-full border border-line px-4 py-2 text-sm font-medium">
              {c}
            </span>
          ))}
        </div>
        <div className="mt-16">
          {studies.length > 0 ? (
            <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {studies.map((s) => (
                <CaseStudyCard key={s.slug} study={s} />
              ))}
            </ul>
          ) : (
            <EmptyState
              title="Real projects are coming soon."
              description="Real project names, images and case studies will be added here after company approval. In the meantime, we're happy to discuss relevant experience directly."
              ctaLabel="Talk to our team"
              ctaHref="/contact"
            />
          )}
        </div>
      </Section>

      <FinalCTA
        title="Let's Create Something Exceptional."
        description="Have a project in mind? We'd love to hear about it."
        ctaLabel="Start a Project"
      />
    </>
  );
}

import type { Metadata } from "next";

import { FinalCTA } from "@/components/home/FinalCTA";
import { Hero } from "@/components/home/Hero";
import { Partnership } from "@/components/home/Partnership";
import { ServicesSection } from "@/components/home/ServicesSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { JsonLd } from "@/components/shared/JsonLd";
import { getSiteSettings } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site-url";

export const metadata: Metadata = pageMetadata({
  title: "Quadgentics — We Build for the Future",
  description:
    "Quadgentics is a Karachi-based software house building innovative digital products through AI, software development, automation and creative design.",
  path: "/",
  absoluteTitle: true,
});

export default async function HomePage() {
  const settings = await getSiteSettings();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: settings.companyName,
          url: absoluteUrl("/"),
          logo: absoluteUrl("/logo-icon.png"),
          description: settings.description,
          slogan: settings.tagline,
          areaServed: settings.markets,
          ...(settings.contactEmail ? { email: settings.contactEmail } : {}),
          ...(settings.social.length ? { sameAs: settings.social.map((s) => s.href) } : {}),
        }}
      />
      <Hero />
      <ServicesSection />
      <WhyChooseUs />
      <Partnership
        tone="mist"
        title="Better Together, Building What's Next."
        body="Through our partnership with Antech Solution, we combine expertise and capabilities to deliver comprehensive technology and digital solutions."
      />
      <FinalCTA />
    </>
  );
}

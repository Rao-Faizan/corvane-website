import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { FinalCTA } from "@/components/home/FinalCTA";
import { ServiceCTA } from "@/components/services/ServiceCTA";
import { ServiceFAQ } from "@/components/services/ServiceFAQ";
import { FeatureGrid, ServiceFeatures } from "@/components/services/ServiceFeatures";
import { ServiceHero } from "@/components/services/ServiceHero";
import { ServiceScreenshots } from "@/components/services/ServiceScreenshots";
import { JsonLd } from "@/components/shared/JsonLd";
import { Section } from "@/components/shared/Section";
import { getService, getServices } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site-url";

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) return { title: "Service not found" };
  return pageMetadata({
    title: service.seoTitle ?? service.name,
    description: service.seoDescription ?? service.description,
    path: `/services/${service.slug}`,
    absoluteTitle: Boolean(service.seoTitle),
  });
}

function ListSection({ id, eyebrow, title, items }: { id: string; eyebrow: string; title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <Section labelledBy={id} className="border-t border-line">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow mb-6">{eyebrow}</p>
          <h2 id={id} className="text-headline font-semibold">
            {title}
          </h2>
        </div>
        <ul className="flex flex-wrap content-start gap-3 lg:col-span-8">
          {items.map((item) => (
            <li key={item} className="rounded-full border border-line px-5 py-2.5 font-medium">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const [service, services] = await Promise.all([getService(slug), getServices()]);
  if (!service) notFound();

  const serviceOptions = services.map(({ slug, name }) => ({ slug, name }));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Services", item: absoluteUrl("/services") },
            { "@type": "ListItem", position: 2, name: service.name, item: absoluteUrl(`/services/${service.slug}`) },
          ],
        }}
      />
      <ServiceHero service={service} />

      <Section labelledBy="challenge-title">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-6">The challenge</p>
            <h2 id="challenge-title" className="text-headline font-semibold text-balance">
              Where businesses get stuck.
            </h2>
            <ul className="mt-10 border-t border-line">
              {service.challenges.map((c) => (
                <li key={c} className="reveal border-b border-line py-5 text-lg">
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow mb-6">Overview</p>
            <p className="text-title font-medium text-pretty">{service.overview}</p>
          </div>
        </div>
      </Section>

      <ServiceFeatures features={service.features} />
      <ServiceScreenshots service={service} />

      {service.useCases.length > 0 && (
        <Section tone="mist" labelledBy="usecases-title">
          <p className="eyebrow mb-6">What&apos;s included</p>
          <h2 id="usecases-title" className="max-w-3xl text-headline font-semibold text-balance">
            Where {service.name} can help.
          </h2>
          <div className="mt-14">
            <FeatureGrid items={service.useCases} />
          </div>
        </Section>
      )}

      <ListSection id="integrations-title" eyebrow="Integrations" title="Works with" items={service.integrations} />
      <ListSection id="deployment-title" eyebrow="Deployment" title="Deployment options" items={service.deployment} />

      <ServiceFAQ items={service.faq} />
      <ServiceCTA service={service} services={serviceOptions} />
      <FinalCTA
        title="Looking at the bigger picture?"
        description="Most projects combine several services. We'll help you plan how they fit together."
        ctaLabel="Get a Free Consultation"
      />
    </>
  );
}

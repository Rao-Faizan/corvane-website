import { DemoRequestForm } from "@/components/forms/DemoRequestForm";
import { Container } from "@/components/shared/Container";

interface ServiceCTAProps {
  service: { slug: string; name: string };
  services: { slug: string; name: string }[];
}

export function ServiceCTA({ service, services }: ServiceCTAProps) {
  return (
    <section id="get-consultation" aria-labelledby="consultation-title" className="scroll-mt-20 bg-mist py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow mb-6">Get a free consultation</p>
          <h2 id="consultation-title" className="text-headline font-semibold text-balance">
            Discuss {service.name} with our team.
          </h2>
          <p className="mt-6 text-muted">
            Tell us about your project and what you&apos;d like to achieve. We&apos;ll get back to you to arrange a
            conversation.
          </p>
        </div>
        <div className="rounded-[4px] bg-paper p-6 sm:p-10 lg:col-span-8">
          <DemoRequestForm products={services} productSlug={service.slug} />
        </div>
      </Container>
    </section>
  );
}

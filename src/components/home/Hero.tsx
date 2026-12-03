import { ButtonLink } from "@/components/shared/ButtonLink";
import { Container } from "@/components/shared/Container";

import { EcosystemVisual } from "./EcosystemVisual";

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
          <EcosystemVisual />
        </div>
      </Container>
    </section>
  );
}

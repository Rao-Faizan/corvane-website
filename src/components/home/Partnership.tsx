import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { cn } from "@/lib/utils";

interface PartnershipProps {
  eyebrow?: string;
  title: string;
  body: string;
  tone?: "ink" | "mist";
}

/** "Partnership" section — the brief's one approved partner, Antech Solution. */
export function Partnership({ eyebrow = "Partnership", title, body, tone = "ink" }: PartnershipProps) {
  const dark = tone === "ink";
  return (
    <Section tone={tone} labelledBy="partnership-title">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-8">
          <SectionHeading id="partnership-title" eyebrow={eyebrow} title={title} description={body} />
        </div>
        <div className="lg:col-span-4 lg:justify-self-end">
          <span
            className={cn(
              "inline-flex items-center rounded-full border px-6 py-3 text-lg font-semibold",
              dark ? "border-white/20 text-white" : "border-line text-ink",
            )}
          >
            Antech Solution
          </span>
        </div>
      </div>
    </Section>
  );
}

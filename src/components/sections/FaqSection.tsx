import type { FaqItem } from "@/content/faq";
import { faqJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqAccordionMotion } from "./FaqAccordionMotion";

export function FaqSection({
  title = "Questions fréquentes",
  subtitle = "Vous ne trouvez pas la réponse à votre question ?",
  items,
}: {
  title?: string;
  subtitle?: string;
  items: readonly FaqItem[];
}) {
  return (
    <section
      aria-labelledby="faq-title"
      className="border-t border-[#e5dfd5] bg-surface"
    >
      <JsonLd data={faqJsonLd(items)} />
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-[30px] sm:py-24">
        <FaqAccordionMotion title={title} subtitle={subtitle} items={items} />
      </div>
    </section>
  );
}

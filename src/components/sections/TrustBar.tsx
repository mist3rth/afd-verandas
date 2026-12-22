import { Award, Factory, ShieldCheck, Users } from "lucide-react";
import { site } from "@/content/site";

const proofs = [
  {
    icon: Factory,
    title: "Usine à La Châtre (36)",
    detail: "Circuit court fabricant depuis 1993, sans marge d'intermédiaire.",
  },
  {
    icon: Users,
    title: "Zéro sous-traitance",
    detail: "Pose réalisée exclusivement par nos propres équipes salariées.",
  },
  {
    icon: Award,
    title: `${site.eldo.rating.toFixed(1).replace(".", ",")}/${site.eldo.best} sur Eldo`,
    detail: "Avis clients certifiés et vérifiés après réception de chantier.",
  },
  {
    icon: ShieldCheck,
    title: site.certifications.join(" · "),
    detail: "Qualité thermique, étanchéité et thermolaquage certifiés.",
  },
] as const;

export function TrustBar() {
  return (
    <section
      aria-label="Engagements fabricant AFD"
      className="border-b border-border bg-card"
    >
      <div className="grid w-full gap-6 px-4 py-10 sm:grid-cols-2 sm:px-[30px] lg:grid-cols-4">
        {proofs.map(({ icon: Icon, title, detail }) => (
          <div key={title} className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand text-white">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-ink">{title}</p>
              <p className="mt-0.5 text-xs text-muted leading-relaxed">{detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

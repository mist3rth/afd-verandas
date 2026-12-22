import { buildMetadata } from "@/lib/seo";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageBanner } from "@/components/sections/PageBanner";
import { ShowroomsList } from "@/components/sections/ShowroomsList";
import { Steps } from "@/components/sections/Steps";

export const metadata = buildMetadata({
  title: "Nos 4 showrooms — La Châtre, Montluçon, Courtry, Grenoble",
  description:
    "Visitez les showrooms AFD à La Châtre (36), Montluçon (03), Courtry (77) et Seyssinet-Pariset / Grenoble (38). Intervention directe dans 14 départements.",
  path: "/showrooms/",
});

export default function ShowroomsPage() {
  return (
    <>
      <PageBanner
        title="Nos 4 showrooms AFD"
        description="Venez manipuler nos profilés aluminium, découvrir nos toitures de vérandas et échanger avec nos conseillers techniques sans intermédiaire."
        breadcrumbLabel="Showrooms"
        path="/showrooms/"
      />
      <ShowroomsList showHeading={false} />
      <Steps />
      <CtaBand
        title="Vous préférez une visite technique à domicile ?"
        subtitle="Nos techniciens-conseils se déplacent gratuitement dans nos 14 départements."
      />
    </>
  );
}

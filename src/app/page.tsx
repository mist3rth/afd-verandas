import { faqGenerale } from "@/content/faq";
import { buildMetadata } from "@/lib/seo";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { ProductGrid } from "@/components/sections/ProductGrid";
import { CustomizationSection } from "@/components/sections/CustomizationSection";
import { Steps } from "@/components/sections/Steps";
import { LabelsGarantiesSection } from "@/components/sections/LabelsGarantiesSection";
import { EldoSynthesisSection } from "@/components/sections/EldoSynthesisSection";
import { RealisationsSection } from "@/components/sections/RealisationsSection";
import { ShowroomsList } from "@/components/sections/ShowroomsList";
import { FaqSection } from "@/components/sections/FaqSection";
import { FeaturedBlogArticle } from "@/components/sections/FeaturedBlogArticle";
import { CtaBand } from "@/components/sections/CtaBand";
import { MobileStickyCta } from "@/components/sections/MobileStickyCta";

export const metadata = buildMetadata({
  title: "AFD Habitat — Vérandas, Pergolas & Menuiseries Aluminium sur-mesure",
  description:
    "Fabricant français depuis 1993 à La Châtre (36). Vérandas 4 saisons, pergolas bioclimatiques, fenêtres, portails et carports posés par nos propres équipes salariées.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ProductGrid />
      <CustomizationSection />
      <RealisationsSection />
      <Steps />
      <LabelsGarantiesSection />
      <EldoSynthesisSection />
      <ShowroomsList />
      <FaqSection items={faqGenerale} />
      <FeaturedBlogArticle />
      <CtaBand />
      <MobileStickyCta />
    </>
  );
}

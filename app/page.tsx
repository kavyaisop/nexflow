import dynamic from "next/dynamic";
import { PageShell } from "@/components/site-shell";
import {
  FinalCta,
  GlobalPresence,
  OpenResearchBento,
  PhilosophyEditorial,
  TestimonialsCinema
} from "@/components/sections/remaining-sections";

const HeroSection = dynamic(() => import("@/components/sections/hero-section").then((m) => ({ default: m.HeroSection })));
const TechShowcase = dynamic(() => import("@/components/sections/tech-showcase").then((m) => ({ default: m.TechShowcase })));
const ServicesImmersive = dynamic(() =>
  import("@/components/sections/services-immersive").then((m) => ({ default: m.ServicesImmersive }))
);
const AiCapabilities = dynamic(() => import("@/components/sections/ai-capabilities").then((m) => ({ default: m.AiCapabilities })));
const ProductsCinema = dynamic(() => import("@/components/sections/products-cinema").then((m) => ({ default: m.ProductsCinema })));
const CaseStudiesCinema = dynamic(() =>
  import("@/components/sections/case-studies-cinema").then((m) => ({ default: m.CaseStudiesCinema }))
);
const ProcessJourney = dynamic(() => import("@/components/sections/process-journey").then((m) => ({ default: m.ProcessJourney })));
const TechEcosystem = dynamic(() => import("@/components/sections/tech-ecosystem").then((m) => ({ default: m.TechEcosystem })));

export default function HomePage() {
  return (
    <PageShell primaryCta={{ label: "Contact NexFlow", href: "/contact" }}>
      <HeroSection />
      <TechShowcase />
      <ServicesImmersive />
      <AiCapabilities />
      <ProductsCinema />
      <div id="case-studies">
        <CaseStudiesCinema />
      </div>
      <PhilosophyEditorial />
      <ProcessJourney />
      <TechEcosystem />
      <div id="research">
        <OpenResearchBento />
      </div>
      <TestimonialsCinema />
      <GlobalPresence />
      <FinalCta />
    </PageShell>
  );
}

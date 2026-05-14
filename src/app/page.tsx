import { Audiences } from "@/components/home/audiences";
import { BrandGrid } from "@/components/home/brand-grid";
import { Capabilities } from "@/components/home/capabilities";
import { Coverage } from "@/components/home/coverage";
import { CredibilityStrip } from "@/components/home/credibility-strip";
import { Hero } from "@/components/home/hero";
import { ServicesOverview } from "@/components/home/services-overview";
import { Testimonials } from "@/components/home/testimonials";
import { WhySapphire } from "@/components/home/why-sapphire";
import { FinalCta } from "@/components/shared/final-cta";
import { finalCta } from "@/lib/home-content";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CredibilityStrip />
      <ServicesOverview />
      <Audiences />
      <BrandGrid />
      <Capabilities />
      <WhySapphire />
      <Coverage />
      <Testimonials />
      <FinalCta
        eyebrow={finalCta.eyebrow}
        title={finalCta.title}
        body={finalCta.body}
      />
    </>
  );
}

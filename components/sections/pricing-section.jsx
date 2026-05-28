import { PRICING } from "../../data/site-content";
import { Button } from "../ui/button";
import { Container } from "../ui/container";
import { SectionHeader } from "../ui/section-header";
import { SurfaceCard } from "../ui/surface-card";

export function PricingSection() {
  return (
    <section id="pricing" className="section-pad section-alt">
      <Container>
        <SectionHeader
          label="Pricing"
          title="Transparent packages"
          highlight="for every stage"
          description="No hidden scope. No surprise fees. Pick the tier that matches your growth horizon."
          centered
        />

        <div className="three-col-grid">
          {PRICING.map((tier) => (
            <SurfaceCard key={tier.tier} className={tier.featured ? "pricing-card featured" : "pricing-card"}>
              <p className="tier-name">{tier.tier}</p>
              <p className="tier-price">{tier.price}</p>
              <p className="tier-cadence">{tier.cadence}</p>
              <ul className="feature-list">
                {tier.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <Button variant={tier.featured ? "primary" : "outline"} href={tier.cta}>
                {tier.ctaLabel}
              </Button>
            </SurfaceCard>
          ))}
        </div>
      </Container>
    </section>
  );
}

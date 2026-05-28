import { SERVICES } from "../../data/site-content";
import { Container } from "../ui/container";
import { SectionHeader } from "../ui/section-header";
import { SurfaceCard } from "../ui/surface-card";

export function ServicesSection() {
  return (
    <section id="services" className="section-pad">
      <Container>
        <SectionHeader
          label="Services"
          title="Full-Cycle Product"
          highlight="Delivery"
          description="From MVP to scale-up execution, we provide focused teams and reliable shipping velocity."
        />

        <div className="three-col-grid">
          {SERVICES.map((service) => (
            <SurfaceCard key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
            </SurfaceCard>
          ))}
        </div>
      </Container>
    </section>
  );
}

import { PROCESS_STEPS } from "../../data/site-content";
import { Container } from "../ui/container";
import { SectionHeader } from "../ui/section-header";
import { SurfaceCard } from "../ui/surface-card";

export function ProcessSection() {
  return (
    <section id="process" className="section-pad section-alt">
      <Container>
        <SectionHeader
          label="Process"
          title="Clear workflow."
          highlight="Weekly momentum."
          description="Each stage is designed to reduce risk, keep decisions visible, and ship meaningful progress fast."
          centered
        />

        <div className="four-col-grid">
          {PROCESS_STEPS.map((step) => (
            <SurfaceCard key={step.number} className="process-card">
              <p className="step-number">{step.number}</p>
              <h3>{step.title}</h3>
              <p>{step.summary}</p>
            </SurfaceCard>
          ))}
        </div>
      </Container>
    </section>
  );
}

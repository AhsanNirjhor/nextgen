import { PROJECTS } from "../../data/site-content";
import { Button } from "../ui/button";
import { Container } from "../ui/container";
import { SectionHeader } from "../ui/section-header";
import { SurfaceCard } from "../ui/surface-card";

export function WorkSection() {
  return (
    <section id="work" className="section-pad">
      <Container>
        <SectionHeader
          label="Work"
          title="Products that move"
          highlight="business metrics"
          description="A sample of outcomes we helped founders achieve through design, engineering, and product focus."
        />

        <div className="three-col-grid">
          {PROJECTS.map((project) => (
            <SurfaceCard key={project.name} className="project-card">
              <p className="project-domain">{project.domain}</p>
              <h3>{project.name}</h3>
              <p>{project.impact}</p>
            </SurfaceCard>
          ))}
        </div>

        <div className="section-action-row">
          <Button variant="outline" href="mailto:hello@corepulsestudio.io?subject=Project%20Portfolio%20Request">
            Request Full Case Studies
          </Button>
        </div>
      </Container>
    </section>
  );
}

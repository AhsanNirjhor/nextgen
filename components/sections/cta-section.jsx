import { Button } from "../ui/button";
import { Container } from "../ui/container";

export function CtaSection() {
  return (
    <section id="contact" className="cta-section">
      <Container className="cta-inner">
        <p className="section-label">Ready to build?</p>
        <h2 className="section-title">
          Let&apos;s give your product a <span className="gradient-text">pulse.</span>
        </h2>
        <p className="section-description">
          Share your idea and we will help you scope, design, and launch with confidence.
        </p>
        <div className="hero-actions cta-actions">
          <Button href="mailto:hello@corepulsestudio.io?subject=Discovery%20Call%20Request">
            Book a Free Discovery Call
          </Button>
          <Button variant="outline" href="mailto:hello@corepulsestudio.io">
            hello@corepulsestudio.io
          </Button>
        </div>
      </Container>
    </section>
  );
}

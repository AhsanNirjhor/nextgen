import { STATS } from "../../data/site-content";
import { Button } from "../ui/button";
import { Container } from "../ui/container";

export function HeroSection() {
  return (
    <section className="hero" id="top">
      <Container className="hero-grid">
        <div>
          <p className="eyebrow">SaaS · Web · Mobile Studio</p>
          <h1>
            The Pulse at the Core of <span className="gradient-text">Your Product.</span>
          </h1>
          <p className="hero-copy">
            CorePulse Studio designs and builds SaaS products, websites, and mobile apps
            that are fast, intentional, and ready to scale.
          </p>
          <div className="hero-actions">
            <Button variant="primary" href="#pricing">
              Start Your Project
            </Button>
            <Button variant="outline" href="#work">
              View Our Work
            </Button>
          </div>
        </div>

        <div className="hero-panel">
          <p className="panel-title">Live Product Pulse</p>
          <div className="pulse-line" aria-hidden="true" />
          <div className="stats-grid">
            {STATS.map((item) => (
              <div key={item.label} className="stat-card">
                <p className="stat-value">{item.value}</p>
                <p className="stat-label">{item.label}</p>
              </div>
            ))}
          </div>
          <p className="panel-footnote">Trusted by 40+ founders worldwide.</p>
        </div>
      </Container>
    </section>
  );
}

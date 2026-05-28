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
          <div className="pulse-monitor">
            <p className="pm-label">Live Product Pulse</p>
            <svg className="pulse-svg" viewBox="0 0 340 60" preserveAspectRatio="none">
              <defs>
                <linearGradient id="heroPulseGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#FF5C2B" />
                  <stop offset="50%" stopColor="#FF8C42" />
                  <stop offset="100%" stopColor="#FFC94A" />
                </linearGradient>
              </defs>
              <line x1="0" y1="30" x2="340" y2="30" className="pulse-base" />
              <path
                className="pulse-path"
                d="M0,30 L40,30 L55,30 L65,8 L75,52 L85,30 L100,30 L112,30 L120,18 L128,42 L136,30 L160,30 L180,30 L200,30 L215,30 L225,10 L235,50 L245,30 L260,30 L275,30 L285,20 L293,40 L300,30 L340,30"
              />
              <circle cx="300" cy="30" r="5" className="pulse-dot">
                <animate
                  attributeName="opacity"
                  values=".6;1;.6"
                  dur="1.5s"
                  repeatCount="indefinite"
                />
              </circle>
            </svg>
          </div>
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

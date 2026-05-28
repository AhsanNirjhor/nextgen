import { NAV_LINKS } from "../../data/site-content";
import { Button } from "../ui/button";
import { Container } from "../ui/container";
import { LogoMark } from "../ui/logo-mark";

export function SiteNavbar() {
  return (
    <header className="site-nav-wrap">
      <Container as="nav" className="site-nav">
        <a href="#top" className="brand-link" aria-label="CorePulse Studio Home">
          <LogoMark />
          <span className="brand-text">
            <strong>CorePulse</strong>
            <small>Studio</small>
          </span>
        </a>

        <ul className="site-nav-links">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>

        <div className="site-nav-actions">
          <Button
            variant="ghost"
            size="sm"
            href="mailto:hello@corepulsestudio.io?subject=CorePulse%20Login%20Access"
          >
            Login
          </Button>
          <Button variant="primary" size="sm" href="#contact">
            Start a Project
          </Button>
        </div>
      </Container>
    </header>
  );
}

import { FOOTER_LINKS } from "../../data/site-content";
import { Container } from "../ui/container";
import { LogoMark } from "../ui/logo-mark";

function resolveFooterHref(item) {
  if (item.includes("@")) {
    return `mailto:${item}`;
  }

  if (item === "Book a Free Call") {
    return "mailto:hello@corepulsestudio.io?subject=Discovery%20Call%20Request";
  }

  if (item === "LinkedIn") {
    return "https://www.linkedin.com";
  }

  if (item === "Twitter / X") {
    return "https://x.com";
  }

  if (item === "WhatsApp") {
    return "https://wa.me";
  }

  return "#services";
}

function FooterList({ title, items }) {
  return (
    <div>
      <h3 className="footer-heading">{title}</h3>
      <ul className="footer-list">
        {items.map((item) => (
          <li key={item}>
            <a href={resolveFooterHref(item)}>{item}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container className="footer-grid">
        <div>
          <a href="#top" className="brand-link" aria-label="Back to top">
            <LogoMark />
            <span className="brand-text">
              <strong>CorePulse</strong>
              <small>Studio</small>
            </span>
          </a>
          <p className="footer-copy">
            Product design and engineering partner for founders who need speed, quality,
            and clear communication.
          </p>
        </div>

        <FooterList title="Services" items={FOOTER_LINKS.services} />
        <FooterList title="Company" items={FOOTER_LINKS.company} />
        <FooterList title="Contact" items={FOOTER_LINKS.contact} />
      </Container>
      <Container className="footer-bottom">
        <p>Copyright {new Date().getFullYear()} CorePulse Studio. All rights reserved.</p>
      </Container>
    </footer>
  );
}

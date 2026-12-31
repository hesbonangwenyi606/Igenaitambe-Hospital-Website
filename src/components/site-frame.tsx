import type { ReactNode } from "react";

const nav = [
  ["Home", "/"], ["About us", "/about"], ["Our services", "/services"],
  ["Our team", "/team"], ["News & updates", "/news"],
  ["Health information", "/health-information"],
];

export function SiteHeader() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header" id="top">
      <div className="header-inner wrap">
        <a className="brand" href="/" aria-label="Igena-Itambe Hospital home">
          <span className="brand-mark" aria-hidden="true"><span>+</span></span>
          <span className="brand-name">IGENA-ITAMBE <small>HOSPITAL</small></span>
        </a>
        <nav aria-label="Main navigation" className="main-nav">
          {nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a className="header-contact" href="/contact">Contact us</a>
        <a className="mobile-contact" href="/contact">Contact</a>
      </div>
    </header>
  </>;
}

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-content">
      <div className="footer-identity">
        <a className="footer-wordmark" href="/" aria-label="Igena-Itambe Hospital home">
          <span className="footer-cross" aria-hidden="true">+</span>
          <span><strong>IGENA-ITAMBE</strong><b>HOSPITAL</b></span>
        </a>
        <p className="footer-tagline">Quality healthcare, closer to home.</p>
        <p className="footer-location"><span aria-hidden="true">⌖</span> Bosamaro · Nyamira County · Kenya</p>
      </div>
      <nav className="footer-link-column" aria-label="Explore">
        <h2>Explore</h2>
        <a href="/about"><FooterIcon name="home" />About the facility</a>
        <a href="/services"><FooterIcon name="services" />Our services</a>
        <a href="/team"><FooterIcon name="team" />Our team</a>
        <a href="/news"><FooterIcon name="news" />News &amp; updates</a>
      </nav>
      <nav className="footer-link-column" aria-label="Resources">
        <h2>Resources</h2>
        <a href="/health-information"><FooterIcon name="health" />Health information</a>
        <a href="/accessibility"><FooterIcon name="accessibility" />Accessibility</a>
        <a href="/privacy"><FooterIcon name="privacy" />Privacy notice</a>
      </nav>
      <div className="footer-info-column">
        <h2>Contact &amp; location</h2>
        <a href="tel:+254722514540"><FooterIcon name="phone" /><span>+254 722 514 540</span></a>
        <a href="mailto:talktous@igenaitambe.com"><FooterIcon name="email" /><span>talktous@igenaitambe.com</span></a>
        <a className="footer-location-link" href="/contact"><FooterIcon name="location" /><span>Bosamaro, Nyamira County, Kenya</span></a>
      </div>
    </div>
    <div className="footer-legal"><span>© {new Date().getFullYear()} Igena-Itambe Hospital</span></div>
    <div className="footer-wave" aria-hidden="true"><svg viewBox="0 0 1440 70" preserveAspectRatio="none"><path className="footer-wave-green" d="M0 18C260 64 430 66 680 45S1135 1 1440 20V70H0Z"/><path className="footer-wave-blue" d="M0 33C260 75 430 77 680 57S1135 15 1440 34V70H0Z"/></svg></div>
  </footer>;
}

function FooterIcon({ name }: { name: "home" | "services" | "team" | "news" | "health" | "phone" | "accessibility" | "privacy" | "location" | "email" }) {
  const common = { "aria-hidden": true as const, viewBox: "0 0 28 28", className: "footer-link-icon" };
  if (name === "home") return <svg {...common}><path d="m3 13 11-9 11 9M6 11v13h6v-8h5v8h5V11" /></svg>;
  if (name === "services") return <svg {...common}><path d="M14 3v4m0 14v4M3 14h4m14 0h4M6.2 6.2 9 9m10 10 2.8 2.8m0-15.6L19 9M9 19l-2.8 2.8"/><circle cx="14" cy="14" r="6" /></svg>;
  if (name === "team") return <svg {...common}><circle cx="14" cy="9" r="4"/><circle cx="5" cy="12" r="3"/><circle cx="23" cy="12" r="3"/><path d="M6 24v-3c0-4 3-7 8-7s8 3 8 7v3M1 24v-2c0-3 2-5 5-5m21 7v-2c0-3-2-5-5-5"/></svg>;
  if (name === "news") return <svg {...common}><rect x="4" y="4" width="20" height="20" rx="2"/><path d="M8 9h5v5H8zm9 0h3m-3 4h3M8 18h12m-12 3h12"/></svg>;
  if (name === "health") return <svg {...common}><path d="M14 24S3 18 3 10c0-5 6-7 11-2 5-5 11-3 11 2 0 8-11 14-11 14Z"/><path d="M6 14h5l2-4 3 8 2-4h4"/></svg>;
  if (name === "phone") return <svg {...common}><path d="M8 4 4 7c-1 1 1 7 6 12s11 7 12 6l3-4-6-4-3 3c-2-1-5-4-6-6l3-3-5-7Z"/></svg>;
  if (name === "accessibility") return <svg {...common}><circle cx="14" cy="5" r="2"/><path d="M6 10h15m-7 0-2 7h6l3 7m-9-7-3 7m5-14 4 4h4"/></svg>;
  if (name === "location") return <svg {...common} className="footer-link-icon footer-map-pin"><path d="M14 26c-.8-.9-9-10.3-9-15a9 9 0 1 1 18 0c0 4.7-8.2 14.1-9 15Z"/><circle cx="14" cy="11" r="3"/></svg>;
  if (name === "email") return <svg {...common}><rect x="3" y="6" width="22" height="16" rx="2"/><path d="m4 8 10 8L24 8"/></svg>;
  return <svg {...common}><path d="M14 25s-10-6-10-13a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 7-8 12-8 13Z"/><rect x="11" y="13" width="6" height="5" rx="1"/><path d="M12.5 13v-2a1.5 1.5 0 0 1 3 0v2"/></svg>;
}

export function PageHeading({ eyebrow, title, accent, intro }: { eyebrow: string; title: string; accent?: string; intro: string }) {
  return <section className="page-heading wrap"><p className="eyebrow"><span className="eyebrow-line" />{eyebrow}</p><h1>{title}{accent && <> <em>{accent}</em></>}</h1><p className="page-intro">{intro}</p></section>;
}

export function DraftNotice({ children = "Facility information on this page is a draft and must be reviewed and approved by management before publication." }: { children?: ReactNode }) {
  return <p className="verification-note"><span aria-hidden="true">i</span>{children}</p>;
}

const facilityCoordinates = "-0.63707,34.91642";

export function FacilityMap({ className = "map-panel" }: { className?: string }) {
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(facilityCoordinates)}`;
  return <div className={`facility-map ${className}`}>
    <iframe
      title="Google Maps showing Igena-Itambe Hospital in Bosamaro, Nyamira County"
      src={`https://www.google.com/maps?q=${encodeURIComponent(facilityCoordinates)}&z=16&output=embed`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
    <div className="facility-map-card"><strong>Igena-Itambe Hospital</strong><a href={directions} target="_blank" rel="noopener noreferrer">Open directions in Google Maps</a></div>
  </div>;
}



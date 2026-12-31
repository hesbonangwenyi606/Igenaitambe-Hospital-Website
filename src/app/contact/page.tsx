import type { Metadata } from "next";
import { DraftNotice, FacilityMap, PageHeading } from "@/components/site-frame";

export const metadata: Metadata = { title: "Contact us | Igena-Itambe Hospital", description: "Contact and location information for Igena-Itambe Hospital in Bosamaro, Nyamira County." };

export default function ContactPage() {
  return <main id="main" className="inner-page"><PageHeading eyebrow="WE’RE HERE TO HELP" title="Come say" accent="hello." intro="Find the facility or ask about current services. Use the phone number and email below; precise directions are still being confirmed." />
    <section className="wrap contact-page-grid"><div className="contact-page-details"><h2>Visit the facility</h2><p className="contact-page-intro">These operating hours were provided by the facility. Please confirm service availability directly before travelling.</p><div className="contact-detail light-detail"><span className="detail-icon">⌖</span><div><span>LOCATION</span><strong>Bosamaro, West Mugirango Constituency</strong><small>Nyamira County, Kenya · Exact directions pending</small></div></div><div className="contact-detail light-detail"><span className="detail-icon">◷</span><div><span>OPERATING HOURS</span><strong>Monday–Friday · 8:00 a.m.–5:00 p.m.</strong><small>Saturday · 9:00 a.m.–1:30 p.m.</small></div></div><div className="contact-detail light-detail"><span className="detail-icon">✆</span><div><span>PHONE</span><a className="contact-value-link" href="tel:+254722514540">+254 722 514 540</a></div></div><div className="contact-detail light-detail"><span className="detail-icon">✉</span><div><span>EMAIL</span><a className="contact-value-link" href="mailto:talktous@igenaitambe.com">talktous@igenaitambe.com</a></div></div></div>
      <FacilityMap className="contact-map-placeholder" /></section>
    <section className="wrap enquiry-note"><span className="enquiry-icon">✉</span><div><h2>General enquiries</h2><p>Call or email the facility for general information. This website does not provide a medical enquiry form and should not be used to send private health information.</p></div></section>
    <div className="wrap"><DraftNotice>Confirm the exact street address, directions and coordinates before launch. The phone, email and operating hours shown here were supplied for this website.</DraftNotice></div>
  </main>;
}


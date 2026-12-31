import type { Metadata } from "next";
import { DraftNotice, PageHeading } from "@/components/site-frame";

export const metadata: Metadata = { title: "Our services | Igena-Itambe Hospital", description: "Find information about healthcare services at Igena-Itambe Hospital. Confirm availability with the facility." };
const services = [
  ["01", "Outpatient care", "Information about general outpatient care and how to access it will be added after the facility confirms its current services."],
  ["02", "Child health and immunisation", "Current child health services and immunisation programme details will be published once verified."],
  ["03", "Maternal healthcare", "Please contact the facility directly to confirm which maternal health services are currently available."],
  ["04", "Reproductive health", "Details of available reproductive health services will be confirmed by facility management."],
  ["05", "Preventive healthcare", "Verified information about prevention programmes and screening will be added here."],
  ["06", "Health education and outreach", "Current education sessions and community outreach activities will be announced when confirmed."],
];

export default function ServicesPage() {
  return <main id="main" className="inner-page"><PageHeading eyebrow="HOW WE CAN HELP" title="Services for" accent="your wellbeing." intro="We are preparing clear information about care available at Igena-Itambe Hospital. Availability, schedules and eligibility can change, so please confirm details with the facility before making a visit." />
    <section className="wrap service-directory">{services.map(([n, title, text]) => <article key={n}><span className="directory-number">{n}</span><div><h2>{title}</h2><p>{text}</p></div><span className="directory-status">DETAILS TO BE CONFIRMED</span></article>)}</section>
    <section className="service-help"><div className="wrap service-help-inner"><div><p className="eyebrow light-eyebrow">NEED MORE INFORMATION?</p><h2>We can help you<br /><em>find the right details.</em></h2></div><div><p>Call or email the facility to ask about currently available services before travelling.</p><a className="button button-light" href="/contact">Contact information</a></div></div></section>
    <div className="wrap"><DraftNotice>Service categories are proposed from the project brief. The facility must confirm each service and its current availability before publication.</DraftNotice></div>
  </main>;
}

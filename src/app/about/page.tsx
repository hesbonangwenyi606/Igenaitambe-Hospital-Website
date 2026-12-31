import type { Metadata } from "next";
import { DraftNotice, PageHeading } from "@/components/site-frame";
import { ImpactSection } from "@/components/impact-stats";

export const metadata: Metadata = {
  title: "About us | Igena-Itambe Hospital",
  description: "Learn about Igena-Itambe Hospital, its community, purpose and healthcare team in Bosamaro, Nyamira County.",
};

const values = [
  ["01", "Respect", "Treating every person with dignity, kindness and consideration."],
  ["02", "Compassion", "Understanding people’s needs and responding with care."],
  ["03", "Integrity", "Promoting honesty, responsibility and professionalism."],
  ["04", "Accountability", "Taking responsibility for our work and commitments."],
  ["05", "Community", "Recognising the importance of working together to support community wellbeing."],
];

export default function AboutPage() {
  return <main id="main" className="inner-page">
    <PageHeading eyebrow="ABOUT US" title="Care rooted in" accent="community." intro="Igena-Itambe Hospital is recognised as a trusted provider of healthcare services in Nyamira. This hospital serves Bosamaro in West Mugirango Constituency, providing accessible and reliable medical attention to individuals and families." />
    <ImpactSection withWave={false} />

    <section className="wrap about-intro-copy">
      <div className="section-kicker">OUR COMMITMENT <span>01 / 07</span></div>
      <div><h2>Information that helps build healthier communities.</h2><p>Igena-Itambe Hospital works to ensure that individuals and families in Nyamira can access essential healthcare services. The hospital plays an important role in the local healthcare network, offering treatments and preventive care to meet community needs.</p><p>Through this website, we aim to make information about our facility, healthcare services, team and community activities easier to access.</p></div>
    </section>

    <section className="about-story-band"><div className="wrap about-story-inner"><div><p className="eyebrow"><span className="eyebrow-line" /> OUR STORY</p><h2>A local facility<br />serving its <em>community.</em></h2></div><div><p>Igena-Itambe Hospital serves Bosamaro and surrounding areas as part of the local healthcare network.</p><p>The hospital provides a local point of access to essential healthcare and preventive care for individuals and families.</p><p>The facility plays a vital role in the community’s healthcare ecosystem, supporting access to reliable medical attention close to home.</p><p className="draft-inline">The facility’s establishment history and key milestones will be added following confirmation by management.</p></div></div></section>

    <section className="wrap about-purpose"><div className="section-kicker">OUR PURPOSE <span>02 / 07</span></div><div><p className="eyebrow"><span className="eyebrow-line" /> GUIDED BY CARE AND COMMITMENT</p><h2>What we work<br />towards <em>together.</em></h2><div className="purpose-grid"><article><span>OUR MISSION · PROPOSED</span><p>To support the health and wellbeing of our community through respectful, accessible and reliable healthcare.</p></article><article><span>OUR VISION · PROPOSED</span><p>A healthier community where everyone can access quality primary healthcare close to home.</p></article></div><p className="draft-inline">These statements are proposed and subject to official management approval.</p></div></section>

    <section className="about-values-band"><div className="wrap"><div className="values-heading"><div><p className="eyebrow light-eyebrow">OUR CORE VALUES</p><h2>What guides<br />our <em>approach.</em></h2></div><p>These proposed values describe the way we aim to support individuals, families and our community.</p></div><div className="about-values-grid">{values.map(([number, title, description]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div><p className="about-values-note">Core values are proposed pending management approval.</p></div></section>

    <section className="wrap about-team-section"><div className="section-kicker">OUR HEALTHCARE TEAM <span>04 / 07</span></div><div><p className="eyebrow"><span className="eyebrow-line" /> PEOPLE AT THE HEART OF COMMUNITY HEALTHCARE</p><h2>People committed<br />to serving <em>others.</em></h2><p>Healthcare depends on people who are committed to serving others. Our team includes healthcare and support personnel who contribute to the day-to-day operations of the facility.</p><p>This section will introduce the facility in-charge and other approved staff members, highlighting their roles and contributions.</p><a className="text-link" href="/team">Visit the team page</a></div></section>

    <section className="about-community-band"><div className="wrap about-community-inner"><div className="section-kicker">OUR COMMUNITY <span>05 / 07</span></div><div><p className="eyebrow"><span className="eyebrow-line" /> PROUD TO SERVE BOSAMARO</p><h2>Connected to the<br />wellbeing of our <em>community.</em></h2><p>Located in Bosamaro, West Mugirango Constituency, Nyamira County, Igena-Itambe Hospital serves the health and wellbeing of the surrounding community.</p><p>The hospital works to make essential healthcare accessible to local residents and recognises the importance of preventive health awareness and community participation.</p></div></div></section>

    <section className="wrap about-website-section"><div className="section-kicker">ABOUT THIS WEBSITE <span>06 / 07</span></div><div><h2>Healthcare information<br />you can <em>trust.</em></h2><p>Through this website, visitors can find information about:</p><ul><li>The facility and its background.</li><li>Available healthcare services.</li><li>Healthcare personnel.</li><li>Public health information.</li><li>Community activities and announcements.</li><li>Official contact and location details.</li></ul><p>Facility-specific information is published after verification and management approval. Service availability should be confirmed with the facility before travelling.</p></div></section>

    <section className="about-visit-band"><div className="wrap about-visit-inner"><div><p className="eyebrow light-eyebrow">VISIT OUR FACILITY</p><h2>Find us in Bosamaro,<br /><em>Nyamira County.</em></h2></div><div><p>For information about the facility, available services and directions, visit our contact page.</p><strong>Igena-Itambe Hospital</strong><span>Bosamaro, Nyamira County, Kenya</span><a className="button button-light" href="/contact">View contact information</a></div></div></section>

    <div className="wrap about-final-note"><DraftNotice>Facility management should approve proposed purpose statements and values, and confirm establishment history and communities served before publication.</DraftNotice></div>
  </main>;
}

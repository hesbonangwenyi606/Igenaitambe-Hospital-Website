import type { Metadata } from "next";
import { DraftNotice, PageHeading } from "@/components/site-frame";

export const metadata: Metadata = { title: "Health information | Igena-Itambe Hospital", description: "Community health education topics from Igena-Itambe Hospital. Content is pending clinical review." };
const topics = [
  ["01", "Preventive healthcare", "Information on prevention and routine care will be provided after review by qualified healthcare personnel."],
  ["02", "Maternal and child health", "Reviewed resources for families will be added here when approved by the facility."],
  ["03", "Nutrition", "Practical nutrition information will be published after clinical review."],
  ["04", "Hygiene and sanitation", "Community information on hygiene and sanitation will be shared when verified."],
  ["05", "Immunisation awareness", "Current, reviewed information about immunisation will be added by the facility team."],
  ["06", "Disease prevention", "Locally relevant prevention resources will be shared after review by qualified personnel."],
];

export default function HealthInformationPage() {
  return <main id="main" className="inner-page"><PageHeading eyebrow="LEARN AND STAY WELL" title="Health information for" accent="everyday life." intro="We are preparing practical health education for individuals and families in our community. Every article on this page will be reviewed by qualified healthcare personnel before publication." />
    <section className="wrap health-library">{topics.map(([number, title, text]) => <article key={number}><span>{number}</span><div><p className="library-label">COMMUNITY HEALTH TOPIC</p><h2>{title}</h2><p>{text}</p></div><b aria-label="Content pending review">PENDING REVIEW</b></article>)}</section>
    <section className="health-disclaimer"><div className="wrap"><span aria-hidden="true">i</span><div><strong>For your health and safety</strong><p>Information on this website is for general education. It will not replace advice or care from a qualified health professional. If you need urgent help, contact local emergency services or go to an appropriate health facility.</p></div></div></section>
    <div className="wrap"><DraftNotice>Health education content is not yet published. Each item needs review by qualified healthcare personnel before it is made available.</DraftNotice></div>
  </main>;
}

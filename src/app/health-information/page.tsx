import type { Metadata } from "next";
import { PageHeading } from "@/components/site-frame";

export const metadata: Metadata = { title: "Health information | Igena-Itambe Hospital", description: "Simple community health information from Igena-Itambe Hospital." };
const topics = [
  ["01", "Preventive healthcare", "Regular check-ups can help find health problems early. Ask a health professional which checks are right for you."],
  ["02", "Maternal and child health", "Antenatal visits help check the health of parent and baby. Keep your child’s clinic visits and growth checks up to date."],
  ["03", "Nutrition", "Choose a variety of foods when possible, including vegetables, fruit, beans and whole grains. Drink safe water."],
  ["04", "Hygiene and sanitation", "Wash hands with soap and safe water, especially before preparing food and after using the toilet. Use and store water safely."],
  ["05", "Immunisation awareness", "Vaccines help protect children and adults from serious diseases. Ask a health worker about vaccines due for you or your child."],
  ["06", "Disease prevention", "Cover coughs, keep shared spaces clean, and seek advice from a health worker when you feel unwell or have concerns."],
];

export default function HealthInformationPage() {
  return <main id="main" className="inner-page"><PageHeading eyebrow="LEARN AND STAY WELL" title="Health information for" accent="everyday life." intro="Simple health information for you and your family. For personal advice, speak with a qualified health professional." />
    <section className="wrap health-library">{topics.map(([number, title, text]) => <article key={number}><span>{number}</span><div><p className="library-label">COMMUNITY HEALTH TOPIC</p><h2>{title}</h2><p>{text}</p></div></article>)}</section>
    <section className="health-disclaimer"><div className="wrap"><span aria-hidden="true">i</span><div><strong>For your health and safety</strong><p>Information on this website is for general education. It will not replace advice or care from a qualified health professional. If you need urgent help, contact local emergency services or go to an appropriate health facility.</p></div></div></section>
  </main>;
}

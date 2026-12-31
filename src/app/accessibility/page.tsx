import type { Metadata } from "next";
import { DraftNotice, PageHeading } from "@/components/site-frame";

export const metadata: Metadata = { title: "Accessibility | Igena-Itambe Hospital", description: "Accessibility information for the Igena-Itambe Hospital website." };

export default function AccessibilityPage() {
  return <main id="main" className="inner-page"><PageHeading eyebrow="ACCESS FOR EVERYONE" title="Accessibility is" accent="important." intro="We want this website to be clear and usable for as many people as possible, on different devices and with different ways of navigating." />
    <section className="wrap policy-content"><p className="policy-updated">WE ARE WORKING TO MAKE THIS WEBSITE ACCESSIBLE</p><h2>What we aim to provide</h2><ul><li>Clear headings and meaningful page structure.</li><li>Navigation that can be used with a keyboard.</li><li>Readable text, visible focus indicators and strong colour contrast.</li><li>Layouts that adapt to phones, tablets and desktop screens.</li><li>Text alternatives for informative images when images are added.</li><li>Reduced motion when a visitor’s device requests it.</li></ul><h2>Help us improve</h2><p>If you have difficulty using any part of this website, please let the facility know so the issue can be addressed. Verified accessibility contact details will be published here when available.</p><h2>Ongoing review</h2><p>This website is still being developed. Accessibility checks should be completed across the final content, devices and assistive technologies before launch.</p><DraftNotice>Accessibility contact details and the final review statement need to be confirmed before publication.</DraftNotice></section>
  </main>;
}

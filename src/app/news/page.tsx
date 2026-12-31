import type { Metadata } from "next";
import { DraftNotice, PageHeading } from "@/components/site-frame";

export const metadata: Metadata = { title: "News and updates | Igena-Itambe Hospital", description: "Public announcements and community updates from Igena-Itambe Hospital." };

export default function NewsPage() {
  return <main id="main" className="inner-page"><PageHeading eyebrow="FROM THE FACILITY" title="News &" accent="updates." intro="This is the place for confirmed facility notices, health campaigns, outreach activities and other public information for the community." />
    <section className="wrap news-empty"><div className="news-empty-mark" aria-hidden="true">✳</div><span className="update-tag">PUBLIC INFORMATION</span><h2>Announcements will<br />appear here.</h2><p>There are no verified announcements to share at this time. Check back for updates approved by the facility.</p><a className="text-link" href="/health-information">Browse health information</a></section>
    <section className="news-topics"><div className="wrap"><p className="eyebrow"><span className="eyebrow-line" /> WHAT YOU’LL FIND HERE</p><div className="news-topic-grid"><article><span>01</span><h3>Facility notices</h3><p>Verified information about public-facing operations and services.</p></article><article><span>02</span><h3>Community activities</h3><p>Confirmed health campaigns and outreach announcements.</p></article><article><span>03</span><h3>Health awareness</h3><p>Public education notices reviewed by qualified personnel.</p></article></div></div></section>
    <div className="wrap"><DraftNotice>No sample announcements are shown. News items will be added after facility approval.</DraftNotice></div>
  </main>;
}

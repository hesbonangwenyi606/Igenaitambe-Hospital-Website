import type { Metadata } from "next";
import { DraftNotice, PageHeading } from "@/components/site-frame";

export const metadata: Metadata = { title: "Our team | Igena-Itambe Hospital", description: "Meet the approved healthcare team at Igena-Itambe Hospital." };

export default function TeamPage() {
  return <main id="main" className="inner-page"><PageHeading eyebrow="THE PEOPLE BEHIND YOUR CARE" title="Our team, here for" accent="the community." intro="The people who care for our community deserve to be introduced with accuracy and respect. Approved staff profiles will be added here when names, roles, biographies and consent have been confirmed." />
    <section className="wrap team-empty"><div className="team-emblem" aria-hidden="true"><span>+</span></div><p className="eyebrow">PROFILES IN PREPARATION</p><h2>Meet the team<br /><em>soon.</em></h2><p>Facility management is preparing the approved team directory. No staff profiles or photographs are published until the details and permissions are confirmed.</p><a className="text-link" href="/about">Learn about the facility</a></section>
    <section className="team-roles"><div className="wrap"><p className="eyebrow"><span className="eyebrow-line" /> TEAM DIRECTORY</p><h2>Care takes a <em>team.</em></h2><div className="role-list"><div><span>01</span><strong>Facility in-charge</strong><small>Profile pending approval</small></div><div><span>02</span><strong>Clinical team</strong><small>Roles and profiles pending confirmation</small></div><div><span>03</span><strong>Nursing team</strong><small>Roles and profiles pending confirmation</small></div><div><span>04</span><strong>Support team</strong><small>Roles and profiles pending confirmation</small></div></div></div></section>
    <div className="wrap"><DraftNotice>Staff names, roles, biographies and photographs require management approval and individual consent before publication.</DraftNotice></div>
  </main>;
}

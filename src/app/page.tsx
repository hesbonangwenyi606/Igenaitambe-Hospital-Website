import { FacilityMap } from "@/components/site-frame";
import { ImpactSection } from "@/components/impact-stats";

const HeartIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 48 48" className="service-icon">
    <path d="M24 39S7 29 7 17.5C7 11.7 14.2 8 19 12.1l5 4.2 5-4.2c4.8-4.1 12-.4 12 5.4C41 29 24 39 24 39Z" />
    <path d="M12 24h8l3-6 5 12 3-6h5" />
  </svg>
);

const ShieldIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 48 48" className="service-icon">
    <path d="M24 5 39 11v11c0 10-6.5 17-15 21C15.5 39 9 32 9 22V11l15-6Z" />
    <path d="M24 15v15m-7.5-7.5h15" />
  </svg>
);

const PeopleIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 48 48" className="service-icon">
    <circle cx="24" cy="17" r="7" />
    <path d="M10 39c0-7 6-12 14-12s14 5 14 12M9 18a6 6 0 0 0 0 12m30-12a6 6 0 0 1 0 12M4 38c0-4 2-7 6-8m28 0c4 1 6 4 6 8" />
  </svg>
);

const services = [
  { icon: <HeartIcon />, title: "Outpatient care", text: "Support for everyday health needs, subject to confirmation of available services." },
  { icon: <ShieldIcon />, title: "Preventive health", text: "Guidance and prevention programmes for individuals and families." },
  { icon: <PeopleIcon />, title: "Community health", text: "Health information and community activities, as announced by the facility." },
];

const topics = [
  { category: "Everyday wellbeing", title: "Small steps towards a healthier home", color: "topic-sun", mark: "01" },
  { category: "Prevention", title: "Making preventive care part of your routine", color: "topic-green", mark: "02" },
  { category: "Family health", title: "Where to find trusted health information", color: "topic-blue", mark: "03" },
];

export default function Home() {
  return (
    <>
      <main id="main">
        <section className="hero wrap" id="top">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> YOUR COMMUNITY HEALTH FACILITY</p>
            <h1>Quality healthcare,<br /><em>closer to home.</em></h1>
            <p className="hero-lede">Igena-Itambe Hospital is dedicated to promoting the health and wellbeing of individuals, families and communities in Bosamaro and the surrounding areas. We aim to provide accessible, reliable and compassionate primary healthcare while supporting disease prevention, health education and healthier living.</p>
            <p className="hero-tagline">Caring for our community. Supporting healthier lives.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#services">Explore our services</a>
              <a className="text-link" href="#about">Get to know us</a>
            </div>
            <div className="hero-note"><span className="note-dot" /> Serving Bosamaro and surrounding communities <span className="note-divider">·</span> Nyamira County</div>
          </div>
          <div className="hero-art" role="img" aria-label="Illustration of a welcoming community health facility">
            <div className="art-sun" />
            <div className="art-hill art-hill-back" />
            <div className="art-hill art-hill-front" />
            <div className="art-building">
              <div className="building-roof" />
              <div className="building-body">
                <div className="building-sign"><span className="sign-cross">+</span><span>COMMUNITY<br />HEALTH</span></div>
                <div className="building-window window-one" /><div className="building-window window-two" />
                <div className="building-door" />
              </div>
              <div className="building-base" />
            </div>
            <div className="art-tree tree-left"><i /><b /><b /><b /></div>
            <div className="art-tree tree-right"><i /><b /><b /><b /></div>
            <div className="art-path" />
            <div className="art-caption"><span className="caption-symbol">✳</span><span>Care for every<br />part of our community.</span></div>
            <div className="art-label">BOSAMARO <span>·</span> NYAMIRA COUNTY</div>
          </div>
        </section>

        <ImpactSection />

        <section className="intro-band" id="about">
          <div className="wrap intro-inner">
            <p className="eyebrow light-eyebrow">A PLACE FOR YOUR HEALTH</p>
            <div className="intro-content">
              <h2>Care that starts<br />with <em>community.</em></h2>
              <div className="intro-text">
                <p>We believe good health begins with care that is welcoming, understandable and close to the people who need it.</p>
                <p>Our team is committed to serving Bosamaro with respect and compassion. We look forward to sharing verified information about the facility, its services and community health activities here.</p>
                <a className="text-link light-link" href="#contact">A little more about us</a>
              </div>
            </div>
            <div className="intro-values" aria-label="Our commitments">
              <div><span>01</span><strong>Care with respect</strong></div>
              <div><span>02</span><strong>Here for our community</strong></div>
              <div><span>03</span><strong>Health information you can trust</strong></div>
            </div>
          </div>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="wrap">
            <div className="section-heading">
              <div><p className="eyebrow"><span className="eyebrow-line" /> HOW WE CAN HELP</p><h2>Health services,<br /><em>with you in mind.</em></h2></div>
              <div className="heading-aside"><p>Explore some of the areas of care we plan to share information about. Please contact the facility to confirm currently available services.</p><a className="text-link" href="#contact">Ask about services</a></div>
            </div>
            <div className="service-grid">
              {services.map((service, i) => <article className="service-card" key={service.title}>
                <div className="service-top"><span className="service-number">0{i + 1}</span>{service.icon}</div>
                <h3>{service.title}</h3><p>{service.text}</p>
                <a href="#contact" aria-label={`Ask the facility about ${service.title}`}><span>Learn more</span></a>
              </article>)}
            </div>
            <p className="verification-note"><span aria-hidden="true">i</span> Service descriptions are provisional and must be confirmed by facility management before publication.</p>
          </div>
        </section>

        <section className="updates-section" id="updates">
          <div className="wrap updates-inner">
            <div className="updates-intro"><p className="eyebrow light-eyebrow">FROM THE FACILITY</p><h2>News &amp; <em>updates.</em></h2><p>Find public announcements and community updates from Igena-Itambe Hospital.</p><a className="button button-light" href="#contact">Get in touch</a></div>
            <article className="update-feature">
              <div className="update-art" aria-hidden="true"><div className="update-ring ring-one" /><div className="update-ring ring-two" /><span className="update-cross">+</span><span className="update-art-copy">HEALTH<br />FOR EVERY<br />GENERATION</span></div>
              <div className="update-copy"><span className="update-tag">FACILITY NOTICE</span><h3>Updates will be shared here.</h3><p>Check back for verified announcements, health campaigns and community outreach information.</p><span className="update-date">Announcements coming soon</span></div>
            </article>
            <div className="updates-pagination" aria-hidden="true"><span>01</span><i /><span>01</span></div>
          </div>
        </section>

        <section className="health-section section-pad" id="health-info">
          <div className="wrap">
            <div className="section-heading health-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> KNOWLEDGE IS HEALTH</p><h2>Helpful reads for<br /><em>everyday wellbeing.</em></h2></div><div className="heading-aside"><p>Clear, practical health information can help you make informed choices for yourself and your family.</p><a className="text-link" href="#health-info">Browse health information</a></div></div>
            <div className="topic-grid">{topics.map(topic => <article className="topic-card" key={topic.mark}><div className={`topic-art ${topic.color}`}><span className="topic-number">{topic.mark}</span><span className="topic-shape" aria-hidden="true" /></div><div className="topic-copy"><p>{topic.category}</p><h3>{topic.title}</h3><a href="#health-info">Learn more</a></div></article>)}</div>
            <p className="verification-note health-note"><span aria-hidden="true">i</span> Health education content will be added after review by qualified healthcare personnel.</p>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="wrap contact-inner">
            <div className="contact-copy"><p className="eyebrow light-eyebrow">WE’RE HERE TO HELP</p><h2>Come say <em>hello.</em></h2><p>For current service information, please check with facility staff before travelling.</p><div className="contact-detail"><span className="detail-icon">⌖</span><div><span>FIND US</span><strong>Bosamaro, West Mugirango Constituency</strong><small>Nyamira County, Kenya · Exact directions pending</small></div></div><div className="contact-detail"><span className="detail-icon">◷</span><div><span>OPERATING HOURS</span><strong>Monday–Friday · 8:00 a.m.–5:00 p.m.</strong><small>Saturday · 9:00 a.m.–1:30 p.m.</small></div></div><div className="contact-detail"><span className="detail-icon">✆</span><div><span>PHONE</span><a className="contact-value-link" href="tel:+254722514540">+254 722 514 540</a></div></div><div className="contact-detail"><span className="detail-icon">✉</span><div><span>EMAIL</span><a className="contact-value-link" href="mailto:talktous@igenaitambe.com">talktous@igenaitambe.com</a></div></div></div>
            <FacilityMap />
          </div>
        </section>
      </main>

    </>
  );
}


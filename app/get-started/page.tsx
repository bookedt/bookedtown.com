import { Globe, MapPin, PhoneMissed, Star, Check, ArrowRight } from "lucide-react";
import AuditForm from "../../components/AuditForm";
import VslPlayer from "../../components/VslPlayer";
import VideoGrid from "../../components/VideoGrid";
import { VIDEOS } from "../../lib/videos";
import { Faq } from "../../components/Bits";

export const metadata = {
  title: "More booked jobs for contractors, $297 a month",
  description: "Website, Google Business Profile, monthly SEO and missed-call text-back for US contractors. Book a free call.",
  alternates: { canonical: "/get-started" },
  robots: { index: false, follow: true },
};

const PARTS = [
  { Icon: Globe, t: "A website that asks for the job", d: "15-20 pages, one for every service and town, with tap-to-call on each." },
  { Icon: MapPin, t: "A Google profile that stays active", d: "Four posts a month, new photos, and every review answered within 2 business days." },
  { Icon: PhoneMissed, t: "No more lost missed calls", d: "Callers you can\u2019t answer get a text from you within seconds." },
  { Icon: Star, t: "Reviews and follow-up", d: "Every finished job gets a review request. New and past customers get followed up." },
];

const STEPS = [
  { d: "Day 0", t: "You sign up", p: "A short form about your business, services and towns." },
  { d: "Day 1-3", t: "We build", p: "Kickoff call, your Google profile, and review requests to past customers." },
  { d: "Day 7", t: "You\u2019re live", p: "Site live, app on your phone, first Google post published." },
];

const INCLUDED = [
  "15-20 page website", "Google Business Profile management", "Monthly SEO: 2 articles and 1 new page",
  "Missed-call text-back", "Review requests and follow-up", "Mobile app and monthly report",
];

const FAQ = [
  { q: "What does it cost?", a: "$297 a month, month to month. Any one-time setup fee is confirmed on your call, before you decide." },
  { q: "How fast is the site live?", a: "In 7 business days, once we have your details." },
  { q: "Do you guarantee leads?", a: "No. Nobody honest can. We promise the work, done on time and reported every month." },
  { q: "Who owns the domain and reviews?", a: "You do. Your domain, Google profile, reviews and contacts stay yours." },
  { q: "What happens on the free call?", a: "We look at your Google profile and website with you, show where competitors in your town are ahead, and tell you what we would change." },
];

function Cta({ children = "Book my free call" }: { children?: React.ReactNode }) {
  return <a className="btn lx-cta" href="#audit">{children} <ArrowRight size={19} aria-hidden="true" /></a>;
}

export default function GetStarted() {
  return (
    <div className="lx">
      <section className="lx-hero">
        <div className="wrap lx-center">
          <p className="lx-pill">For US contractors and home service businesses</p>
          <h1>Get more calls from Google, and <span>stop losing the ones you miss.</span></h1>
          <p className="lx-sub">Website, Google profile, SEO and follow-up, done for you for <b>$297 a month</b>.</p>
          <VslPlayer />
          <div className="lx-under">
            <Cta />
            <ul>
              <li><Check size={16} aria-hidden="true" /> Free strategy call</li>
              <li><Check size={16} aria-hidden="true" /> No long-term contract</li>
              <li><Check size={16} aria-hidden="true" /> Live in 7 business days</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="audit" className="lx-audit">
        <div className="wrap lx-audit-in">
          <div>
            <h2>See where your next jobs are going.</h2>
            <p className="lead" style={{ marginTop: 18 }}>Of 132,653 US general contractors with a Google profile:</p>
            <div className="lx-stats">
              <div><strong>48%</strong><span>have fewer than 10 reviews</span></div>
              <div><strong>38%</strong><span>have no website</span></div>
            </div>
            <p className="note">Our own research, October 2026. On your free call we show where you stand in your town.</p>
          </div>
          <div className="lx-form">
            <h3>Book your free call</h3>
            <p>Step 1 of 2: your details. Next you pick a time.</p>
            <AuditForm />
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h2 className="lx-h">Everything that gets you the call, and the job</h2>
          <div className="lx-grid">
            {PARTS.map(({ Icon, t, d }) => (
              <div className="lx-card" key={t}>
                <span className="lx-ic"><Icon size={24} aria-hidden="true" /></span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="wrap">
          <h2 className="lx-h">Live in about a week</h2>
          <ol className="lx-steps">
            {STEPS.map((s) => (
              <li key={s.d}><span>{s.d}</span><h3>{s.t}</h3><p>{s.p}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h2 className="lx-h">Hear it from our team&rsquo;s clients</h2>
          <p className="lead lx-lead">Clients of Code Nova HQ, the team that builds every Booked Town site.</p>
          <VideoGrid videos={VIDEOS} />
        </div>
      </section>

      <section className="lx-offer">
        <div className="wrap lx-offer-in">
          <div>
            <h2>One plan. Everything included.</h2>
            <ul>
              {INCLUDED.map((i) => <li key={i}><Check size={18} aria-hidden="true" /> {i}</li>)}
            </ul>
          </div>
          <div className="lx-price">
            <strong>$297</strong>
            <span>a month, no long-term contract</span>
            <Cta />
          </div>
        </div>
      </section>

      <Faq items={FAQ} title="Questions contractors ask" />

      <section className="final">
        <div className="wrap">
          <h2>Ready to stop losing calls?</h2>
          <p className="lead">Book a free call and we&rsquo;ll go through your Google profile and website with you.</p>
          <Cta />
        </div>
      </section>

      <div className="lx-sticky"><Cta /></div>
    </div>
  );
}

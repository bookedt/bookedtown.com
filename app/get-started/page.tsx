import AuditForm from "../../components/AuditForm";
import TestimonialStrip from "../../components/TestimonialStrip";
import { Faq } from "../../components/Bits";

export const metadata = {
  title: "More booked jobs for contractors, $297 a month",
  description: "Website, Google Business Profile, monthly SEO and missed-call text-back for US contractors. Get a free audit.",
  alternates: { canonical: "/get-started" },
  robots: { index: false, follow: true },
};

const PARTS = [
  { t: "A website that asks for the job", d: "15-20 pages, one for every service and town, with tap-to-call on each." },
  { t: "A Google profile that stays active", d: "Four posts a month, new photos, and every review answered within 2 business days." },
  { t: "No more lost missed calls", d: "Callers you can\u2019t answer get a text within seconds." },
  { t: "Reviews and follow-up", d: "Every finished job gets a review request. New and past customers get followed up." },
];

const FAQ = [
  { q: "What does it cost?", a: "$297 a month, month to month. Any one-time setup fee is confirmed on your call, before you decide." },
  { q: "How fast is the site live?", a: "In 7 business days, once we have your details." },
  { q: "Do you guarantee leads?", a: "No. Nobody honest can. We promise the work, done on time and reported every month." },
  { q: "Who owns the domain and reviews?", a: "You do. Your domain, Google profile, reviews and contacts stay yours." },
  { q: "What is the free audit?", a: "We look at your Google profile and website, show you where competitors in your town are ahead, and tell you what we would change." },
];

export default function GetStarted() {
  return (
    <div className="ld">
      <section className="ld-top">
        <div className="ld-narrow">
          <p className="ld-for">For US contractors and home service businesses</p>
          <h1>Get more calls from Google, and stop losing the ones you miss.</h1>
          <p className="ld-sub">Website, Google profile, SEO and follow-up, done for you for <b>$297 a month</b>.</p>

          <p className="ld-step"><span>1</span> Watch how it works (2 minutes)</p>
          <video className="ld-video" controls playsInline preload="none" poster="/vsl/poster.jpg" src="/vsl/booked-town-vsl.mp4" />

          <div id="audit" className="ld-card">
            <p className="ld-step"><span>2</span> Get your free audit</p>
            <AuditForm />
          </div>
        </div>
      </section>

      <section className="ld-parts">
        <div className="wrap">
          <h2>What you get</h2>
          <div className="ld-grid">
            {PARTS.map((p) => (
              <div key={p.t}><h3>{p.t}</h3><p>{p.d}</p></div>
            ))}
          </div>
          <p className="ld-price"><strong>$297</strong> a month. No long-term contract.</p>
          <div className="ld-center"><a className="btn" href="#audit">Get my free audit</a></div>
        </div>
      </section>

      <TestimonialStrip />

      <Faq items={FAQ} title="Questions" />
    </div>
  );
}

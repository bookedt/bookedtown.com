import Link from "next/link";
import { TESTIMONIALS } from "../../lib/testimonials";
import { PageHero, CtaBand } from "../../components/Bits";
import VideoGrid from "../../components/VideoGrid";
import { VIDEOS } from "../../lib/videos";

export const metadata = {
  title: "Testimonials",
  description: "Reviews from clients of Code Nova HQ, the team that builds Booked Town sites.",
  alternates: { canonical: "/testimonials" },
};

export default function Testimonials() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/testimonials", label: "Testimonials" }]}
        title={<>What clients say about <span className="hl">the team that builds your site.</span></>}
        lead="Booked Town is new, so these reviews are from clients of Code Nova HQ, the team that designs and builds every Booked Town site."
      />
      <section style={{ paddingTop: 24 }}>
        <div className="wrap">
          <h2>Video reviews</h2>
          <p className="lead" style={{ marginTop: 18 }}>{VIDEOS.length} clients of our team, on camera.</p>
          <VideoGrid videos={VIDEOS} />
        </div>
      </section>
      <section className="alt">
        <div className="wrap">
          <h2>In their words</h2>
          <div className="grid g2">
            {TESTIMONIALS.map((t) => (
              <figure className="card quote" key={t.name}>
                <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption>
                  <b>{t.name}</b>
                  <span>{t.context}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="note" style={{ marginTop: 26, maxWidth: 720 }}>
            These are clients of Code Nova HQ, the team that builds Booked Town sites. They speak about our team&rsquo;s work, not about Booked Town&rsquo;s monthly plan.
          </p>
        </div>
      </section>
      <section>
        <div className="wrap">
          <h2>Video reviews from our clients</h2>
          <p className="lead" style={{ marginTop: 18 }}>Hear it straight from the people we work with. Worked with us? <Link href="/leave-a-review">Leave a review</Link>.</p>
          <iframe
            src="https://reputationhub.site/reputation/video-collectors/widget/6b1206716dee61a90999ce75?locationId=YUGl5f8NiWsV1Sbbc227"
            title="Client video reviews"
            loading="lazy"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            style={{ width: "100%", minHeight: 520, border: 0, marginTop: 24 }}
          />
        </div>
      </section>
      <CtaBand title="Be one of our first Booked Town clients" text="Book a free strategy call and we will show you what the system would look like for your business." />
    </>
  );
}


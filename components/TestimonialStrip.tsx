import Link from "next/link";
import { TESTIMONIALS } from "../lib/testimonials";
import { VIDEOS } from "../lib/videos";
import VideoGrid from "./VideoGrid";

export default function TestimonialStrip() {
  return (
    <section id="reviews" className="alt">
      <div className="wrap">
        <h2>Built by a team clients trust.</h2>
        <p className="lead" style={{ marginTop: 18 }}>Clients of Code Nova HQ, the team that builds every Booked Town site.</p>
        <VideoGrid videos={VIDEOS} />
        <div className="grid g2">
          {TESTIMONIALS.map((t) => (
            <figure className="card quote" key={t.name}>
              <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption><b>{t.name}</b><span>{t.context}</span></figcaption>
            </figure>
          ))}
        </div>
        <div className="center"><Link className="btn ghost" href="/testimonials">Read more reviews &rarr;</Link></div>
      </div>
    </section>
  );
}

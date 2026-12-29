import Link from "next/link";
import { VIDEOS } from "../lib/videos";
import VideoGrid from "./VideoGrid";

export default function TestimonialStrip() {
  return (
    <section id="reviews" className="alt">
      <div className="wrap">
        <h2>Built by a team clients trust.</h2>
        <p className="lead" style={{ marginTop: 18 }}>Clients of Code Nova HQ, the team that builds every Booked Town site.</p>
        <VideoGrid videos={VIDEOS} />
        <div className="center"><Link className="btn ghost" href="/testimonials">See all reviews &rarr;</Link></div>
      </div>
    </section>
  );
}

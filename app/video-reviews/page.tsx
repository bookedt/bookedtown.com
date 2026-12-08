import Link from "next/link";

export const metadata = {
  title: "Video reviews",
  alternates: { canonical: "/video-reviews" },
};

export default function VideoReviews() {
  return (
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
  );
}

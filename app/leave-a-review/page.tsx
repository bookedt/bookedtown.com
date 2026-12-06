import { PageHero } from "../../components/Bits";

export const metadata = {
  title: "Leave a review",
  description: "Share your experience with Booked Town. Record or submit a short video review.",
  alternates: { canonical: "/leave-a-review" },
};

export default function LeaveAReview() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/leave-a-review", label: "Leave a review" }]}
        title={<>Leave us <span className="hl">a review.</span></>}
        lead="Worked with us? A short video review takes about a minute and helps other contractors know what to expect."
      />
      <section style={{ paddingTop: 24 }}>
        <div className="wrap">
          <iframe
            src="https://reputationhub.site/reputation/video-collectors/widget/6b1206716dee61a90999ce75?locationId=YUGl5f8NiWsV1Sbbc227"
            title="Leave a video review"
            loading="lazy"
            allow="camera; microphone; autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            style={{ width: "100%", minHeight: 640, border: 0 }}
          />
        </div>
      </section>
    </>
  );
}

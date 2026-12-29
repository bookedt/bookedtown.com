import TestimonialStrip from "../../../components/TestimonialStrip";

export const metadata = {
  title: "Thank you",
  robots: { index: false, follow: false },
};

export default function ThankYou() {
  return (
    <div className="ld">
      <section className="ld-top">
        <div className="ld-narrow">
          <p className="ld-for">Request received</p>
          <h1>Thank you. We&rsquo;ll call you.</h1>
          <p className="ld-sub">No need to book anything. Our team will contact you on the number you gave.</p>
          <ol className="ld-next">
            <li><b>We look at your Google profile and website.</b></li>
            <li><b>We call you</b> and show you what we found.</li>
            <li><b>You decide.</b> No contract, no pressure.</li>
          </ol>
          <p className="ld-step"><span>&#9654;</span> While you wait, see how it works</p>
          <video className="ld-video" controls playsInline preload="none" poster="/vsl/poster.jpg" src="/vsl/booked-town-vsl.mp4" />
        </div>
      </section>
      <TestimonialStrip />
    </div>
  );
}

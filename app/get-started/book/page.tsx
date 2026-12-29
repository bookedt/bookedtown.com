import { BOOKING_URL } from "../../../lib/config";

export const metadata = { title: "Pick a time", robots: { index: false, follow: false } };

export default function Book() {
  return (
    <div className="ld">
      <section className="ld-top">
        <div className="ld-narrow">
          <p className="ld-for">Step 2 of 2</p>
          <h1>Pick a time for your free call.</h1>
          {BOOKING_URL ? (
            <>
              <p className="ld-sub">Choose the slot that suits you. It takes a few seconds.</p>
              <iframe src={BOOKING_URL} title="Choose a time for your call" style={{ width: "100%", minHeight: 820, border: 0 }} />
            </>
          ) : (
            <p className="ld-sub">Online booking isn&rsquo;t switched on yet. Please check back soon.</p>
          )}
        </div>
      </section>
    </div>
  );
}

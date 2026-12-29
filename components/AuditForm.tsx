"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { BOOKING_URL, LEAD_ENDPOINT } from "../lib/config";

const TRADES = [
  "Roofing", "HVAC", "Plumbing", "Electrical", "Painting", "Flooring", "Remodeling", "General contractor",
  "Landscaping", "Decks & patios", "Concrete", "Fencing", "Tree service", "Something else",
];

export default function AuditForm() {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "sending" | "off" | "error">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Never pretend a lead was received when there is nowhere to send it.
    if (!LEAD_ENDPOINT && !BOOKING_URL) return setState("off");
    // The calendar collects contact details itself, so booking still works without a lead endpoint.
    if (!LEAD_ENDPOINT) return router.push("/get-started/book");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setState("sending");
    try {
      const r = await fetch(LEAD_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, source: "get-started" }) });
      if (!r.ok) throw new Error("bad status");
      router.push("/get-started/book");
    } catch {
      setState("error");
    }
  }

  return (
    <form className="af" onSubmit={submit}>
      <label>Your name<input name="name" required autoComplete="name" /></label>
      <label>Mobile phone<input name="phone" type="tel" required autoComplete="tel" /></label>
      <label>Your trade
        <select name="trade" required defaultValue="">
          <option value="" disabled>Choose one</option>
          {TRADES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label>Town and state<input name="town" required placeholder="Knoxville, TN" /></label>
      <label className="af-consent">
        <input type="checkbox" name="smsConsent" value="yes" />
        <span>Text me about my request. Message and data rates may apply. Reply STOP to opt out. Consent is not a condition of purchase.</span>
      </label>
      <button className="btn" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending..." : "Next: pick a time"}</button>
      {state === "off" && <p className="af-err" role="alert">Online booking isn&rsquo;t switched on yet, so nothing was sent. Please check back soon.</p>}
      {state === "error" && <p className="af-err" role="alert">Your request didn&rsquo;t go through. Please try again.</p>}
      <p className="af-fine">See our <a href="/privacy">privacy policy</a> and <a href="/terms">terms</a>.</p>
    </form>
  );
}

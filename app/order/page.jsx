"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import "./order.css";

function clean(value, fallback = "") {
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

function OrderForm() {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const title = clean(searchParams.get("title"), "Willibabs service");
  const packageName = clean(searchParams.get("package"), "Selected package");
  const price = clean(searchParams.get("price"), "To be confirmed");
  const delivery = clean(searchParams.get("delivery"), "To be confirmed");
  const image = clean(searchParams.get("image"), "/research-gig-image.png");
  const safeImage = image.startsWith("/research-gig-image") ? image : "/research-gig-image.png";

  async function submitOrder(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setSending(true);
    setStatus("Sending your order request...");
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    payload.title = title;
    payload.package_name = packageName;
    payload.price = price;
    payload.delivery = delivery;
    try {
      const response = await fetch("/api/order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || "Your order could not be sent. Please try again.");
      form.reset();
      setStatus("Your order request has been sent. Willibabs will review it and reply with the next steps and payment instructions.");
    } catch (error) {
      setStatus(error.message || "Your order could not be sent. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return <main className="order-page">
    <section className="order-page-intro"><p className="eyebrow">Secure service request</p><h1>Complete your order request</h1><p>Confirm the selected service, share your requirements, and choose your payment preference. Willibabs will review your request before sending payment instructions.</p></section>
    <div className="order-page-layout">
      <aside className="order-summary" aria-label="Selected service summary"><img src={safeImage} alt="Selected Willibabs service" /><div><p className="order-summary-label">Selected service</p><h2>{title}</h2><dl><div><dt>Package</dt><dd>{packageName}</dd></div><div><dt>Package price</dt><dd>{price}</dd></div><div><dt>Package delivery</dt><dd>{delivery}</dd></div></dl><p className="order-summary-note">Your preferred deadline can be requested below. Willibabs will confirm whether it is possible before work begins.</p></div></aside>
      <form className="order-form" onSubmit={submitOrder}>
        <h2>Tell us what you need</h2><p className="order-form-copy">Your order details will be delivered directly to the Willibabs business team.</p>
        <div className="order-form-grid"><label>Full name<input name="name" required placeholder="Enter your full name" /></label><label>Email address<input name="email" type="email" required placeholder="name@example.com" /></label><label>Country<input name="country" required placeholder="Your country" /></label><label>Preferred deadline <span>(optional)</span><input name="preferred_deadline" type="date" /></label></div>
        <label>Project requirements<textarea name="requirements" required rows="8" placeholder="Describe your topic, document type, word count, target journal if applicable, instructions, and any specific requirements."></textarea></label>
        <fieldset><legend>Payment preference</legend><label className="order-payment-option"><input type="radio" name="payment_preference" value="International client — Payoneer invoice" defaultChecked /><span><strong>International client — Payoneer invoice</strong><small>After reviewing your order, Willibabs will send a secure Payoneer payment request to your email.</small></span></label><label className="order-payment-option"><input type="radio" name="payment_preference" value="Nigerian client — bank transfer" /><span><strong>Nigerian client — bank transfer</strong><small>After reviewing your order, Willibabs will send the bank-transfer payment instructions.</small></span></label></fieldset>
        <label className="order-agreement"><input type="checkbox" name="agreement" required /> <span>I understand that work begins only after Willibabs confirms the scope, delivery timeline, and payment instructions.</span></label>
        <button className="button primary" type="submit" disabled={sending}>{sending ? "Sending order..." : "Send order request"}</button><p className="order-status" role="status" aria-live="polite">{status}</p>
      </form>
    </div>
  </main>;
}

export default function OrderPage() {
  return <Suspense fallback={<main className="order-page"><section className="order-page-intro"><p className="eyebrow">Secure service request</p><h1>Preparing your order</h1><p>Please wait while we load your selected package.</p></section></main>}><OrderForm /></Suspense>;
}

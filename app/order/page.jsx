"use client";

import { upload } from "@vercel/blob/client";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import "./order.css";

const MAX_FILES = 8;
const MAX_FILE_SIZE = 25 * 1024 * 1024;

function clean(value, fallback = "") {
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

function formatSize(bytes) {
  if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function OrderForm() {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [files, setFiles] = useState([]);
  const title = clean(searchParams.get("title"), "Willibabs service");
  const packageName = clean(searchParams.get("package"), "Selected package");
  const price = clean(searchParams.get("price"), "To be confirmed");
  const delivery = clean(searchParams.get("delivery"), "To be confirmed");
  const image = clean(searchParams.get("image"), "/research-gig-image.png");
  const safeImage = /^\/(research|tech)-gig-image[\w.-]*$/i.test(image) ? image : "/research-gig-image.png";

  function addFiles(fileList) {
    const incoming = Array.from(fileList || []);
    setFiles((current) => {
      const next = [...current];
      for (const file of incoming) {
        if (file.size > MAX_FILE_SIZE) {
          setStatus(`"${file.name}" is larger than 25 MB and was not added.`);
          continue;
        }
        if (next.length >= MAX_FILES) {
          setStatus(`You can attach up to ${MAX_FILES} documents.`);
          break;
        }
        if (!next.some((item) => item.name === file.name && item.size === file.size)) {
          next.push(file);
        }
      }
      return next;
    });
  }

  async function submitOrder(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setSending(true);
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    payload.title = title;
    payload.package_name = packageName;
    payload.price = price;
    payload.delivery = delivery;
    payload.image = safeImage;
    try {
      if (files.length) {
        payload.attachments = [];
        for (let index = 0; index < files.length; index += 1) {
          setStatus(`Uploading document ${index + 1} of ${files.length}...`);
          const blob = await upload(files[index].name, files[index], {
            access: "public",
            handleUploadUrl: "/api/upload",
            onUploadProgress: (progress) => {
              const pct = Math.round(progress.percentage);
              setStatus(pct >= 98 ? `Uploading document ${index + 1} of ${files.length} — finishing up, please hold on...` : `Uploading document ${index + 1} of ${files.length} — ${pct}%`);
            }
          });
          payload.attachments.push({ url: blob.url, name: files[index].name, size: files[index].size });
        }
      }
      setStatus("Sending your order request...");
      const response = await fetch("/api/order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || "Your order could not be sent. Please try again.");
      form.reset();
      setFiles([]);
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
        <div className="order-upload">
          <span className="order-upload-label">Supporting documents <em>(optional)</em></span>
          <label
            className="order-upload-drop"
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => { event.preventDefault(); addFiles(event.dataTransfer.files); }}
          >
            <input
              type="file"
              multiple
              hidden
              onChange={(event) => { addFiles(event.target.files); event.target.value = ""; }}
            />
            <span>Click to upload or drag your files here — any document type, up to 25 MB each</span>
          </label>
          {files.length > 0 && (
            <ul className="order-upload-list">
              {files.map((file, index) => (
                <li key={`${file.name}-${index}`}>
                  <span className="order-upload-name">{file.name}</span>
                  <small>{formatSize(file.size)}</small>
                  <button type="button" onClick={() => setFiles((current) => current.filter((_, item) => item !== index))} aria-label={`Remove ${file.name}`}>Remove</button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <fieldset><legend>Payment preference</legend><label className="order-payment-option"><input type="radio" name="payment_preference" value="International client — Payoneer invoice" defaultChecked /><span><strong>International client — Payoneer invoice</strong><small>After reviewing your order, Willibabs will send a secure Payoneer payment request to your email.</small></span></label><label className="order-payment-option"><input type="radio" name="payment_preference" value="Nigerian client — bank transfer" /><span><strong>Nigerian client — bank transfer</strong><small>After reviewing your order, Willibabs will send the bank-transfer payment instructions.</small></span></label></fieldset>
        <label className="order-agreement"><input type="checkbox" name="agreement" required /> <span>I understand that work begins after scope, timeline, and payment are confirmed. Payments are made via Payoneer or Paystack.</span></label>
        <button className="button primary" type="submit" disabled={sending}>{sending ? "Sending order..." : "Send order request"}</button><p className="order-status" role="status" aria-live="polite">{status}</p>
      </form>
    </div>
  </main>;
}

export default function OrderPage() {
  return <Suspense fallback={<main className="order-page"><section className="order-page-intro"><p className="eyebrow">Secure service request</p><h1>Preparing your order</h1><p>Please wait while we load your selected package.</p></section></main>}><OrderForm /></Suspense>;
}

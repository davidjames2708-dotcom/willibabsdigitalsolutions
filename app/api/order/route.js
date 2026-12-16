import { NextResponse } from "next/server";

const fields = ["name", "email", "country", "preferred_deadline", "requirements", "payment_preference", "agreement", "title", "package_name", "price", "delivery", "image"];
const text = (value) => typeof value === "string" ? value.trim() : "";
const safe = (value) => text(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\n", "<br />");
const validEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

function orderEmail(data, from) {
  const siteUrl = process.env.ORDER_SITE_URL || "https://willibabsdigitalsolutions.com";
  const imageUrl = data.image ? `${siteUrl}${data.image}` : "";
  const rows = [["Client name", data.name], ["Client email", data.email], ["Country", data.country], ["Gig", data.title], ["Package", data.package_name], ["Package price", data.price], ["Package delivery", data.delivery], ["Preferred deadline", data.preferred_deadline || "Not specified"], ["Payment preference", data.payment_preference], ["Requirements", data.requirements]];
  const imageHtml = imageUrl
    ? `<p><strong>Gig image:</strong><br /><img src="${safe(imageUrl)}" alt="Ordered service" width="360" style="display:block;max-width:100%;height:auto;border-radius:10px;margin-top:6px;" /></p>`
    : "";
  const imageText = imageUrl ? `Gig image: ${imageUrl}` : "";
  const documentsHtml = data.attachments.length
    ? `<p><strong>Client documents:</strong><br />${data.attachments.map((item) => `<a href="${safe(item.url)}">${safe(item.name)}</a>`).join("<br />")}</p>`
    : "";
  const documentsText = data.attachments.length
    ? `Client documents:\n${data.attachments.map((item) => `${item.name}: ${item.url}`).join("\n")}`
    : "";
  return { from, to: [process.env.ORDER_TO_EMAIL || "info@willibabsdigitalsolutions.com"], reply_to: data.email, subject: `New gig order — ${data.title} — ${data.package_name} (${data.price})`, html: `<div style="font-family:Arial,sans-serif;color:#101828;line-height:1.6"><h2>New Willibabs gig order</h2>${imageHtml}${rows.map(([label, value]) => `<p><strong>${label}:</strong><br />${safe(value)}</p>`).join("")}${documentsHtml}</div>`, text: [...rows.map(([label, value]) => `${label}:\n${value}`), imageText, documentsText].filter(Boolean).join("\n\n") };
}

export async function POST(request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return NextResponse.json({ message: "Order email service is not configured." }, { status: 500 });
  let body; try { body = await request.json(); } catch { return NextResponse.json({ message: "Invalid order details." }, { status: 400 }); }
  const data = Object.fromEntries(fields.map((field) => [field, text(body[field])]));
  data.image = /^\/(research|tech)-gig-image[\w.-]*$/i.test(data.image) ? data.image : "";
  data.attachments = Array.isArray(body.attachments)
    ? body.attachments.slice(0, 8).map((item) => ({ url: text(item && item.url), name: text(item && item.name) || "document" })).filter((item) => /^https:\/\/[a-z0-9.-]+\.(public\.)?blob\.vercel-storage\.com\//i.test(item.url))
    : [];
  const required = ["name", "email", "country", "requirements", "payment_preference", "agreement", "title", "package_name", "price", "delivery"];
  if (required.some((field) => !data[field])) return NextResponse.json({ message: "Please complete all required order details." }, { status: 400 });
  if (!validEmail(data.email)) return NextResponse.json({ message: "Please enter a valid email address." }, { status: 400 });
  const from = process.env.ORDER_FROM_EMAIL || process.env.CONTACT_FROM_EMAIL || "Willibabs Digital Solutions <info@willibabsdigitalsolutions.com>";
  try {
    let response = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" }, body: JSON.stringify(orderEmail(data, from)) });
    if (!response.ok && from !== "Willibabs Digital Solutions <onboarding@resend.dev>") response = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" }, body: JSON.stringify(orderEmail(data, "Willibabs Digital Solutions <onboarding@resend.dev>")) });
    if (!response.ok) { console.error("Order email rejected:", await response.text()); return NextResponse.json({ message: "Your order could not be sent. Please try again." }, { status: 502 }); }
  } catch (error) { console.error("Order email error:", error); return NextResponse.json({ message: "Order email is temporarily unavailable. Please try again." }, { status: 503 }); }
  return NextResponse.json({ message: "Your order request has been sent. Willibabs will review it and reply with the next steps and payment instructions." });
}

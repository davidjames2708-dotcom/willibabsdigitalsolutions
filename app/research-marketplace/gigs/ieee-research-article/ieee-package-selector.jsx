"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$100", title: "IEEE Manuscript Preparation", delivery: "7 days", revisions: "1", description: "I will help you with your Research Article preparation and proofreading." },
  { name: "Standard", price: "$350", title: "IEEE Publication", delivery: "30 days", revisions: "1", description: "I will help you with your Research Article publication." },
  { name: "Premium", price: "$800", title: "IEEE Authorship Support", delivery: "30 days", revisions: null, description: "I will add you as corresponding author in a published article." },
];

export default function IeeePackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose an IEEE research article package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul><li>Number of manuscripts: <b>1</b></li><li>Word count (per manuscript): <b>5000</b></li><li>Journal selection assistance: <b>YES</b></li><li>Formatting (journal style): <b>DOC, PDF</b></li><li>Submission support: <b>YES</b></li>{plan.revisions ? <li>Revision support (up to rounds): <b>{plan.revisions}</b></li> : null}</ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} IEEE research article package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=IEEE%20research%20article%20support">Contact to order</Link></div></aside>;
}

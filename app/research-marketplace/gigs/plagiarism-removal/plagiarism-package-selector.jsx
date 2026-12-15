"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$25", title: "Targeted reduction", f1: "3,000", f2: "Flagged passages rewritten", delivery: "2 days" },
  { name: "Standard", price: "$45", title: "Full reduction", f1: "6,000", f2: "Full rewrite + similarity report review", delivery: "4 days" },
  { name: "Premium", price: "$75", title: "Comprehensive reduction", f1: "10,000", f2: "Comprehensive rewrite + report review + final polish", delivery: "6 days" }
];

export default function PlagiarismPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>Professional rewriting to reduce similarity while preserving your meaning.</p><ul><li>Word count (total): <b>{plan.f1}</b></li><li>Reduction depth: <b>{plan.f2}</b></li><li>Delivery time: <b>{plan.delivery}</b></li></ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} plagiarism reduction package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=plagiarism%20reduction%20support">Contact to order</Link></div></aside>;
}

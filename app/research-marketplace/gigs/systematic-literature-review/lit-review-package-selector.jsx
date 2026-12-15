"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$80", title: "Focused review", f1: "Up to 15 sources", f2: "Thematic summary", delivery: "5 days" },
  { name: "Standard", price: "$150", title: "Critical review", f1: "Up to 30 sources", f2: "Critical thematic synthesis", delivery: "7 days" },
  { name: "Premium", price: "$250", title: "Systematic review package", f1: "Up to 50 sources + PRISMA documentation", f2: "Full critical synthesis + gap analysis + framework", delivery: "10 days" }
];

export default function LitReviewPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>Professional literature review writing with critical synthesis and correct referencing.</p><ul><li>Review scope: <b>{plan.f1}</b></li><li>Synthesis depth: <b>{plan.f2}</b></li><li>Delivery time: <b>{plan.delivery}</b></li></ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} literature review package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=literature%20review%20support">Contact to order</Link></div></aside>;
}

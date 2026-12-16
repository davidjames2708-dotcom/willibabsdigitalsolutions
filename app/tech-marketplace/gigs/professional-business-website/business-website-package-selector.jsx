"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$1,000", title: "Starter Web Build", delivery: "10 days", description: "One page or scoped module — develop a professional business website design: one page or scoped module." },
  { name: "Standard", price: "$2,500", title: "Business Website", delivery: "20 days", description: "Up to five pages or core modules — develop a professional business website design: up to five pages or core modules." },
  { name: "Premium", price: "$5,000", title: "Advanced Web Solution", delivery: "43 days", description: "Up to ten pages or advanced scoped modules — develop a professional business website design: up to ten pages or advanced scoped modules." },
];

const features = [
  ["Scoped pages or modules", 0],
  ["Plan the agreed site pages and required functionality", 0],
  ["Agreed files with clear scope and completion checklist", 0],
  ["Responsive pages, source files and launch checklist", 0],
  ["Accessible responsive screens and navigation", 1],
  ["Common user journey testing and handover files", 2],
];

export default function BusinessWebsitePackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a business website package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul>{features.map(([label, minTier]) => <li key={label}>{label}: <b>{active >= minTier ? <>&#10003;</> : "—"}</b></li>)}</ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} professional business website package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=Professional%20business%20website">Contact to order</Link></div></aside>;
}

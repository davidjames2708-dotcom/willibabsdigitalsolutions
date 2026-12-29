"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$400", title: "Starter Web Build", delivery: "10 days", description: "One page or scoped module — high-converting landing page design: one page or scoped module.", revisions: "1 Revision" },
  { name: "Standard", price: "$850", title: "Business Website", delivery: "20 days", description: "Up to five pages or core modules — high-converting landing page design: up to five pages or core modules.", revisions: "2 Revisions" },
  { name: "Premium", price: "$1,600", title: "Advanced Web Solution", delivery: "35 days", description: "Up to ten pages or advanced scoped modules — high-converting landing page design: up to ten pages or advanced scoped modules.", revisions: "3 Revisions" },
];

const features = [
  ["Scoped pages or modules", 0],
  ["High-converting landing page design", 0],
  ["Design a focused campaign landing page and CTA flow", 0],
  ["Optimize structure for mobile and accessibility", 1],
  ["Set up agreed forms and basic event tracking", 2],
  ["Agreed files with clear scope and completion checklist", 0],
  ["Responsive pages, source/theme files and launch checklist", 0],
];

export default function LandingPagePackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a landing page design package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul>{features.map(([label, minTier]) => <li key={label}>{label}: <b>{active >= minTier ? <>&#10003;</> : "—"}</b></li>)}<li>{plan.revisions}: <b>&#10003;</b></li></ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} high-converting landing page package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=High-converting%20landing%20page%20design">Contact to order</Link></div></aside>;
}

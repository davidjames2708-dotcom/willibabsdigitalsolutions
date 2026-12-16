"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$300", title: "Starter", delivery: "20 days", description: "Project dashboard, project tracking, admin dashboard." },
  { name: "Standard", price: "$500", title: "Business", delivery: "20 days", description: "Project dashboard, project tracking, admin dashboard, reports, material tracking, task management." },
  { name: "Premium", price: "$700", title: "Complete", delivery: "30 days", description: "Project dashboard, project tracking, admin dashboard, reports, material tracking, task management — delivered with extended scope and polish." },
];

const features = [
  ["Project dashboard", 0],
  ["Project progress tracking", 0],
  ["Admin dashboard", 0],
  ["Reports and documentation", 1],
  ["Material and inventory tracking", 1],
  ["Task and workforce management", 1],
];

export default function ConstructionPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a construction app package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul>{features.map(([label, minTier]) => <li key={label}>{label}: <b>{active >= minTier ? <>&#10003;</> : "—"}</b></li>)}</ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} construction management app package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=Construction%20management%20app">Contact to order</Link></div></aside>;
}

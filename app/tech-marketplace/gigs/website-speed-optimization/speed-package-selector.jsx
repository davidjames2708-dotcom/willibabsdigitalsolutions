"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$200", title: "Starter Web Build", delivery: "10 days", description: "One page or scoped module — website speed and responsiveness optimization: one page or scoped module." },
  { name: "Standard", price: "$450", title: "Business Website", delivery: "20 days", description: "Up to five pages or core modules — website speed and responsiveness optimization: up to five pages or core modules." },
  { name: "Premium", price: "$850", title: "Advanced Web Solution", delivery: "35 days", description: "Up to ten pages or advanced scoped modules — website speed and responsiveness optimization: up to ten pages or advanced scoped modules." },
];

const features = [
  ["Scoped pages or modules", 0],
  ["Audit of measurable site problems and bottlenecks", 0],
  ["Agreed files with clear scope and completion checklist", 0],
  ["Responsive pages, source/theme files and launch checklist", 0],
  ["Revisions included", 0],
  ["Scoped fixes with before/after notes", 1],
  ["Responsiveness verification with documented limitations", 2],
];

export default function SpeedPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a speed optimization package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul>{features.map(([label, minTier]) => <li key={label}>{label}: <b>{active >= minTier ? <>&#10003;</> : "—"}</b></li>)}</ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} website speed optimization package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=Website%20speed%20and%20responsiveness%20optimization">Contact to order</Link></div></aside>;
}

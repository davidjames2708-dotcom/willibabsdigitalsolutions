"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$1,500", title: "Starter Web Build", delivery: "10 days", description: "One page or scoped module — modern Next.js website development: one page or scoped module.", revisions: "1 Revision" },
  { name: "Standard", price: "$3,500", title: "Business Website", delivery: "20 days", description: "Up to five pages or core modules — modern Next.js website development: up to five pages or core modules.", revisions: "2 Revisions" },
  { name: "Premium", price: "$7,500", title: "Advanced Web Solution", delivery: "43 days", description: "Up to ten pages or advanced scoped modules — modern Next.js website development: up to ten pages or advanced scoped modules.", revisions: "3 Revisions" },
];

const features = [
  ["Scoped pages or modules", 0],
  ["Modern Next.js website development", 0],
  ["Maintainable React components and responsive layouts", 0],
  ["Agreed files with clear scope and completion checklist", 0],
  ["Responsive pages, source/theme files and launch checklist", 0],
  ["Connect the agreed forms, pages and APIs", 1],
  ["Test functionality and deliver documented source code", 0],
];

export default function NextjsPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a Next.js website package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul>{features.map(([label, minTier]) => <li key={label}>{label}: <b>{active >= minTier ? <>&#10003;</> : "—"}</b></li>)}<li>{plan.revisions}: <b>&#10003;</b></li></ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} modern Next.js website package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=Modern%20Next.js%20website%20development">Contact to order</Link></div></aside>;
}

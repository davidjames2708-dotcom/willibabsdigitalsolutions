"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$500", title: "Starter Web Build", delivery: "10 days", description: "One page or scoped module — redesign and customize your Wix website: one page or scoped module." },
  { name: "Standard", price: "$1,100", title: "Business Website", delivery: "20 days", description: "Up to five pages or core modules — redesign and customize your Wix website: up to five pages or core modules." },
  { name: "Premium", price: "$2,200", title: "Advanced Web Solution", delivery: "35 days", description: "Up to ten pages or advanced scoped modules — redesign and customize your Wix website: up to ten pages or advanced scoped modules." },
];

const features = [
  ["Scoped pages or modules", 0],
  ["Responsive layouts on the Wix platform", 0],
  ["Agreed pages, navigation and reusable components", 0],
  ["Forms and mobile display testing", 0],
  ["Full launch-readiness testing pass", 2],
  ["Source files and launch checklist", 0],
];

export default function WixPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a Wix redesign package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul>{features.map(([label, minTier]) => <li key={label}>{label}: <b>{active >= minTier ? <>&#10003;</> : "—"}</b></li>)}</ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} Wix website redesign package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=Wix%20website%20redesign">Contact to order</Link></div></aside>;
}

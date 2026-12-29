"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$5,000", title: "Module Prototype", delivery: "18 days", description: "One core module — subscription-based web application development: one core module.", revisions: "1 Revision" },
  { name: "Standard", price: "$12,000", title: "Functional Web MVP", delivery: "38 days", description: "Up to 3 core modules — subscription-based web application development: up to 3 core modules.", revisions: "2 Revisions" },
  { name: "Premium", price: "$25,000", title: "Advanced Application", delivery: "58 days", description: "Up to 6 core modules — subscription-based web application development: up to 6 core modules.", revisions: "3 Revisions" },
];

const features = [
  ["Scoped core modules", 0],
  ["Subscription-based web application development", 0],
  ["Define MVP feature boundaries and acceptance tests", 0],
  ["Build front-end/back-end with reusable architecture", 1],
  ["Verify authentication, billing or user management where scoped", 2],
  ["Agreed files with clear scope and completion checklist", 0],
  ["Source code, functional test report and deployment notes", 0],
];

export default function SubscriptionPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a subscription-based web application package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul>{features.map(([label, minTier]) => <li key={label}>{label}: <b>{active >= minTier ? <>&#10003;</> : "—"}</b></li>)}<li>{plan.revisions}: <b>&#10003;</b></li></ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} subscription-based web application package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=Subscription-based%20web%20application%20development">Contact to order</Link></div></aside>;
}

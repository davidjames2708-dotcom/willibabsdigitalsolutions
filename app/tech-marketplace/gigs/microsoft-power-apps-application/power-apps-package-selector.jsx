"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$1,500", title: "No-Code Starter", delivery: "8 days", description: "One simple workflow or 2 screens — Microsoft Power Apps application development: one simple workflow or 2 screens.", revisions: "1 Revision" },
  { name: "Standard", price: "$3,500", title: "Working No-Code App", delivery: "18 days", description: "Up to 3 workflows or 6 screens — Microsoft Power Apps application development: up to 3 workflows or 6 screens.", revisions: "2 Revisions" },
  { name: "Premium", price: "$7,500", title: "Integrated No-Code Solution", delivery: "38 days", description: "Up to 6 workflows or 12 screens — Microsoft Power Apps application development: up to 6 workflows or 12 screens.", revisions: "3 Revisions" },
];

const features = [
  ["Scoped workflows or screens", 0],
  ["Microsoft Power Apps application development", 0],
  ["Model the agreed data entities and user screens", 0],
  ["Build workflow logic using the named no-code platform", 1],
  ["Test permissions, integrations and handover", 2],
  ["Agreed files with clear scope and completion checklist", 0],
  ["Configured low-code app/workflow and a simple user guide", 0],
];

export default function PowerAppsPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a Microsoft Power Apps package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul>{features.map(([label, minTier]) => <li key={label}>{label}: <b>{active >= minTier ? <>&#10003;</> : "—"}</b></li>)}<li>{plan.revisions}: <b>&#10003;</b></li></ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} Microsoft Power Apps application package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=Microsoft%20Power%20Apps%20application%20development">Contact to order</Link></div></aside>;
}

"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$60", title: "Core proposal", f1: "Up to 2,000 words", f2: "Core proposal sections", delivery: "4 days" },
  { name: "Standard", price: "$120", title: "Full proposal", f1: "Up to 4,000 words", f2: "Full proposal + preliminary literature review", delivery: "6 days" },
  { name: "Premium", price: "$200", title: "Complete proposal package", f1: "Up to 7,000 words + full methodology detail", f2: "Complete proposal + timeline + budget outline", delivery: "8 days" }
];

export default function ProposalPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>Professional proposal writing with clear structure and strong methodology.</p><ul><li>Proposal length: <b>{plan.f1}</b></li><li>Content depth: <b>{plan.f2}</b></li><li>Delivery time: <b>{plan.delivery}</b></li></ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} research proposal package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=research%20proposal%20support">Contact to order</Link></div></aside>;
}

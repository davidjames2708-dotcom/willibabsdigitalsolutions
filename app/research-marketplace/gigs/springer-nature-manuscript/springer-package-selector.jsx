"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$70", title: "Springer Starter", words: "Up to 3,000", delivery: "5 days", description: "Format and proofread one manuscript for journal-readiness." },
  { name: "Standard", price: "$280", title: "Springer Pro", words: "Up to 6,000", delivery: "14 days", description: "Edit, format, and research suitable Springer Nature journal options." },
  { name: "Premium", price: "$650", title: "Springer Complete", words: "Up to 8,000", delivery: "30 days", description: "Comprehensive manuscript preparation and submission support." },
];

export default function SpringerPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a Springer Nature manuscript package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul><li>Number of manuscripts: <b>1</b></li><li>Word count per manuscript: <b>{plan.words}</b></li><li>Formatting (journal style): <b>Included</b></li><li>Submission support: <b>{active === 0 ? "Preparation guidance" : "Included"}</b></li><li>Revision support: <b>{active + 1} round{active ? "s" : ""}</b></li></ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} Springer Nature manuscript package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=Springer%20Nature%20manuscript%20support">Contact to order</Link></div></aside>;
}

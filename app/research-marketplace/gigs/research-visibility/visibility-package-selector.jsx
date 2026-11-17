"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$50", title: "Citation record review", description: "Review one profile for duplicate records, missing publications, and citation-record issues.", records: "Up to 10", delivery: "5 days" },
  { name: "Standard", price: "$150", title: "Google Scholar profile optimisation", description: "Profile setup or optimisation, publication detail updates, duplicate cleanup, and discoverability guidance.", records: "Up to 30", delivery: "10 days" },
  { name: "Premium", price: "$250", title: "Full research visibility review", description: "Profile optimisation plus citation analysis, a visibility report, metadata review, and recommendations.", records: "Up to 60", delivery: "14 days" },
];

export default function VisibilityPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector">
    <div className="research-package-tabs" role="tablist" aria-label="Choose a research visibility package">
      {plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}
    </div>
    <div className="research-package-selected">
      <div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div>
      <h3>{plan.title}</h3><p>{plan.description}</p>
      <ul><li>Google Scholar profiles reviewed: <b>1</b></li><li>Publication records: <b>{plan.records}</b></li><li>Delivery time: <b>{plan.delivery}</b></li></ul>
      <Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} research visibility package`)}`}>Continue to order ({plan.price})</Link>
      <Link className="research-package-contact" href="/contact?project=Research%20visibility%20and%20citation%20readiness">Contact to order</Link>
    </div>
  </aside>;
}

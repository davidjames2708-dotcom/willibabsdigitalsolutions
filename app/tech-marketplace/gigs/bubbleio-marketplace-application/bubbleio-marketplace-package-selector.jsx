"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  {
    name: "Basic",
    price: "$5,000",
    title: "No-Code Starter",
    delivery: "12 days",
    scope: "one simple workflow or 2 screens",
    description: "one simple workflow or 2 screens — Bubble.io marketplace application development: one simple workflow or 2 screens",
    revisions: "1 Revision",
  },
  {
    name: "Standard",
    price: "$12,000",
    title: "Working No-Code App",
    delivery: "26 days",
    scope: "up to 3 workflows or 6 screens",
    description: "up to 3 workflows or 6 screens — Bubble.io marketplace application development: up to 3 workflows or 6 screens",
    revisions: "2 Revisions",
  },
  {
    name: "Premium",
    price: "$25,000",
    title: "Integrated No-Code Solution",
    delivery: "38 days",
    scope: "up to 6 workflows or 12 screens",
    description: "up to 6 workflows or 12 screens — Bubble.io marketplace application development: up to 6 workflows or 12 screens",
    revisions: "3 Revisions",
  },
];

const features = [
  ["Model the agreed data entities and user screens", [true, true, true]],
  ["Build workflow logic using the named no-code platform", [false, true, true]],
  ["Test permissions, integrations and handover", [false, false, true]],
  ["Deliver the agreed files with a clear scope and completion checklist", [true, true, false]],
  ["Configured low-code app/workflow and a simple user guide", [true, true, true]],
];

export default function BubbleioMarketplacePackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  const includedFeatures = features.filter(([, included]) => included[active]);

  return (
    <aside className="research-package-selector">
      <div className="research-package-tabs" role="tablist" aria-label="Choose a Bubble.io marketplace application package">
        {plans.map((item, index) => (
          <button key={item.name} type="button" role="tab" aria-selected={active === index} onClick={() => setActive(index)}>
            {item.name}
          </button>
        ))}
      </div>
      <div className="research-package-selected">
        <div className="research-package-price">
          <strong>{plan.price}</strong>
          <span>{plan.delivery} delivery</span>
        </div>
        <h3>{plan.title}</h3>
        <p>{plan.description}</p>
        <ul>
          <li>{plan.scope}: <b>&#10003;</b></li>
          <li>Bubble.io marketplace application development: {plan.scope}: <b>&#10003;</b></li>
          {includedFeatures.map(([label]) => (
            <li key={label}>{label}: <b>&#10003;</b></li>
          ))}
          <li>{plan.revisions}: <b>&#10003;</b></li>
        </ul>
        <Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} Bubble.io marketplace application package`)}`}>
          Continue to order ({plan.price})
        </Link>
        <Link className="research-package-contact" href="/contact?project=Bubble.io%20marketplace%20application%20development">
          Contact to order
        </Link>
      </div>
    </aside>
  );
}

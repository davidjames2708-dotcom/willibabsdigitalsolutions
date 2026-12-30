"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  {
    name: "Basic",
    price: "$5,000",
    title: "Module Prototype",
    delivery: "18 days",
    modules: "one core module",
    description: "one core module — custom HR management application development: one core module",
    revisions: "1 Revision",
  },
  {
    name: "Standard",
    price: "$12,000",
    title: "Functional Web MVP",
    delivery: "38 days",
    modules: "up to 3 core modules",
    description: "up to 3 core modules — custom HR management application development: up to 3 core modules",
    revisions: "2 Revisions",
  },
  {
    name: "Premium",
    price: "$25,000",
    title: "Advanced Application",
    delivery: "58 days",
    modules: "up to 6 core modules",
    description: "up to 6 core modules — custom HR management application development: up to 6 core modules",
    revisions: "3 Revisions",
  },
];

const features = [
  ["Define data models, roles and core operating workflows", [true, true, true]],
  ["Build the scoped web application modules", [false, true, true]],
  ["Test permissions, reports and documentation", [false, false, true]],
  ["Deliver the agreed files with a clear scope and completion checklist", [true, true, false]],
  ["Source code, functional test report and deployment notes", [true, true, true]],
];

export default function HrManagementPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  const includedFeatures = features.filter(([, included]) => included[active]);

  return (
    <aside className="research-package-selector">
      <div className="research-package-tabs" role="tablist" aria-label="Choose a custom HR management application package">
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
          <li>{plan.modules}: <b>&#10003;</b></li>
          <li>custom HR management application development: {plan.modules}: <b>&#10003;</b></li>
          {includedFeatures.map(([label]) => (
            <li key={label}>{label}: <b>&#10003;</b></li>
          ))}
          <li>{plan.revisions}: <b>&#10003;</b></li>
        </ul>
        <Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} custom HR management application package`)}`}>
          Continue to order ({plan.price})
        </Link>
        <Link className="research-package-contact" href="/contact?project=Custom%20HR%20management%20application%20development">
          Contact to order
        </Link>
      </div>
    </aside>
  );
}

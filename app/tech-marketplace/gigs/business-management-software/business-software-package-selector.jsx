"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  {
    name: "Basic",
    price: "$3,000",
    title: "Module Prototype",
    delivery: "14 days",
    modules: "one core module",
    description: "one core module — and customize your business management software development: one core module",
    revisions: "1 Revision",
  },
  {
    name: "Standard",
    price: "$7,500",
    title: "Functional Web MVP",
    delivery: "38 days",
    modules: "up to 3 core modules",
    description: "up to 3 core modules — and customize your business management software development: up to 3 core modules",
    revisions: "2 Revisions",
  },
  {
    name: "Premium",
    price: "$15,000",
    title: "Advanced Application",
    delivery: "58 days",
    modules: "up to 6 core modules",
    description: "up to 6 core modules — and customize your business management software development: up to 6 core modules",
    revisions: "3 Revisions",
  },
];

const features = [
  ["Define technical specifications and acceptance criteria", [true, true, true]],
  ["Develop agreed software modules and integration points", [false, true, true]],
  ["Test role permissions and provide source documentation", [false, false, true]],
  ["Deliver the agreed files with a clear scope and completion checklist", [true, true, false]],
  ["Source code, functional test report and deployment notes", [true, true, true]],
];

export default function BusinessSoftwarePackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  const includedFeatures = features.filter(([, included]) => included[active]);

  return (
    <aside className="research-package-selector">
      <div className="research-package-tabs" role="tablist" aria-label="Choose a business management software package">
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
          <li>and customize your business management software development: {plan.modules}: <b>&#10003;</b></li>
          {includedFeatures.map(([label]) => (
            <li key={label}>{label}: <b>&#10003;</b></li>
          ))}
          <li>{plan.revisions}: <b>&#10003;</b></li>
        </ul>
        <Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} business management software package`)}`}>
          Continue to order ({plan.price})
        </Link>
        <Link className="research-package-contact" href="/contact?project=Business%20management%20software%20development">
          Contact to order
        </Link>
      </div>
    </aside>
  );
}

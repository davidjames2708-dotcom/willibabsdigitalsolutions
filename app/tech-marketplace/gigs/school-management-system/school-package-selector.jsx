"use client";

import PackageOrderActions from "@/components/PackageOrderActions";
import { useState } from "react";

const plans = [
  { name: "Basic", price: "$5,000", title: "Module Prototype", delivery: "18 days", description: "One core module — school management system development: one core module.", revisions: "1 Revision" },
  { name: "Standard", price: "$12,000", title: "Functional Web MVP", delivery: "38 days", description: "Up to 3 core modules — school management system development: up to 3 core modules.", revisions: "2 Revisions" },
  { name: "Premium", price: "$25,000", title: "Advanced Application", delivery: "58 days", description: "Up to 6 core modules — school management system development: up to 6 core modules.", revisions: "3 Revisions" },
];

const features = [
  ["Scoped core modules", 0],
  ["School management system development", 0],
  ["Define data models, roles and core operating workflows", 0],
  ["Build the scoped web application modules", 1],
  ["Test permissions, reports and documentation", 2],
  ["Agreed files with clear scope and completion checklist", 0],
  ["Source code, functional test report and deployment notes", 0],
];

export default function SchoolPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a school management system package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul>{features.map(([label, minTier]) => <li key={label}>{label}: <b>{active >= minTier ? <>&#10003;</> : "—"}</b></li>)}<li>{plan.revisions}: <b>&#10003;</b></li></ul><PackageOrderActions title={"I will develop a school management system"} image={"/tech-gig-image-23.png"} plan={plan} /></div></aside>;
}

"use client";

import PackageOrderActions from "@/components/PackageOrderActions";
import { useState } from "react";

const plans = [
  { name: "Basic", price: "$750", title: "Starter Web Build", delivery: "10 days", description: "One page or scoped module — responsive WordPress website design: one page or scoped module." },
  { name: "Standard", price: "$1,500", title: "Business Website", delivery: "20 days", description: "Up to five pages or core modules — responsive WordPress website design: up to five pages or core modules." },
  { name: "Premium", price: "$3,000", title: "Advanced Web Solution", delivery: "35 days", description: "Up to ten pages or advanced scoped modules — responsive WordPress website design: up to ten pages or advanced scoped modules." },
];

const features = [
  ["Scoped pages or modules", 0],
  ["Responsive layouts on the WordPress platform", 0],
  ["Agreed files with clear scope and completion checklist", 0],
  ["Responsive pages, source files and launch checklist", 0],
  ["Agreed pages, navigation and reusable components", 0],
  ["Forms and mobile display testing", 0],
  ["Revisions included", 0],
  ["Full launch-readiness testing pass", 2],
];

export default function WordpressPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a WordPress website package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul>{features.map(([label, minTier]) => <li key={label}>{label}: <b>{active >= minTier ? <>&#10003;</> : "—"}</b></li>)}</ul><PackageOrderActions title={"I will design a responsive WordPress website"} image={"/tech-gig-image-9.png"} plan={plan} /></div></aside>;
}

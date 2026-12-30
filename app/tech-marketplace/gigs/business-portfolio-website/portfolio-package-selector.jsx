"use client";

import PackageOrderActions from "@/components/PackageOrderActions";
import { useState } from "react";

const plans = [
  { name: "Basic", price: "$500", title: "Starter Web Build", delivery: "10 days", description: "One page or scoped module — custom business portfolio website development: one page or scoped module." },
  { name: "Standard", price: "$1,100", title: "Business Website", delivery: "20 days", description: "Up to five pages or core modules — custom business portfolio website development: up to five pages or core modules." },
  { name: "Premium", price: "$2,200", title: "Advanced Web Solution", delivery: "35 days", description: "Up to ten pages or advanced scoped modules — custom business portfolio website development: up to ten pages or advanced scoped modules." },
];

const features = [
  ["Scoped pages or modules", 0],
  ["Planned site pages and required functionality", 0],
  ["Agreed files with clear scope and completion checklist", 0],
  ["Responsive pages, source/theme files and launch checklist", 0],
  ["Revisions included", 0],
  ["Accessible responsive screens and navigation", 1],
  ["User journey testing and handover files", 2],
];

export default function PortfolioPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a portfolio website package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul>{features.map(([label, minTier]) => <li key={label}>{label}: <b>{active >= minTier ? <>&#10003;</> : "—"}</b></li>)}</ul><PackageOrderActions title={"I will develop a custom business portfolio website"} image={"/tech-gig-image-12.png"} plan={plan} /></div></aside>;
}

"use client";

import PackageOrderActions from "@/components/PackageOrderActions";
import { useState } from "react";

const plans = [
  { name: "Basic", price: "$7,500", title: "Starter Web Build", delivery: "14 days", description: "One page or scoped module — freelance marketplace website development: one page or scoped module." },
  { name: "Standard", price: "$18,000", title: "Business Website", delivery: "28 days", description: "Up to five pages or core modules — freelance marketplace website development: up to five pages or core modules." },
  { name: "Premium", price: "$35,000", title: "Advanced Web Solution", delivery: "43 days", description: "Up to ten pages or advanced scoped modules — freelance marketplace website development: up to ten pages or advanced scoped modules." },
];

const features = [
  ["Scoped pages or modules", 0],
  ["Defined user roles, workflows and acceptance criteria", 0],
  ["Agreed files with clear scope and completion checklist", 0],
  ["Responsive pages, source/theme files and launch checklist", 0],
  ["Revisions included", 0],
  ["Core features development and admin controls", 1],
  ["Payments/bookings testing in staging environment", 2],
];

export default function MarketplacePackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a marketplace website package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul>{features.map(([label, minTier]) => <li key={label}>{label}: <b>{active >= minTier ? <>&#10003;</> : "—"}</b></li>)}</ul><PackageOrderActions title={"I will develop a freelance marketplace website"} image={"/tech-gig-image-13.png"} plan={plan} /></div></aside>;
}

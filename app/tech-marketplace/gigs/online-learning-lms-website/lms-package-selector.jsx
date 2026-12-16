"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$3,000", title: "Starter Web Build", delivery: "10 days", description: "One page or scoped module — online learning and LMS website development: one page or scoped module." },
  { name: "Standard", price: "$7,500", title: "Business Website", delivery: "28 days", description: "Up to five pages or core modules — online learning and LMS website development: up to five pages or core modules." },
  { name: "Premium", price: "$15,000", title: "Advanced Web Solution", delivery: "43 days", description: "Up to ten pages or advanced scoped modules — online learning and LMS website development: up to ten pages or advanced scoped modules." },
];

const features = [
  ["One page or scoped module", 0],
  ["Define user roles, workflows and acceptance criteria", 0],
  ["Develop the agreed core features and admin controls", 1],
  ["Test payments or bookings in a controlled staging environment", 2],
  ["Responsive pages, source files and launch checklist", 0],
];

export default function LmsPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose an LMS website package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul>{features.map(([label, minTier]) => <li key={label}>{label}: <b>{active >= minTier ? <>&#10003;</> : "—"}</b></li>)}</ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} online learning and LMS website package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=Online%20learning%20and%20LMS%20website">Contact to order</Link></div></aside>;
}

"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$100", title: "Basic", delivery: "5 days", description: "3 mobile app screens in Figma, clean modern UI, 2 revisions." },
  { name: "Standard", price: "$150", title: "Standard", delivery: "20 days", description: "6 mobile app screens + wireframes + clickable prototype in Figma, 3 revisions." },
  { name: "Premium", price: "$300", title: "Premium", delivery: "25 days", description: "10 screens + wireframes + clickable prototype + Figma source file + assets, priority support." },
];

const features = [
  ["Color palette", 0],
  ["Typography", 0],
  ["Wireframes", 1],
  ["Clickable prototype", 1],
  ["Figma source file + assets", 2],
];

export default function UiUxPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a UI/UX design package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul>{features.map(([label, minTier]) => <li key={label}>{label}: <b>{active >= minTier ? <>&#10003;</> : "—"}</b></li>)}</ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} mobile app UI/UX design package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=Mobile%20app%20UI%2FUX%20design">Contact to order</Link></div></aside>;
}

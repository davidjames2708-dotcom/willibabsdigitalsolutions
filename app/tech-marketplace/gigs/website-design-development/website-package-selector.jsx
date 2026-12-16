"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$150", title: "Starter Website", delivery: "7 days", description: "A clean, responsive 3-page website for small businesses." },
  { name: "Standard", price: "$600", title: "Business Website", delivery: "14 days", description: "A professional 8-page website with custom design and essential integrations." },
  { name: "Premium", price: "$2,000", title: "Advance Website", delivery: "30 days", description: "An advanced 15-page website with custom features and powerful integrations." },
];

export default function WebsitePackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a website development package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul><li>Modern and responsive design: <b>&#10003;</b></li><li>Custom development or CMS (WordPress): <b>&#10003;</b></li><li>Mobile-friendly and SEO-ready: <b>&#10003;</b></li><li>Contact forms and integrations: <b>&#10003;</b></li><li>Security and speed optimization: <b>&#10003;</b></li><li>Ongoing support (optional): <b>&#10003;</b></li></ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} website development package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=Website%20design%20and%20development">Contact to order</Link></div></aside>;
}

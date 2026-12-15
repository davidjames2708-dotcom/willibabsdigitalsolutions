"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$50", title: "Descriptive analysis", f1: "Up to 100 cases", f2: "Descriptive statistics only", delivery: "3 days" },
  { name: "Standard", price: "$100", title: "Inferential analysis", f1: "Up to 300 cases", f2: "Descriptive + inferential statistics", delivery: "5 days" },
  { name: "Premium", price: "$160", title: "Complete analysis package", f1: "Up to 1,000 cases", f2: "Full analysis + complete results write-up", delivery: "7 days" }
];

export default function DataAnalysisPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>Professional statistical analysis of your research data with clear interpretation.</p><ul><li>Dataset size: <b>{plan.f1}</b></li><li>Analysis depth: <b>{plan.f2}</b></li><li>Delivery time: <b>{plan.delivery}</b></li></ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} data analysis package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=data%20analysis%20support">Contact to order</Link></div></aside>;
}

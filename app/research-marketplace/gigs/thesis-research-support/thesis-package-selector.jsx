"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$30", title: "Thesis editing support", words: "1,000", scope: "Editing and thesis-structure guidance", delivery: "5 days" },
  { name: "Standard", price: "$40", title: "Research development support", words: "2,000", scope: "Editing, literature review and methodology guidance", delivery: "7 days" },
  { name: "Premium", price: "$70", title: "Comprehensive thesis support", words: "4,000", scope: "Comprehensive editing, formatting and research guidance", delivery: "10 days" },
];

export default function ThesisPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a thesis research support package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>Professional thesis support tailored to your academic requirements and research stage.</p><ul><li>Word count (total): <b>{plan.words}</b></li><li>Thesis and research support: <b>{plan.scope}</b></li><li>Academic formatting and referencing: <b>Included</b></li><li>Revision support: <b>One revision</b></li></ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} thesis and dissertation research support package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=Thesis%20and%20dissertation%20research%20support">Contact to order</Link></div></aside>;
}

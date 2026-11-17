"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$20", title: "Detailed editing", words: "3,000", editing: "Readability and consistency review", delivery: "2 days" },
  { name: "Standard", price: "$40", title: "Comprehensive edit", words: "6,000", editing: "Tracked changes and clean final copy", delivery: "4 days" },
  { name: "Premium", price: "$60", title: "Premium editing review", words: "6,000", editing: "Comprehensive edit, tracked changes, clean final copy, and formatting review", delivery: "6 days" },
];

export default function EditingPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose an editing package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>Professional proofreading and editing to improve your document's clarity and presentation.</p><ul><li>Word count (total): <b>{plan.words}</b></li><li>Grammar and language editing: <b>{plan.editing}</b></li><li>Delivery time: <b>{plan.delivery}</b></li></ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} editing and proofreading package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=Editing%20and%20proofreading%20support">Contact to order</Link></div></aside>;
}

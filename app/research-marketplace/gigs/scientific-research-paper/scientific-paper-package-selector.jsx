"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$25", title: "Basic editing", words: "2,000", delivery: "3 days", scope: "Edit and proofread an existing research paper" },
  { name: "Standard", price: "$100", title: "Research Pro", words: "4,000", delivery: "5 days", scope: "Improve structure, literature review, and academic writing" },
  { name: "Premium", price: "$150", title: "Complete paper", words: "6,000", delivery: "14 days", scope: "Comprehensive scientific manuscript development and editing" },
];

export default function ScientificPaperPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a scientific research paper package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.scope}</p><ul><li>Word count (total): <b>{plan.words}</b></li><li>Grammar and language editing: <b>Included</b></li><li>Formatting and referencing: <b>Included</b></li><li>Originality and citation guidance: <b>Included</b></li><li>Tracked changes file: <b>Included</b></li></ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} scientific research paper package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=Scientific%20research%20paper%20writing%20and%20editing">Contact to order</Link></div></aside>;
}

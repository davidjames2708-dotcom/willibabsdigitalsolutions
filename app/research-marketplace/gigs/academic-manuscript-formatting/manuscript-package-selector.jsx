"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$40", title: "Manuscript formatting", words: "2,000", delivery: "2 days", description: "Format up to 2,000 words according to your journal's requirements.", revisions: "1" },
  { name: "Standard", price: "$100", title: "Editing and formatting", words: "4,000", delivery: "5 days", description: "Proofread, edit, and format up to 4,000 words.", revisions: "1" },
  { name: "Premium", price: "$180", title: "Complete manuscript editing", words: "6,000", delivery: "7 days", description: "Comprehensive editing, citation checking, and journal formatting for up to 6,000 words.", revisions: "2" },
];

export default function ManuscriptPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose an academic manuscript package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul><li>Articles: <b>1</b></li><li>Word count: <b>{plan.words}</b></li><li>Academic editing: <b>Included</b></li><li>Journal formatting and referencing: <b>Included</b></li><li>Revisions: <b>{plan.revisions}</b></li></ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} academic manuscript writing and formatting package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=Academic%20research%20manuscript%20writing%20and%20formatting">Contact to order</Link></div></aside>;
}

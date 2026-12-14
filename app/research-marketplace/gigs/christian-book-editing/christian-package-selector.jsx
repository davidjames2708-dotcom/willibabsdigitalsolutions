"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$50", title: "Proofreading", delivery: "1 day", description: "I will proofread your Christian manuscript for grammar, spelling, and punctuation." },
  { name: "Standard", price: "$150", title: "Copy Editing", delivery: "3 days", description: "I will edit your Christian manuscript for clarity, consistency, and readability." },
  { name: "Premium", price: "$300", title: "Line & Copy Editing", delivery: "1 day", description: "I will refine your manuscript's flow, tone, clarity, and sentence structure." },
];

export default function ChristianPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a Christian book editing package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul><li>Voice and message preserved: <b>Guaranteed</b></li><li>American or British English: <b>Your choice</b></li><li>Edited Word document: <b>Included</b></li><li>Delivery time: <b>{plan.delivery}</b></li></ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} Christian book editing package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=Christian%20book%20editing%20and%20proofreading%20support">Contact to order</Link></div></aside>;
}

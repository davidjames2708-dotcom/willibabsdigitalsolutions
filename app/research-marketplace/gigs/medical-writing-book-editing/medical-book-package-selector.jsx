"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$20", title: "Basic", delivery: "3 days", description: "Up to 500 words of medical or nursing content, proofreading, basic editing, and clean document formatting.", manuscripts: "1", words: "Up to 2,000", journal: "Basic journal selection", formatting: "Formatting included", revisions: "1 revision round" },
  { name: "Standard", price: "$50", title: "Standard", delivery: "5 days", description: "Up to 1,500 words, medical or nursing ebook writing, detailed proofreading and editing, and professional interior formatting.", manuscripts: "1", words: "Up to 4,000", journal: "Advanced journal selection", formatting: "Formatting & submission support", revisions: "2 revision rounds" },
  { name: "Premium", price: "$70", title: "Premium", delivery: "7 days", description: "Up to 3,000 words, comprehensive book editing, ebook content development, professional interior layout, and print-ready PDF formatting.", manuscripts: "2", words: "Up to 6,000 words each", journal: "Advanced journal selection", formatting: "Full formatting & submission support", revisions: "3 revision rounds" },
];

export default function MedicalBookPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a medical writing and book editing package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul><li>Number of manuscripts: <b>{plan.manuscripts}</b></li><li>Word count (per manuscript): <b>{plan.words}</b></li><li>Journal selection assistance: <b>{plan.journal}</b></li><li>Formatting: <b>{plan.formatting}</b></li><li>Revision support: <b>{plan.revisions}</b></li></ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} medical writing and book editing package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=Medical%20writing%20and%20book%20editing%20support">Contact to order</Link></div></aside>;
}

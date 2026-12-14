"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$10", title: "Basic", delivery: "2 days", description: "Professional medical article writing, research paper editing, scientific writing, review articles, and nursing content." },
  { name: "Standard", price: "$30", title: "Standard", delivery: "3 days", description: "Detailed writing with research, proper formatting, and polished presentation." },
  { name: "Premium", price: "$60", title: "Premium", delivery: "4 days", description: "Comprehensive writing with in-depth research, editing, proofreading, and professional formatting." },
];

export default function MedicalPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a medical research writing package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul><li>Number of manuscripts: <b>1</b></li><li>Journal selection assistance: <b>Included</b></li><li>Formatting (journal style): <b>Included</b></li><li>Submission support: <b>Included</b></li><li>Revision support: <b>Included</b></li></ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} medical research writing package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=Medical%20and%20nursing%20research%20writing%20support">Contact to order</Link></div></aside>;
}

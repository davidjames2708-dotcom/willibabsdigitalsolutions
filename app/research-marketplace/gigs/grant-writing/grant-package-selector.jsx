"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$30", title: "Grant opportunity research", delivery: "1 day", description: "Research 2–5 grant opportunities that fit your project or organisation profile.", submission: "No", strategy: "No" },
  { name: "Standard", price: "$100", title: "Grant proposal support", delivery: "3 days", description: "Develop a detailed grant proposal and research suitable grant options for your project.", submission: "Included", strategy: "Included" },
  { name: "Premium", price: "$180", title: "Comprehensive grant application", delivery: "30 days", description: "Prepare a detailed proposal, letter of intent, and application-support materials.", submission: "Included", strategy: "Included" },
];

export default function GrantPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a grant writing package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul><li>Proposal writing and editing: <b>{active === 0 ? "Research scope" : "Included"}</b></li><li>Budget preparation: <b>{active === 0 ? "Not included" : "Included"}</b></li><li>Alignment with funder requirements: <b>{active === 0 ? "Eligibility overview" : "Included"}</b></li><li>Submission support: <b>{plan.submission}</b></li><li>Success strategy and guidance: <b>{plan.strategy}</b></li></ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} grant writing package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=Grant%20writing%20and%20application%20support">Contact to order</Link></div></aside>;
}

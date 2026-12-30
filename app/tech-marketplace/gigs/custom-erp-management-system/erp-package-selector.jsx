"use client";

import Link from "next/link";

const plan = { name: "Basic", price: "$10,000", title: "Module Prototype", delivery: "18 days", description: "one core module — custom ERP management system development: one core module", revisions: "1 Revision" };

const features = [
  "one core module",
  "custom ERP management system development: one core module",
  "Define data models, roles and core operating workflows",
  "Deliver the agreed files with a clear scope and completion checklist",
  "Source code, functional test report and deployment notes",
];

export default function ErpPackageSelector() {
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a custom ERP management system package" style={{ gridTemplateColumns: "1fr" }}><button role="tab" aria-selected="true">{plan.name}</button></div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul>{features.map((label) => <li key={label}>{label}</li>)}<li>{plan.revisions}</li></ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} custom ERP management system package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=Custom%20ERP%20management%20system%20development">Contact to order</Link></div></aside>;
}

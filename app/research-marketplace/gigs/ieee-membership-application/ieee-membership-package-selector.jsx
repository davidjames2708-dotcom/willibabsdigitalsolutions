"use client";

import PackageOrderActions from "@/components/PackageOrderActions";
import { useState } from "react";

const plans = [
  { name: "Basic", price: "$50", title: "Basic Analysis Package", delivery: "2 days", description: "IEEE Regular Membership Registration and Profile setup.", features: ["Membership registration & profile setup", "Application review & submission support"] },
  { name: "Standard", price: "$120", title: "Standard Analysis Package", delivery: "3 days", description: "Eligibility review, CV assessment and documentation checklist.", features: ["Membership registration & profile setup", "Eligibility review & CV assessment", "Documentation checklist", "Application review & submission support"] },
  { name: "Premium", price: "$400", title: "Premium Analysis Package", delivery: "7 days", description: "Full application preparation, professional achievement statements.", features: ["Membership registration & profile setup", "Eligibility review & CV assessment", "Documentation checklist", "Full application preparation", "Application review & submission support"] },
];

export default function IeeeMembershipPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose an IEEE membership application package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul>{plan.features.map((feature) => <li key={feature}>{feature}: <b>&#10003;</b></li>)}</ul><PackageOrderActions title={"I will help you apply for IEEE senior membership for EB1A and O1"} image={"/research-gig-image-25.jpg"} plan={plan} /></div></aside>;
}

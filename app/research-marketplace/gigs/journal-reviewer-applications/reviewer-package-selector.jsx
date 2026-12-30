"use client";

import PackageOrderActions from "@/components/PackageOrderActions";
import { useState } from "react";

const plans = [
  { name: "Basic", price: "$150", title: "Springer Nature reviewer profile", publisher: "Springer Nature", delivery: "5 days", description: "Prepare one reviewer profile and application package for official submission.", documentation: "Application checklist" },
  { name: "Standard", price: "$250", title: "Elsevier reviewer profile", publisher: "Elsevier", delivery: "7 days", description: "Optimise one reviewer profile and prepare publisher-specific application materials.", documentation: "Application and CV guidance" },
  { name: "Premium", price: "$400", title: "IEEE reviewer profile", publisher: "IEEE", delivery: "30 days", description: "Comprehensive reviewer profile preparation and application-readiness support.", documentation: "Application, CV, and research-interest guidance" },
];

export default function ReviewerPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a journal reviewer application package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul><li>Publisher focus: <b>{plan.publisher}</b></li><li>Reviewer applications prepared: <b>1</b></li><li>Reviewer profile support: <b>Included</b></li><li>Supporting documentation: <b>{plan.documentation}</b></li><li>Official submission guidance: <b>Included</b></li></ul><PackageOrderActions title={"I will prepare your academic reviewer profile and journal reviewer applications"} image={"/research-gig-image-15.png"} plan={plan} /></div></aside>;
}

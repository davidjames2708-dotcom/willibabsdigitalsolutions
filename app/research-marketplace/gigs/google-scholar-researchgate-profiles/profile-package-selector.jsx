"use client";

import PackageOrderActions from "@/components/PackageOrderActions";
import { useState } from "react";

const plans = [
  { name: "Basic", price: "$50", title: "Profile review", records: "Up to 10", delivery: "7 days", description: "Review one academic profile and its publication records for clarity, accuracy, and discoverability." },
  { name: "Standard", price: "$100", title: "Profile optimisation", records: "Up to 20", delivery: "14 days", description: "Profile optimisation, publication organisation, and detailed metadata and visibility recommendations." },
  { name: "Premium", price: "$150", title: "Visibility review", records: "Up to 30", delivery: "21 days", description: "A comprehensive profile and publication-record review with detailed visibility recommendations." },
];

export default function ProfilePackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector">
    <div className="research-package-tabs" role="tablist" aria-label="Choose a profile optimisation package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div>
    <div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul><li>Academic profiles: <b>{active === 2 ? "Up to 2" : "1"}</b></li><li>Publication records: <b>{plan.records}</b></li><li>Record verification: <b>Included</b></li><li>Delivery time: <b>{plan.delivery}</b></li></ul><PackageOrderActions title={"I will optimize your Google Scholar and ResearchGate profiles for research visibility"} image={"/research-gig-image-6.jpeg"} plan={plan} /></div>
  </aside>;
}

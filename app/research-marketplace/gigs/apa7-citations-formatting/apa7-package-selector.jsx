"use client";

import PackageOrderActions from "@/components/PackageOrderActions";
import { useState } from "react";

const plans = [
  { name: "Basic", price: "$10", title: "APA 7 Starter", delivery: "3 days", description: "APA 7 formatting including in-text citations, reference list correction, and basic document formatting." },
  { name: "Standard", price: "$40", title: "APA 7 Professional", delivery: "5 days", description: "Complete APA 7 formatting including citations, references, title page, headings, proofreading, and tracked changes." },
  { name: "Premium", price: "$80", title: "APA 7 Complete", delivery: "7 days", description: "Comprehensive APA 7 formatting including citations, references, full document formatting, proofreading, editing, and tracked changes." },
];

export default function Apa7PackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose an APA 7 formatting package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul><li>Tracked changes file: <b>Included</b></li><li>Delivery time: <b>{plan.delivery}</b></li></ul><PackageOrderActions title={"I will fix APA 7 citations, references, and formatting"} image={"/research-gig-image-17.jpg"} plan={plan} /></div></aside>;
}

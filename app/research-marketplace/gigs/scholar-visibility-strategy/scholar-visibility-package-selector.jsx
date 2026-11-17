"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$300", title: "Scholar profile review", articles: "Up to 5", reports: "1", delivery: "30 days", description: "Profile review, publication-record checks, and a tailored research visibility action plan." },
  { name: "Standard", price: "$1,200", title: "Research impact strategy", articles: "Up to 15", reports: "2", delivery: "30 days", description: "Profile optimisation, metadata review, dissemination strategy, and detailed reporting." },
  { name: "Premium", price: "$2,400", title: "Academic authority review", articles: "Up to 30", reports: "3", delivery: "2 months", description: "Comprehensive profile, publication portfolio, visibility strategy, and impact reporting." },
];

export default function ScholarVisibilityPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a research visibility strategy package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul><li>Research articles reviewed: <b>{plan.articles}</b></li><li>Google Scholar profile optimisation: <b>Included</b></li><li>Publication metadata review: <b>Included</b></li><li>Visibility recommendations: <b>Included</b></li><li>Performance reports: <b>{plan.reports}</b></li></ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} Google Scholar research visibility strategy package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=Google%20Scholar%20research%20visibility%20strategy">Contact to order</Link></div></aside>;
}

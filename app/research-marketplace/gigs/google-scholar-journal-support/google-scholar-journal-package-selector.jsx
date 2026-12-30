"use client";

import PackageOrderActions from "@/components/PackageOrderActions";
import { useState } from "react";

const plans = [
  { name: "Basic", price: "$100", title: "Basic", words: "3,000", selection: "No", formatting: "Word document", submission: "No", delivery: "5 days", description: "Edit and format one research paper." },
  { name: "Standard", price: "$200", title: "Standard", words: "4,000", selection: "Yes", formatting: "Word document", submission: "Yes", delivery: "7 days", description: "Prepare one paper and support journal-submission preparation." },
  { name: "Premium", price: "$350", title: "Premium", words: "6,000", selection: "Yes", formatting: "All requested formats", submission: "Yes", delivery: "14 days", description: "Full manuscript preparation and publication-submission support." },
];

export default function GoogleScholarJournalPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a Google Scholar journal publication package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul><li>Number of manuscripts: <b>1</b></li><li>Word count per manuscript: <b>{plan.words}</b></li><li>Journal selection assistance: <b>{plan.selection}</b></li><li>Formatting (journal style): <b>{plan.formatting}</b></li><li>Submission support: <b>{plan.submission}</b></li></ul><PackageOrderActions title={"I will provide Google Scholar journal publication support"} image={"/research-gig-image-16.png"} plan={plan} /></div></aside>;
}

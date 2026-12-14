"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$20", title: "Basic", delivery: "3 days", description: "Professional ATS-friendly resume writing and formatting.", documents: "1", words: "Up to 2,000", keywords: "Basic ATS keyword optimization", coverLetter: "Not included", linkedin: "Not included", revisions: "1 revision round" },
  { name: "Standard", price: "$35", title: "Standard", delivery: "5 days", description: "Professional resume and tailored cover letter writing.", documents: "1", words: "Up to 4,000", keywords: "Advanced ATS keyword optimization", coverLetter: "Tailored cover letter included", linkedin: "Not included", revisions: "2 revision rounds" },
  { name: "Premium", price: "$75", title: "Premium", delivery: "7 days", description: "Complete resume, cover letter and LinkedIn profile optimization.", documents: "2", words: "Up to 6,000 words each", keywords: "Advanced ATS keyword optimization", coverLetter: "Tailored cover letter included", linkedin: "LinkedIn profile optimization included", revisions: "3 revision rounds" },
];

export default function ResumePackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a resume writing package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul><li>Number of documents: <b>{plan.documents}</b></li><li>Word count (per document): <b>{plan.words}</b></li><li>Keyword optimization: <b>{plan.keywords}</b></li><li>Cover letter: <b>{plan.coverLetter}</b></li><li>LinkedIn optimization: <b>{plan.linkedin}</b></li><li>Revision support: <b>{plan.revisions}</b></li></ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} resume writing package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=Resume%20writing%20and%20LinkedIn%20optimization%20support">Contact to order</Link></div></aside>;
}

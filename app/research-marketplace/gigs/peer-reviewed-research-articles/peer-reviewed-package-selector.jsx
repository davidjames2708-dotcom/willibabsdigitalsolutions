"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$100", articles: "1", journals: "1", delivery: "5 days" },
  { name: "Standard", price: "$200", articles: "3", journals: "2", delivery: "7 days" },
  { name: "Premium", price: "$300", articles: "5", journals: "3", delivery: "10 days" },
];

export default function PeerReviewedPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector">
    <div className="research-package-tabs" role="tablist" aria-label="Choose a peer-reviewed research article package">
      {plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}
    </div>
    <div className="research-package-selected">
      <div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div>
      <h3>Research article writing and editing support</h3>
      <p>Support for {plan.articles} {plan.articles === "1" ? "article" : "articles"}, from manuscript preparation to submission guidance.</p>
      <ul><li>Articles included: <b>{plan.articles}</b></li><li>Word count per article: <b>5,000</b></li><li>Journal selection assistance: <b>{plan.journals}</b></li><li>Formatting support: <b>Included</b></li><li>Delivery time: <b>{plan.delivery}</b></li></ul>
      <Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} peer-reviewed research article package`)}`}>Continue to order ({plan.price})</Link>
      <Link className="research-package-contact" href="/contact?project=Peer-reviewed%20research%20article%20support">Contact to order</Link>
    </div>
  </aside>;
}

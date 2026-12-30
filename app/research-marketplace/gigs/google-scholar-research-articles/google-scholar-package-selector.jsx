"use client";

import PackageOrderActions from "@/components/PackageOrderActions";
import { useState } from "react";

const plans = [
  { name: "Basic", price: "$80", articles: "1", journals: "1", delivery: "5 days" },
  { name: "Standard", price: "$100", articles: "3", journals: "2", delivery: "7 days" },
  { name: "Premium", price: "$150", articles: "5", journals: "3", delivery: "10 days" },
];

export default function GoogleScholarPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector">
    <div className="research-package-tabs" role="tablist" aria-label="Choose a Google Scholar package">
      {plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}
    </div>
    <div className="research-package-selected">
      <div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div>
      <h3>Research article publication support</h3>
      <p>Support for {plan.articles} {plan.articles === "1" ? "article" : "articles"}, from manuscript preparation to submission guidance.</p>
      <ul><li>Articles included: <b>{plan.articles}</b></li><li>Word count per article: <b>5,000</b></li><li>Journal selection assistance: <b>{plan.journals}</b></li><li>Delivery time: <b>{plan.delivery}</b></li></ul>
      <PackageOrderActions title={"I will write and publish research articles in Google Scholar Indexed Journals"} image={"/research-gig-image-3.png"} plan={plan} />
    </div>
  </aside>;
}

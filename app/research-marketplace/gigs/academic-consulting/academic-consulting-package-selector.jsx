"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$25", title: "Bronze package", consultation: "30-minute academic consultation", review: "Review of up to 5 pages", delivery: "5 days" },
  { name: "Standard", price: "$50", title: "Silver package", consultation: "60-minute academic consultation", review: "Review of up to 15 pages", delivery: "7 days" },
  { name: "Premium", price: "$75", title: "Gold package", consultation: "90-minute academic consultation", review: "Review of up to 30 pages", delivery: "10 days" },
];

export default function AcademicConsultingPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose an academic consulting package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>Professional academic consulting tailored to your research project and requirements.</p><ul><li>Academic consultation: <b>{plan.consultation}</b></li><li>Document review: <b>{plan.review}</b></li><li>Research and methodology guidance: <b>Included</b></li><li>Referencing and formatting guidance: <b>Included</b></li></ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} academic consulting package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=Academic%20consulting%20and%20research%20support">Contact to order</Link></div></aside>;
}

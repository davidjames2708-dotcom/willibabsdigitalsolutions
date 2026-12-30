"use client";

import PackageOrderActions from "@/components/PackageOrderActions";
import { useState } from "react";

const plans = [
  { name: "Basic", price: "$300", title: "Starter App", delivery: "7 days", description: "A simple, user-friendly mobile app with essential features." },
  { name: "Standard", price: "$1,500", title: "Business App", delivery: "21 days", description: "A functional business app with custom design and integrations." },
  { name: "Premium", price: "$7,000", title: "Enterprise App", delivery: "45 days", description: "A full-featured, scalable mobile application with advanced integrations, custom backend, and priority support." },
];

export default function AppDevelopmentPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose an app development package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul><li>Android and/or iOS development: <b>&#10003;</b></li><li>Modern and user-friendly design: <b>&#10003;</b></li><li>Core features and functionality: <b>&#10003;</b></li><li>API integration (optional): <b>&#10003;</b></li><li>App store submission (optional): <b>&#10003;</b></li><li>Maintenance and support (optional): <b>&#10003;</b></li></ul><PackageOrderActions title={"I will develop a professional mobile app for your business"} image={"/tech-gig-image-1.png"} plan={plan} /></div></aside>;
}

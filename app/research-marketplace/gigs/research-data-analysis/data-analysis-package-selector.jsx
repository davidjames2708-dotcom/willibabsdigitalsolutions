"use client";

import { useState } from "react";
import Link from "next/link";

const plans = [
  { name: "Basic", price: "$50", title: "Basic analysis", rows: "500", software: null, delivery: "3 days", description: "I will clean and analyze up to 500 data rows, conduct descriptive statistical analysis, generate 3 professional charts, and deliver a concise report with clear interpretations of the findings." },
  { name: "Standard", price: "$150", title: "Standard analysis", rows: "2,000", software: "check", delivery: "5 days", description: "I will clean and analyze up to 2,000 data rows, conduct 3 statistical tests and 1 regression analysis, create 6 professional charts, and deliver a comprehensive report with detailed interpretations and actionable insights." },
  { name: "Premium", price: "$330", title: "Premium analysis", rows: "5,000", software: "check", delivery: "7 days", description: "I will clean and analyze up to 5,000 data rows, conduct 6 statistical tests, develop up to 3 regression models, create 10 professional data visualizations, and deliver a comprehensive report featuring detailed interpretations, key findings, and actionable recommendations." },
];

export default function DataAnalysisPackageSelector() {
  const [active, setActive] = useState(0);
  const plan = plans[active];
  return <aside className="research-package-selector"><div className="research-package-tabs" role="tablist" aria-label="Choose a data analysis package">{plans.map((item, index) => <button key={item.name} role="tab" aria-selected={active === index} onClick={() => setActive(index)}>{item.name}</button>)}</div><div className="research-package-selected"><div className="research-package-price"><strong>{plan.price}</strong><span>{plan.delivery} delivery</span></div><h3>{plan.title}</h3><p>{plan.description}</p><ul><li>Data type (survey, experiment, etc.): <b>&#10003;</b></li>{plan.software ? <li>Software (SPSS, R, Python, etc.): <b>&#10003;</b></li> : null}<li>Number of analyses/tests: <b>{plan.rows}</b></li><li>Visualizations and charts: <b>YES</b></li><li>Interpretation of results: <b>&#10003;</b></li><li>Final report (Word/PDF): <b>&#10003;</b></li></ul><Link className="research-package-order" href={`/contact?project=${encodeURIComponent(`${plan.name} research data analysis package`)}`}>Continue to order ({plan.price})</Link><Link className="research-package-contact" href="/contact?project=Research%20data%20analysis%20support">Contact to order</Link></div></aside>;
}

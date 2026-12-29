import Link from "next/link";
import PowerAppsPackageSelector from "./power-apps-package-selector";
import "../../../research-marketplace/research-marketplace.css";
import ShareButtons from "../../../research-marketplace/share-buttons";

export const metadata = {
  title: "I will develop a Microsoft Power Apps application | Willibabs Digital Solutions",
  description: "Microsoft Power Apps application development — data entities, user screens, workflow logic, permissions, integrations, handover and a simple user guide.",
  openGraph: {
    title: "I will develop a Microsoft Power Apps application | Willibabs Digital Solutions",
    description: "Microsoft Power Apps application development — data entities, user screens, workflow logic, permissions, integrations, handover and a simple user guide.",
    url: "https://willibabsdigitalsolutions.com/tech-marketplace/gigs/microsoft-power-apps-application",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/tech-gig-image-21.png", alt: "Microsoft Power Apps application development service artwork" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "I will develop a Microsoft Power Apps application | Willibabs Digital Solutions",
    description: "Microsoft Power Apps application development — data entities, user screens, workflow logic, permissions, integrations, handover and a simple user guide.",
    images: ["/tech-gig-image-21.png"],
  },
};

const faqs = [
  ["What is included in microsoft power apps application development?", "Every package includes modeling the agreed data entities and user screens, delivering the agreed files with a clear scope and completion checklist, and providing a configured low-code app/workflow and a simple user guide. Standard and Premium also include building workflow logic using the named no-code platform, while Premium includes testing permissions, integrations and handover."],
  ["What do you need from me before you start?", "Your materials and desired scope. Please message me before placing an order so the work can be scoped clearly."],
  ["Can this connect to my existing tools?", "Yes, where scoped. Please share the tools you need to connect before ordering so the integration scope can be confirmed."],
  ["Can you adjust the package for a larger or more complex project?", "Yes. Please message me with your materials and desired scope before placing an order."],
];

export default function MicrosoftPowerAppsApplicationGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/tech-marketplace">Tech Marketplace</Link><span>&#8250;</span><span>AI &amp; Automation</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/tech-gig-image-21.png" alt="Microsoft Power Apps application development service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will develop a Microsoft Power Apps application</h1><ShareButtons /></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p><strong>You can ship useful software faster without unnecessary complexity.</strong> I build microsoft power apps application development around your real processes and chosen platform.</p>
          <h3>WHAT THIS SERVICE INCLUDES:</h3>
          <ul className="research-gig-bullet-list">
            <li>Model the agreed data entities and user screens.</li>
            <li>Build workflow logic using the named no-code platform.</li>
            <li>Test permissions, integrations and handover.</li>
            <li>Deliver the agreed files with a clear scope and completion checklist.</li>
          </ul>
          <p><strong>Deliverables:</strong> Configured low-code app/workflow and a simple user guide.</p>
          <p>Paid platform plans, extensions and API charges are excluded. Any third-party fees, official charges, advertising budgets, subscriptions or licensing costs must be agreed separately.</p>
          <p><Link href="/contact?project=Microsoft%20Power%20Apps%20application%20development"><strong>Please message me</strong></Link> with your materials and desired scope before placing an order.</p>
        </section>
        <section className="research-gig-content-section research-faq" aria-labelledby="power-apps-faq-title"><div className="research-faq-heading"><h2 id="power-apps-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <PowerAppsPackageSelector />
    </div>
  </main>;
}

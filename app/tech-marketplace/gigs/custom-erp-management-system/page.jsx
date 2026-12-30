import Link from "next/link";
import ErpPackageSelector from "./erp-package-selector";
import "../../../research-marketplace/research-marketplace.css";
import ShareButtons from "../../../research-marketplace/share-buttons";

export const metadata = {
  title: "I will develop a custom ERP management system | Willibabs Digital Solutions",
  description: "Custom ERP management system development — data models, roles, operating workflows, scoped web application modules, permissions, reports and documentation.",
  openGraph: {
    title: "I will develop a custom ERP management system | Willibabs Digital Solutions",
    description: "Custom ERP management system development — data models, roles, operating workflows, scoped web application modules, permissions, reports and documentation.",
    url: "https://willibabsdigitalsolutions.com/tech-marketplace/gigs/custom-erp-management-system",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/tech-gig-image-25.png", alt: "Custom ERP management system development service artwork" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "I will develop a custom ERP management system | Willibabs Digital Solutions",
    description: "Custom ERP management system development — data models, roles, operating workflows, scoped web application modules, permissions, reports and documentation.",
    images: ["/tech-gig-image-25.png"],
  },
};

const faqs = [
  ["What is included in custom erp management system development?", "The Basic package includes one core module, custom ERP management system development for that module, defining data models, roles and core operating workflows, delivering the agreed files with a clear scope and completion checklist, and providing source code, a functional test report and deployment notes."],
  ["What do you need from me before you start?", "Your materials and desired scope. Please message me before placing an order so the work can be scoped clearly."],
  ["Can you integrate this with my current system?", "Yes, where scoped. Please share your current system details before ordering so the integration scope can be confirmed."],
  ["Can you adjust the package for a larger or more complex project?", "Yes. Please message me with your materials and desired scope before placing an order."],
];

export default function CustomErpManagementSystemGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/tech-marketplace">Tech Marketplace</Link><span>&#8250;</span><span>Web Apps &amp; Dashboards</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/tech-gig-image-25.png" alt="Custom ERP management system development service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will develop a custom ERP management system</h1><ShareButtons /></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p><strong>Custom software should reflect your actual business operations.</strong> I develop custom erp management system development with defined features, responsibilities and tests.</p>
          <h3>WHAT THIS SERVICE INCLUDES:</h3>
          <ul className="research-gig-bullet-list">
            <li>Define data models, roles and core operating workflows.</li>
            <li>Build the scoped web application modules.</li>
            <li>Test permissions, reports and documentation.</li>
            <li>Deliver the agreed files with a clear scope and completion checklist.</li>
          </ul>
          <p><strong>Deliverables:</strong> Source code, functional test report and deployment notes.</p>
          <p>Complex features outside the written scope require a separate estimate. Any third-party fees, official charges, advertising budgets, subscriptions or licensing costs must be agreed separately.</p>
          <p><Link href="/contact?project=Custom%20ERP%20management%20system%20development"><strong>Please message me</strong></Link> with your materials and desired scope before placing an order.</p>
        </section>
        <section className="research-gig-content-section research-faq" aria-labelledby="erp-faq-title"><div className="research-faq-heading"><h2 id="erp-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <ErpPackageSelector />
    </div>
  </main>;
}

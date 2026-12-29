import Link from "next/link";
import SubscriptionPackageSelector from "./subscription-package-selector";
import "../../../research-marketplace/research-marketplace.css";
import ShareButtons from "../../../research-marketplace/share-buttons";

export const metadata = {
  title: "I will develop a subscriptionbased web application | Willibabs Digital Solutions",
  description: "Subscription-based web application development — MVP feature boundaries, acceptance tests, reusable architecture, authentication, billing or user management where scoped.",
  openGraph: {
    title: "I will develop a subscriptionbased web application | Willibabs Digital Solutions",
    description: "Subscription-based web application development — MVP feature boundaries, acceptance tests, reusable architecture, authentication, billing or user management where scoped.",
    url: "https://willibabsdigitalsolutions.com/tech-marketplace/gigs/subscriptionbased-web-application",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/tech-gig-image-22.png", alt: "Subscription-based web application development service artwork" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "I will develop a subscriptionbased web application | Willibabs Digital Solutions",
    description: "Subscription-based web application development — MVP feature boundaries, acceptance tests, reusable architecture, authentication, billing or user management where scoped.",
    images: ["/tech-gig-image-22.png"],
  },
};

const packages = [
  { name: "Basic", price: "$5,000", delivery: "18 days", modules: "One core module", revisions: "1 Revision" },
  { name: "Standard", price: "$12,000", delivery: "38 days", modules: "Up to 3 core modules", revisions: "2 Revisions" },
  { name: "Premium", price: "$25,000", delivery: "58 days", modules: "Up to 6 core modules", revisions: "3 Revisions" },
];

const tableRows = [
  ["Subscription-based web application development", true, true, true],
  ["Define MVP feature boundaries and acceptance tests", true, true, true],
  ["Build front-end/back-end with reusable architecture", false, true, true],
  ["Verify authentication, billing or user management where scoped", false, false, true],
  ["Deliver the agreed files with a clear scope and completion checklist", true, true, true],
  ["Source code, functional test report and deployment notes", true, true, true],
];

const faqs = [
  ["What is included in subscription-based web application development?", "Every package includes defining MVP feature boundaries and acceptance tests, delivering the agreed files with a clear scope and completion checklist, and providing source code, a functional test report and deployment notes. Standard and Premium also include building the front-end/back-end with reusable architecture, while Premium includes verifying authentication, billing or user management where scoped."],
  ["What do you need from me before you start?", "Your materials and desired scope. Please message me before placing an order so the work can be scoped clearly."],
  ["Can you integrate this with my current system?", "Yes, where scoped. Please share your current system details before ordering so the integration scope can be confirmed."],
  ["Can you adjust the package for a larger or more complex project?", "Yes. Please message me with your materials and desired scope before placing an order."],
];

export default function SubscriptionbasedWebApplicationGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/tech-marketplace">Tech Marketplace</Link><span>&#8250;</span><span>Web Apps &amp; Dashboards</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/tech-gig-image-22.png" alt="Subscription-based web application development service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will develop a subscriptionbased web application</h1><ShareButtons /></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p><strong>Custom software should reflect your actual business operations.</strong> I develop subscription-based web application development with defined features, responsibilities and tests.</p>
          <h3>WHAT THIS SERVICE INCLUDES:</h3>
          <ul className="research-gig-bullet-list">
            <li>Define MVP feature boundaries and acceptance tests.</li>
            <li>Build front-end/back-end with reusable architecture.</li>
            <li>Verify authentication, billing or user management where scoped.</li>
            <li>Deliver the agreed files with a clear scope and completion checklist.</li>
          </ul>
          <p><strong>Deliverables:</strong> Source code, functional test report and deployment notes.</p>
          <p>Complex features outside the written scope require a separate estimate. Any third-party fees, official charges, advertising budgets, subscriptions or licensing costs must be agreed separately.</p>
          <p><Link href="/contact?project=Subscription-based%20web%20application%20development"><strong>Please message me</strong></Link> with your materials and desired scope before placing an order.</p>
        </section>
        <section className="research-gig-content-section" aria-labelledby="subscription-packages-title"><h2 id="subscription-packages-title">Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody>{tableRows.map(([feature, basic, standard, premium]) => <tr key={feature}><th>{feature}</th>{[basic, standard, premium].map((included, index) => <td key={index}>{included ? <strong>&#10003;</strong> : "—"}</td>)}</tr>)}<tr><th>Core modules</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.modules}</td>)}</tr><tr><th>Revisions</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.revisions}</td>)}</tr><tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
        <section className="research-gig-content-section research-faq" aria-labelledby="subscription-faq-title"><div className="research-faq-heading"><h2 id="subscription-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <SubscriptionPackageSelector />
    </div>
  </main>;
}

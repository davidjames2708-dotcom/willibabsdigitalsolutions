import Link from "next/link";
import BillingPackageSelector from "./billing-package-selector";
import "../../../research-marketplace/research-marketplace.css";
import ShareButtons from "../../../research-marketplace/share-buttons";

export const metadata = {
  title: "I will develop a custom payment and billing system | Willibabs Digital Solutions",
  description: "Custom payment and billing system development — secure endpoint behavior, scoped integrations, validation rules, tests, deployment notes and API documentation.",
  openGraph: {
    title: "I will develop a custom payment and billing system | Willibabs Digital Solutions",
    description: "Custom payment and billing system development — secure endpoint behavior, scoped integrations, validation rules, tests, deployment notes and API documentation.",
    url: "https://willibabsdigitalsolutions.com/tech-marketplace/gigs/custom-payment-billing-system",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/tech-gig-image-19.png", alt: "Custom payment and billing system development service artwork" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "I will develop a custom payment and billing system | Willibabs Digital Solutions",
    description: "Custom payment and billing system development — secure endpoint behavior, scoped integrations, validation rules, tests, deployment notes and API documentation.",
    images: ["/tech-gig-image-19.png"],
  },
};

const faqs = [
  ["What is included in custom payment and billing system development?", "Every package includes designing data contracts and secure endpoint behavior, delivering the agreed files with a clear scope and completion checklist, and providing source code, a functional test report and deployment notes. Standard and Premium also include implementing scoped integrations and validation rules, while Premium includes tests, deployment notes and API documentation."],
  ["What do you need from me before you start?", "Your materials and desired scope. Please message me before placing an order so the work can be scoped clearly."],
  ["Can you integrate this with my current system?", "Yes. Scoped integrations and validation rules are included from the Standard package upward. Please share your current system details before ordering so the integration scope can be confirmed."],
  ["Can you adjust the package for a larger or more complex project?", "Yes. Please message me with your materials and desired scope before placing an order."],
];

export default function CustomPaymentBillingSystemGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/tech-marketplace">Tech Marketplace</Link><span>&#8250;</span><span>Fintech Solutions</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/tech-gig-image-19.png" alt="Custom payment and billing system development service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will develop a custom payment and billing system</h1><ShareButtons /></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p><strong>Custom software should reflect your actual business operations.</strong> I develop custom payment and billing system development with defined features, responsibilities and tests.</p>
          <h3>WHAT THIS SERVICE INCLUDES:</h3>
          <ul className="research-gig-bullet-list">
            <li>Design data contracts and secure endpoint behavior.</li>
            <li>Implement scoped integrations and validation rules.</li>
            <li>Deliver tests, deployment notes and API documentation.</li>
            <li>Deliver the agreed files with a clear scope and completion checklist.</li>
          </ul>
          <p><strong>Deliverables:</strong> Source code, functional test report and deployment notes.</p>
          <p>Complex features outside the written scope require a separate estimate. Any third-party fees, official charges, advertising budgets, subscriptions or licensing costs must be agreed separately.</p>
          <p><Link href="/contact?project=Custom%20payment%20and%20billing%20system%20development"><strong>Please message me</strong></Link> with your materials and desired scope before placing an order.</p>
        </section>
        <section className="research-gig-content-section research-faq" aria-labelledby="billing-faq-title"><div className="research-faq-heading"><h2 id="billing-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <BillingPackageSelector />
    </div>
  </main>;
}

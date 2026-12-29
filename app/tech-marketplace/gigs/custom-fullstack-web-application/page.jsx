import Link from "next/link";
import FullstackPackageSelector from "./fullstack-package-selector";
import "../../../research-marketplace/research-marketplace.css";
import ShareButtons from "../../../research-marketplace/share-buttons";

export const metadata = {
  title: "I will develop a custom fullstack web application | Willibabs Digital Solutions",
  description: "Custom full-stack web application development — MVP feature boundaries, acceptance tests, reusable architecture, authentication, billing or user management where scoped.",
  openGraph: {
    title: "I will develop a custom fullstack web application | Willibabs Digital Solutions",
    description: "Custom full-stack web application development — MVP feature boundaries, acceptance tests, reusable architecture, authentication, billing or user management where scoped.",
    url: "https://willibabsdigitalsolutions.com/tech-marketplace/gigs/custom-fullstack-web-application",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/tech-gig-image-20.png", alt: "Custom full-stack web application development service artwork" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "I will develop a custom fullstack web application | Willibabs Digital Solutions",
    description: "Custom full-stack web application development — MVP feature boundaries, acceptance tests, reusable architecture, authentication, billing or user management where scoped.",
    images: ["/tech-gig-image-20.png"],
  },
};

const faqs = [
  ["What is included in custom full-stack web application development?", "Every package includes defining MVP feature boundaries and acceptance tests, delivering the agreed files with a clear scope and completion checklist, and providing source code, a functional test report and deployment notes. Standard and Premium also include building the front-end/back-end with reusable architecture, while Premium includes verifying authentication, billing or user management where scoped."],
  ["What do you need from me before you start?", "Your materials and desired scope. Please message me before placing an order so the work can be scoped clearly."],
  ["Can you integrate this with my current system?", "Yes, where scoped. Please share your current system details before ordering so the integration scope can be confirmed."],
  ["Can you adjust the package for a larger or more complex project?", "Yes. Please message me with your materials and desired scope before placing an order."],
];

export default function CustomFullstackWebApplicationGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/tech-marketplace">Tech Marketplace</Link><span>&#8250;</span><span>Web Apps &amp; Dashboards</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/tech-gig-image-20.png" alt="Custom full-stack web application development service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will develop a custom fullstack web application</h1><ShareButtons /></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p><strong>Custom software should reflect your actual business operations.</strong> I develop custom full-stack web application development with defined features, responsibilities and tests.</p>
          <h3>WHAT THIS SERVICE INCLUDES:</h3>
          <ul className="research-gig-bullet-list">
            <li>Define MVP feature boundaries and acceptance tests.</li>
            <li>Build front-end/back-end with reusable architecture.</li>
            <li>Verify authentication, billing or user management where scoped.</li>
            <li>Deliver the agreed files with a clear scope and completion checklist.</li>
          </ul>
          <p><strong>Deliverables:</strong> Source code, functional test report and deployment notes.</p>
          <p>Complex features outside the written scope require a separate estimate. Any third-party fees, official charges, advertising budgets, subscriptions or licensing costs must be agreed separately.</p>
          <p><Link href="/contact?project=Custom%20full-stack%20web%20application%20development"><strong>Please message me</strong></Link> with your materials and desired scope before placing an order.</p>
        </section>
        <section className="research-gig-content-section research-faq" aria-labelledby="fullstack-faq-title"><div className="research-faq-heading"><h2 id="fullstack-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <FullstackPackageSelector />
    </div>
  </main>;
}

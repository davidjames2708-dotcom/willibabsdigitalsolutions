import Link from "next/link";
import RealEstatePackageSelector from "./real-estate-package-selector";
import "../../../research-marketplace/research-marketplace.css";
import ShareButtons from "../../../research-marketplace/share-buttons";

export const metadata = {
  title: "I will develop a real estate management platform | Willibabs Digital Solutions",
  description: "Real estate management platform development — data models, roles, operating workflows, scoped web application modules, permissions, reports and documentation.",
  openGraph: {
    title: "I will develop a real estate management platform | Willibabs Digital Solutions",
    description: "Real estate management platform development — data models, roles, operating workflows, scoped web application modules, permissions, reports and documentation.",
    url: "https://willibabsdigitalsolutions.com/tech-marketplace/gigs/real-estate-management-platform",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/tech-gig-image-24.png", alt: "Real estate management platform development service artwork" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "I will develop a real estate management platform | Willibabs Digital Solutions",
    description: "Real estate management platform development — data models, roles, operating workflows, scoped web application modules, permissions, reports and documentation.",
    images: ["/tech-gig-image-24.png"],
  },
};

const packages = [
  { name: "Basic", price: "$5,000", delivery: "18 days", modules: "One core module", revisions: "1 Revision" },
  { name: "Standard", price: "$12,000", delivery: "38 days", modules: "Up to 3 core modules", revisions: "2 Revisions" },
  { name: "Premium", price: "$25,000", delivery: "58 days", modules: "Up to 6 core modules", revisions: "3 Revisions" },
];

const tableRows = [
  ["Real estate management platform development", true, true, true],
  ["Define data models, roles and core operating workflows", true, true, true],
  ["Build the scoped web application modules", false, true, true],
  ["Test permissions, reports and documentation", false, false, true],
  ["Deliver the agreed files with a clear scope and completion checklist", true, true, true],
  ["Source code, functional test report and deployment notes", true, true, true],
];

const faqs = [
  ["What is included in real estate management platform development?", "Every package includes defining data models, roles and core operating workflows, delivering the agreed files with a clear scope and completion checklist, and providing source code, a functional test report and deployment notes. Standard and Premium also include building the scoped web application modules, while Premium includes testing permissions, reports and documentation."],
  ["What do you need from me before you start?", "Your materials and desired scope. Please message me before placing an order so the work can be scoped clearly."],
  ["Can you integrate this with my current system?", "Yes, where scoped. Please share your current system details before ordering so the integration scope can be confirmed."],
  ["Can you adjust the package for a larger or more complex project?", "Yes. Please message me with your materials and desired scope before placing an order."],
];

export default function RealEstateManagementPlatformGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/tech-marketplace">Tech Marketplace</Link><span>&#8250;</span><span>Web Apps &amp; Dashboards</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/tech-gig-image-24.png" alt="Real estate management platform development service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will develop a real estate management platform</h1><ShareButtons /></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p><strong>Custom software should reflect your actual business operations.</strong> I develop real estate management platform development with defined features, responsibilities and tests.</p>
          <h3>WHAT THIS SERVICE INCLUDES:</h3>
          <ul className="research-gig-bullet-list">
            <li>Define data models, roles and core operating workflows.</li>
            <li>Build the scoped web application modules.</li>
            <li>Test permissions, reports and documentation.</li>
            <li>Deliver the agreed files with a clear scope and completion checklist.</li>
          </ul>
          <p><strong>Deliverables:</strong> Source code, functional test report and deployment notes.</p>
          <p>Complex features outside the written scope require a separate estimate. Any third-party fees, official charges, advertising budgets, subscriptions or licensing costs must be agreed separately.</p>
          <p><Link href="/contact?project=Real%20estate%20management%20platform%20development"><strong>Please message me</strong></Link> with your materials and desired scope before placing an order.</p>
        </section>
        <section className="research-gig-content-section" aria-labelledby="real-estate-packages-title"><h2 id="real-estate-packages-title">Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody>{tableRows.map(([feature, basic, standard, premium]) => <tr key={feature}><th>{feature}</th>{[basic, standard, premium].map((included, index) => <td key={index}>{included ? <strong>&#10003;</strong> : "—"}</td>)}</tr>)}<tr><th>Core modules</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.modules}</td>)}</tr><tr><th>Revisions</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.revisions}</td>)}</tr><tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
        <section className="research-gig-content-section research-faq" aria-labelledby="real-estate-faq-title"><div className="research-faq-heading"><h2 id="real-estate-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <RealEstatePackageSelector />
    </div>
  </main>;
}

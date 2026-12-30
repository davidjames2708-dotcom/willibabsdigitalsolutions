import Link from "next/link";
import HrManagementPackageSelector from "./hr-management-package-selector";
import "../../../research-marketplace/research-marketplace.css";
import ShareButtons from "../../../research-marketplace/share-buttons";

export const metadata = {
  title: "I will develop a custom HR management application | Willibabs Digital Solutions",
  description: "Custom HR management application development — data models, roles, operating workflows, scoped web application modules, permissions, reports and documentation.",
  openGraph: {
    title: "I will develop a custom HR management application | Willibabs Digital Solutions",
    description: "Custom HR management application development — data models, roles, operating workflows, scoped web application modules, permissions, reports and documentation.",
    url: "https://willibabsdigitalsolutions.com/tech-marketplace/gigs/custom-hr-management-application",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/tech-gig-image-28.png", alt: "Custom HR management application development service artwork" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "I will develop a custom HR management application | Willibabs Digital Solutions",
    description: "Custom HR management application development — data models, roles, operating workflows, scoped web application modules, permissions, reports and documentation.",
    images: ["/tech-gig-image-28.png"],
  },
};

const packages = [
  { name: "Basic", title: "Module Prototype", price: "$5,000", delivery: "18 days", modules: "one core module", revisions: "1 Revision" },
  { name: "Standard", title: "Functional Web MVP", price: "$12,000", delivery: "38 days", modules: "up to 3 core modules", revisions: "2 Revisions" },
  { name: "Premium", title: "Advanced Application", price: "$25,000", delivery: "58 days", modules: "up to 6 core modules", revisions: "3 Revisions" },
];

const tableRows = [
  ["custom HR management application development", true, true, true],
  ["Define data models, roles and core operating workflows", true, true, true],
  ["Build the scoped web application modules", false, true, true],
  ["Test permissions, reports and documentation", false, false, true],
  ["Deliver the agreed files with a clear scope and completion checklist", true, true, false],
  ["Source code, functional test report and deployment notes", true, true, true],
];

const faqs = [
  ["What is included in custom hr management application development?", "The agreed custom HR management application scope, source code, a functional test report and deployment notes. Package features depend on the selected tier."],
  ["What do you need from me before you start?", "Your materials and desired scope. Please message me before placing an order so the modules, roles, workflows and reporting requirements can be scoped clearly."],
  ["Can you integrate this with my current system?", "Yes, where scoped. Please share your current system details before ordering so the integration scope can be confirmed."],
  ["Can you adjust the package for a larger or more complex project?", "Yes. Please message me with your materials and desired scope before placing an order."],
];

export default function CustomHrManagementApplicationGig() {
  return (
    <main className="research-marketplace research-gig-detail">
      <nav className="research-gig-breadcrumb">
        <Link href="/">Home</Link>
        <span>&#8250;</span>
        <Link href="/tech-marketplace">Tech Marketplace</Link>
        <span>&#8250;</span>
        <span>Web Apps &amp; Dashboards</span>
      </nav>
      <div className="research-gig-detail-layout">
        <div className="research-gig-detail-main">
          <div className="research-gig-detail-cover">
            <img src="/tech-gig-image-28.png" alt="Custom HR management application development service artwork" />
          </div>
          <div className="research-gig-detail-title">
            <h1>I will develop a custom HR management application</h1>
            <ShareButtons />
          </div>
          <section className="research-gig-content-section">
            <h2>About This Gig</h2>
            <p><strong>Custom software should reflect your actual business operations.</strong> I develop custom hr management application development with defined features, responsibilities and tests.</p>
            <h3>WHAT THIS SERVICE INCLUDES:</h3>
            <ul className="research-gig-bullet-list">
              <li>Define data models, roles and core operating workflows.</li>
              <li>Build the scoped web application modules.</li>
              <li>Test permissions, reports and documentation.</li>
              <li>Deliver the agreed files with a clear scope and completion checklist.</li>
            </ul>
            <p><strong>Deliverables:</strong> Source code, functional test report and deployment notes.</p>
            <p>Complex features outside the written scope require a separate estimate. Any third-party fees, official charges, advertising budgets, subscriptions or licensing costs must be agreed separately.</p>
            <p><Link href="/contact?project=Custom%20HR%20management%20application%20development"><strong>Please message me</strong></Link> with your materials and desired scope before placing an order.</p>
          </section>
          <section className="research-gig-content-section" aria-labelledby="hr-management-packages-title">
            <h2 id="hr-management-packages-title">Compare packages</h2>
            <div className="research-compare-scroll">
              <table className="research-compare-table">
                <thead>
                  <tr>
                    <th>Feature</th>
                    {packages.map((pkg) => (
                      <th key={pkg.name}>{pkg.name}<br /><span>{pkg.title}</span><br /><strong>{pkg.price}</strong></th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th>Core modules</th>
                    {packages.map((pkg) => <td key={pkg.name}>{pkg.modules}</td>)}
                  </tr>
                  {tableRows.map(([feature, basic, standard, premium]) => (
                    <tr key={feature}>
                      <th>{feature}</th>
                      {[basic, standard, premium].map((included, index) => (
                        <td key={index}>{included ? <strong>&#10003;</strong> : "—"}</td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <th>Revisions</th>
                    {packages.map((pkg) => <td key={pkg.name}>{pkg.revisions}</td>)}
                  </tr>
                  <tr>
                    <th>Delivery time</th>
                    {packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
          <section className="research-gig-content-section research-faq" aria-labelledby="hr-management-faq-title">
            <div className="research-faq-heading">
              <h2 id="hr-management-faq-title">Frequently Asked Questions</h2>
            </div>
            <div className="research-faq-grid">
              {faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
        <HrManagementPackageSelector />
      </div>
    </main>
  );
}

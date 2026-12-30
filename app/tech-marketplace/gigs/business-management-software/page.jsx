import Link from "next/link";
import BusinessSoftwarePackageSelector from "./business-software-package-selector";
import "../../../research-marketplace/research-marketplace.css";
import ShareButtons from "../../../research-marketplace/share-buttons";

export const metadata = {
  title: "I will develop and customize your business management software | Willibabs Digital Solutions",
  description: "Business management software development — technical specifications, acceptance criteria, agreed software modules, integration points, role permissions and source documentation.",
  openGraph: {
    title: "I will develop and customize your business management software | Willibabs Digital Solutions",
    description: "Business management software development — technical specifications, acceptance criteria, agreed software modules, integration points, role permissions and source documentation.",
    url: "https://willibabsdigitalsolutions.com/tech-marketplace/gigs/business-management-software",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/tech-gig-image-26.png", alt: "Business management software development service artwork" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "I will develop and customize your business management software | Willibabs Digital Solutions",
    description: "Business management software development — technical specifications, acceptance criteria, agreed software modules, integration points, role permissions and source documentation.",
    images: ["/tech-gig-image-26.png"],
  },
};

const packages = [
  { name: "Basic", title: "Module Prototype", price: "$3,000", delivery: "14 days", modules: "one core module", revisions: "1 Revision" },
  { name: "Standard", title: "Functional Web MVP", price: "$7,500", delivery: "38 days", modules: "up to 3 core modules", revisions: "2 Revisions" },
  { name: "Premium", title: "Advanced Application", price: "$15,000", delivery: "58 days", modules: "up to 6 core modules", revisions: "3 Revisions" },
];

const tableRows = [
  ["and customize your business management software development", true, true, true],
  ["Define technical specifications and acceptance criteria", true, true, true],
  ["Develop agreed software modules and integration points", false, true, true],
  ["Test role permissions and provide source documentation", false, false, true],
  ["Deliver the agreed files with a clear scope and completion checklist", true, true, false],
  ["Source code, functional test report and deployment notes", true, true, true],
];

const faqs = [
  ["What deliverables are included in this gig?", "Source code, functional test report and deployment notes."],
  ["What do you need from me before you start?", "Your materials and desired scope. Please message me before placing an order so the work can be scoped clearly."],
  ["Can you integrate this with my current system?", "Yes, where scoped. Please share your current system details before ordering so the integration scope can be confirmed."],
  ["Can you adjust the package for a larger or more complex project?", "Yes. Please message me with your materials and desired scope before placing an order."],
];

export default function BusinessManagementSoftwareGig() {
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
            <img src="/tech-gig-image-26.png" alt="Business management software development service artwork" />
          </div>
          <div className="research-gig-detail-title">
            <h1>I will develop and customize your business management software</h1>
            <ShareButtons />
          </div>
          <section className="research-gig-content-section">
            <h2>About This Gig</h2>
            <p><strong>Custom software should reflect your actual business operations.</strong> I develop and customize your business management software development with defined features, responsibilities and tests.</p>
            <h3>WHAT THIS SERVICE INCLUDES:</h3>
            <ul className="research-gig-bullet-list">
              <li>Define technical specifications and acceptance criteria.</li>
              <li>Develop agreed software modules and integration points.</li>
              <li>Test role permissions and provide source documentation.</li>
              <li>Deliver the agreed files with a clear scope and completion checklist.</li>
            </ul>
            <p><strong>Deliverables:</strong> Source code, functional test report and deployment notes.</p>
            <p>Complex features outside the written scope require a separate estimate. Any third-party fees, official charges, advertising budgets, subscriptions or licensing costs must be agreed separately.</p>
            <p><Link href="/contact?project=Business%20management%20software%20development"><strong>Please message me</strong></Link> with your materials and desired scope before placing an order.</p>
          </section>
          <section className="research-gig-content-section" aria-labelledby="business-software-packages-title">
            <h2 id="business-software-packages-title">Compare packages</h2>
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
          <section className="research-gig-content-section research-faq" aria-labelledby="business-software-faq-title">
            <div className="research-faq-heading">
              <h2 id="business-software-faq-title">Frequently Asked Questions</h2>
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
        <BusinessSoftwarePackageSelector />
      </div>
    </main>
  );
}

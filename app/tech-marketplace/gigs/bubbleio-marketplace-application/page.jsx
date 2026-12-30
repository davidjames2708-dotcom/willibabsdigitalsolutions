import Link from "next/link";
import BubbleioMarketplacePackageSelector from "./bubbleio-marketplace-package-selector";
import "../../../research-marketplace/research-marketplace.css";
import ShareButtons from "../../../research-marketplace/share-buttons";

export const metadata = {
  title: "I will develop a Bubbleio marketplace application | Willibabs Digital Solutions",
  description: "Bubble.io marketplace application development — data entities, user screens, workflow logic, permissions, integrations and handover.",
  openGraph: {
    title: "I will develop a Bubbleio marketplace application | Willibabs Digital Solutions",
    description: "Bubble.io marketplace application development — data entities, user screens, workflow logic, permissions, integrations and handover.",
    url: "https://willibabsdigitalsolutions.com/tech-marketplace/gigs/bubbleio-marketplace-application",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/tech-gig-image-27.png", alt: "Bubble.io marketplace application development service artwork" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "I will develop a Bubbleio marketplace application | Willibabs Digital Solutions",
    description: "Bubble.io marketplace application development — data entities, user screens, workflow logic, permissions, integrations and handover.",
    images: ["/tech-gig-image-27.png"],
  },
};

const packages = [
  { name: "Basic", title: "No-Code Starter", price: "$5,000", delivery: "12 days", scope: "one simple workflow or 2 screens", revisions: "1 Revision" },
  { name: "Standard", title: "Working No-Code App", price: "$12,000", delivery: "26 days", scope: "up to 3 workflows or 6 screens", revisions: "2 Revisions" },
  { name: "Premium", title: "Integrated No-Code Solution", price: "$25,000", delivery: "38 days", scope: "up to 6 workflows or 12 screens", revisions: "3 Revisions" },
];

const tableRows = [
  ["Bubble.io marketplace application development", true, true, true],
  ["Model the agreed data entities and user screens", true, true, true],
  ["Build workflow logic using the named no-code platform", false, true, true],
  ["Test permissions, integrations and handover", false, false, true],
  ["Deliver the agreed files with a clear scope and completion checklist", true, true, false],
  ["Configured low-code app/workflow and a simple user guide", true, true, true],
];

const faqs = [
  ["What is included in bubble.io marketplace application development?", "The agreed Bubble.io marketplace application scope, configured low-code app/workflow, and a simple user guide. Package features depend on the selected tier."],
  ["What do you need from me before you start?", "Your materials and desired scope. Please message me before placing an order so the workflows, screens, data entities and platform requirements can be scoped clearly."],
  ["Can this connect to my existing tools?", "Yes, where scoped. Please share your existing tools and integration requirements before ordering so the connection scope can be confirmed."],
  ["Can you adjust the package for a larger or more complex project?", "Yes. Please message me with your materials and desired scope before placing an order."],
];

export default function BubbleioMarketplaceApplicationGig() {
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
            <img src="/tech-gig-image-27.png" alt="Bubble.io marketplace application development service artwork" />
          </div>
          <div className="research-gig-detail-title">
            <h1>I will develop a Bubbleio marketplace application</h1>
            <ShareButtons />
          </div>
          <section className="research-gig-content-section">
            <h2>About This Gig</h2>
            <p>You can ship useful software faster without unnecessary complexity. I build bubble.io marketplace application development around your real processes and chosen platform.</p>
            <h3>WHAT THIS SERVICE INCLUDES:</h3>
            <ul className="research-gig-bullet-list">
              <li>Model the agreed data entities and user screens.</li>
              <li>Build workflow logic using the named no-code platform.</li>
              <li>Test permissions, integrations and handover.</li>
              <li>Deliver the agreed files with a clear scope and completion checklist.</li>
            </ul>
            <p><strong>Deliverables:</strong> Configured low-code app/workflow and a simple user guide.</p>
            <p>Paid platform plans, extensions and API charges are excluded. Any third-party fees, official charges, advertising budgets, subscriptions or licensing costs must be agreed separately.</p>
            <p><Link href="/contact?project=Bubble.io%20marketplace%20application%20development"><strong>Please message me</strong></Link> with your materials and desired scope before placing an order.</p>
          </section>
          <section className="research-gig-content-section" aria-labelledby="bubbleio-marketplace-packages-title">
            <h2 id="bubbleio-marketplace-packages-title">Compare packages</h2>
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
                    <th>Workflows or screens</th>
                    {packages.map((pkg) => <td key={pkg.name}>{pkg.scope}</td>)}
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
          <section className="research-gig-content-section research-faq" aria-labelledby="bubbleio-marketplace-faq-title">
            <div className="research-faq-heading">
              <h2 id="bubbleio-marketplace-faq-title">Frequently Asked Questions</h2>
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
        <BubbleioMarketplacePackageSelector />
      </div>
    </main>
  );
}

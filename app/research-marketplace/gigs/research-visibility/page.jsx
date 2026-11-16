import Link from "next/link";
import "../../research-marketplace.css";

export const metadata = {
  title: "Research Visibility & Citation Readiness | Willibabs Digital Solutions",
  description: "Ethical research visibility, citation readiness, and publication preparation support.",
};

const packages = [
  { name: "Basic", price: "$50", service: "Citation readiness review", scope: "Review one article’s citations, references, and discoverability basics.", delivery: "5 days" },
  { name: "Standard", price: "$150", service: "Research visibility plan", scope: "Citation readiness review plus a practical visibility and profile improvement plan.", delivery: "10 days" },
  { name: "Premium", price: "$250", service: "Publication readiness support", scope: "Full review of manuscript presentation, profile readiness, references, and visibility plan.", delivery: "14 days" },
];

const faqs = [
  ["Can you guarantee more citations?", "No. Citation decisions are made independently by other researchers. This service helps improve discoverability, presentation, and citation readiness through legitimate academic practices."],
  ["What is citation readiness?", "Citation readiness means checking that references, identifiers, author information, metadata, and research profiles are prepared to help readers find and cite your work accurately."],
  ["Can you help improve my research profile?", "Yes. I can review the presentation of your research outputs and suggest practical, ethical steps to improve their clarity and discoverability."],
  ["What do you need to begin?", "Please provide the article or manuscript, reference list, research profile links if available, target audience, and your goals for the review."],
];

export default function ResearchVisibilityGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>›</span><Link href="/research-marketplace">Research Marketplace</Link><span>›</span><span>Research Visibility</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/research-gig-image-4.png" alt="Research visibility and citation readiness service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will improve your research visibility and citation readiness</h1></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p><strong>Professional support for research visibility, citation readiness, and publication presentation.</strong></p>
          <p>This service helps researchers prepare their work for wider academic discovery through clear manuscript presentation, accurate references, journal-ready formatting, and research-profile guidance.</p>
          <h3>WHAT THIS SERVICE INCLUDES:</h3>
          <ul className="research-gig-bullet-list"><li>Reference and citation consistency review</li><li>Research discoverability and profile-readiness guidance</li><li>Article title, abstract, keyword, and metadata recommendations</li><li>Academic formatting and journal-guideline checks</li><li>Ethical visibility and dissemination recommendations</li></ul>
          <p><Link href="/contact?project=Research%20visibility%20and%20citation%20readiness"><strong>CONTACT US TODAY</strong></Link> to discuss your article, research profile, and publication goals.</p>
        </section>
        <section className="research-gig-content-section"><h2>Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody><tr><th>Service</th>{packages.map((pkg) => <td key={pkg.name}><strong>{pkg.service}</strong><br />{pkg.scope}</td>)}</tr><tr><th>Article review</th>{packages.map((pkg) => <td key={pkg.name}>1 article</td>)}</tr><tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
        <section className="research-gig-content-section research-faq" aria-labelledby="visibility-faq-title"><div className="research-faq-heading"><h2 id="visibility-faq-title">Frequently Asked Questions</h2><a href="#visibility-faq-title">See All</a></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <aside className="research-gig-order-card"><p className="research-gig-order-label">Packages from</p><strong className="research-gig-order-team">$50</strong><Link className="research-package-cta" href="/contact?project=Research%20visibility%20and%20citation%20readiness">Contact to order</Link></aside>
    </div>
  </main>;
}

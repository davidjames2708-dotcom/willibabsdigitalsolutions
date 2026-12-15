import Link from "next/link";
import "../../research-marketplace.css";
import ShareButtons from "../../share-buttons";
import VisibilityPackageSelector from "./visibility-package-selector";

export const metadata = {
  title: "Research Visibility & Citation Readiness | Willibabs Digital Solutions",
  description: "Ethical research visibility, citation readiness, and publication preparation support.",
  openGraph: {
    title: "Research Visibility & Citation Readiness | Willibabs Digital Solutions",
    description: "Ethical research visibility, citation readiness, and publication preparation support.",
    url: "https://willibabsdigitalsolutions.com/research-marketplace/gigs/research-visibility",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/research-gig-image-4.png", alt: "Research Visibility & Citation Readiness | Willibabs Digital Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Research Visibility & Citation Readiness | Willibabs Digital Solutions",
    description: "Ethical research visibility, citation readiness, and publication preparation support.",
    images: ["/research-gig-image-4.png"],
  },
};

const packages = [
  { name: "Basic", price: "$50", service: "Citation record review", scope: "Check one profile for duplicate records, missing publications, and citation-record issues.", records: "Up to 10", delivery: "5 days" },
  { name: "Standard", price: "$150", service: "Google Scholar profile optimisation", scope: "Profile setup or optimisation, publication detail updates, duplicate cleanup, and discoverability guidance.", records: "Up to 30", delivery: "10 days" },
  { name: "Premium", price: "$250", service: "Full research visibility review", scope: "Everything in Standard plus citation analysis, visibility reporting, publication metadata review, and profile recommendations.", records: "Up to 60", delivery: "14 days" },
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
        <ShareButtons />
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p><strong>Improve Your Google Scholar Visibility, Citation Profile &amp; Academic Research Impact!</strong></p>
          <p>Are you a researcher, academic, lecturer, or postgraduate student looking to improve your research visibility and strengthen your academic presence on Google Scholar?</p>
          <p>We provide professional Google Scholar profile optimisation and research visibility services designed to help researchers improve the discoverability, organisation, and presentation of their scholarly publications.</p>
          <p>With a focus on academic integrity and research excellence, I help researchers establish a well-organised scholarly profile and maximise the visibility of their published research.</p>
          <h3>OUR SERVICES INCLUDE:</h3>
          <ul className="research-gig-bullet-list"><li>Google Scholar Profile Setup and Optimisation</li><li>Google Scholar Citation Profile Management</li><li>Citation Record Verification and Correction</li><li>Identification of Missing Citations</li><li>Duplicate Citation and Publication Removal</li><li>Research Paper Indexing and Discoverability Guidance</li><li>Academic Publication Visibility Improvement</li><li>Author Profile and Publication Information Updates</li><li>Citation Analysis and Research Impact Reporting</li><li>Research Publication Support</li></ul>
          <h3>WHY CHOOSE WILLIBABS?</h3>
          <ul className="research-gig-bullet-list"><li>Professional and confidential service</li><li>Attention to academic accuracy</li><li>Commitment to research integrity</li><li>Careful handling of publication records</li><li>Timely communication and delivery</li></ul>
          <p><strong>Let's improve the visibility, organisation, and academic impact of your research!</strong></p>
          <p><Link href="/contact?project=Research%20visibility%20and%20citation%20readiness"><strong>Contact us</strong></Link> before placing an order so we can discuss your requirements and determine the most suitable service for your Google Scholar profile.</p>
        </section>
        <section className="research-gig-content-section"><h2>Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody><tr><th>Service</th>{packages.map((pkg) => <td key={pkg.name}><strong>{pkg.service}</strong><br />{pkg.scope}</td>)}</tr><tr><th>Google Scholar profiles reviewed</th>{packages.map((pkg) => <td key={pkg.name}>1</td>)}</tr><tr><th>Publication records</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.records}</td>)}</tr><tr><th>Duplicate record cleanup</th>{packages.map((pkg, index) => <td key={pkg.name}>{index === 0 ? "Review only" : "Included"}</td>)}</tr><tr><th>Visibility report</th>{packages.map((pkg, index) => <td key={pkg.name}>{index === 2 ? "Included" : "Not included"}</td>)}</tr><tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
        <section className="research-gig-content-section research-faq" aria-labelledby="visibility-faq-title"><div className="research-faq-heading"><h2 id="visibility-faq-title">Frequently Asked Questions</h2><a href="#visibility-faq-title">See All</a></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <VisibilityPackageSelector />
    </div>
  </main>;
}

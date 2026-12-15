import Link from "next/link";
import ScholarVisibilityPackageSelector from "./scholar-visibility-package-selector";
import "../../research-marketplace.css";
import ShareButtons from "../../share-buttons";

export const metadata = {
  title: "Google Scholar Research Visibility Strategy | Willibabs Digital Solutions",
  description: "Ethical Google Scholar profile optimisation, research visibility strategy, publication discoverability, and impact reporting.",
  openGraph: {
    title: "Google Scholar Research Visibility Strategy | Willibabs Digital Solutions",
    description: "Ethical Google Scholar profile optimisation, research visibility strategy, publication discoverability, and impact reporting.",
    url: "https://willibabsdigitalsolutions.com/research-marketplace/gigs/scholar-visibility-strategy",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/research-gig-image-14.png", alt: "Google Scholar Research Visibility Strategy | Willibabs Digital Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Google Scholar Research Visibility Strategy | Willibabs Digital Solutions",
    description: "Ethical Google Scholar profile optimisation, research visibility strategy, publication discoverability, and impact reporting.",
    images: ["/research-gig-image-14.png"],
  },
};

const packages = [
  { name: "Basic", price: "$300", articles: "Up to 5", deliverables: "Profile review, publication-record check, and visibility action plan", reports: "1", delivery: "30 days" },
  { name: "Standard", price: "$1,200", articles: "Up to 15", deliverables: "Profile optimisation, metadata review, dissemination strategy, and detailed reporting", reports: "2", delivery: "30 days" },
  { name: "Premium", price: "$2,400", articles: "Up to 30", deliverables: "Comprehensive profile, publication portfolio, visibility strategy, and impact reporting", reports: "3", delivery: "2 months" },
];

const faqs = [
  ["What information do you need to get started?", "Please share your Google Scholar profile link, publication list, research areas, existing identifiers such as ORCID or DOI links, visibility goals, and any relevant profile links."],
  ["Can you handle urgent orders?", "Please contact us before ordering with your deadline. We will confirm whether the required profile and publication review can be completed within your timeframe."],
  ["Which software, tools, or standards do you use?", "We use publicly available academic platforms and publisher information, including Google Scholar, DOI records, ORCID, journal author guidelines, and recognised citation and metadata standards."],
  ["Can you work on my thesis, dissertation, or journal paper?", "Yes. We can provide profile, metadata, discoverability, and publication-readiness guidance for thesis, dissertation, and journal research outputs."],
  ["Can you help with charts, tables, and visualization?", "Yes. We can provide guidance on presenting research outputs, publication records, and impact reporting clearly. Please share the relevant data and intended audience."],
  ["Do you guarantee confidentiality and original work?", "Yes. We handle materials confidentially and provide tailored, original recommendations. You retain control of your accounts and publications."],
  ["Do you provide editable output and source files?", "Yes. Where applicable, we provide editable reports, checklists, and recommendations so you can maintain your profile and publication records."],
  ["What if I need revisions after delivery?", "Each package includes the stated review rounds. If you need additional work after delivery, contact us and we can agree a suitable scope."],
];

export default function ScholarVisibilityStrategyGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/research-marketplace">Research Marketplace</Link><span>&#8250;</span><span>Research Visibility Strategy</span></nav>
    <div className="research-gig-detail-layout"><div className="research-gig-detail-main">
      <div className="research-gig-detail-cover"><img src="/research-gig-image-14.png" alt="Google Scholar research visibility and profile strategy service artwork" /></div>
      <div className="research-gig-detail-title"><h1>I will improve your Google Scholar research visibility and profile readiness</h1></div>
        <ShareButtons />
      <section className="research-gig-content-section"><h2>About This Gig</h2><p>Dear Researcher,</p><p><strong>This is William from Willibabs.</strong></p><p>Your research deserves greater visibility, recognition, and scholarly influence.</p><p>At <strong>Willibabs</strong>, we provide premium academic impact enhancement services for researchers, PhD holders, professors, and established professionals seeking to strengthen their Google Scholar presence.</p><h3>OUR PREMIUM SERVICES INCLUDE:</h3><ul className="research-gig-bullet-list"><li>Strategic Google Scholar profile optimization</li><li>Research visibility and discoverability strategies</li><li>H-index and i10-index development planning</li><li>Targeted research dissemination and academic outreach guidance</li><li>Publication discoverability enhancement</li><li>Confidential consultation and performance reporting</li></ul><h3>WHY WILLIBABS?</h3><p>We combine personalized research strategies, professional execution, and dedicated support to help position your scholarly work for greater international recognition.</p><p><strong>Invest in your research reputation.</strong></p><p><Link href="/contact?project=Google%20Scholar%20research%20visibility%20strategy"><strong>Send your Google Scholar profile link to get started.</strong></Link></p></section>
      <section className="research-gig-content-section"><h2>Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody><tr><th>Research articles reviewed</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.articles}</td>)}</tr><tr><th>Service deliverables</th>{packages.map((pkg) => <td key={pkg.name}><strong>{pkg.deliverables}</strong></td>)}</tr><tr><th>Google Scholar profile optimisation</th>{packages.map((pkg) => <td key={pkg.name}>Included</td>)}</tr><tr><th>Publication metadata review</th>{packages.map((pkg) => <td key={pkg.name}>Included</td>)}</tr><tr><th>Visibility and dissemination recommendations</th>{packages.map((pkg) => <td key={pkg.name}>Included</td>)}</tr><tr><th>Performance reports</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.reports}</td>)}</tr><tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
      <section className="research-gig-content-section research-faq" aria-labelledby="scholar-visibility-faq-title"><div className="research-faq-heading"><h2 id="scholar-visibility-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
    </div><ScholarVisibilityPackageSelector /></div>
  </main>;
}

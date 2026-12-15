import Link from "next/link";
import ScientificPaperPackageSelector from "./scientific-paper-package-selector";
import "../../research-marketplace.css";
import ShareButtons from "../../share-buttons";

export const metadata = {
  title: "Scientific Research Paper Writing & Editing | Willibabs Digital Solutions",
  description: "Professional scientific research paper writing assistance, academic editing, formatting, and manuscript preparation support.",
  openGraph: {
    title: "Scientific Research Paper Writing & Editing | Willibabs Digital Solutions",
    description: "Professional scientific research paper writing assistance, academic editing, formatting, and manuscript preparation support.",
    url: "https://willibabsdigitalsolutions.com/research-marketplace/gigs/scientific-research-paper",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/research-gig-image-10.png", alt: "Scientific Research Paper Writing & Editing | Willibabs Digital Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Scientific Research Paper Writing & Editing | Willibabs Digital Solutions",
    description: "Professional scientific research paper writing assistance, academic editing, formatting, and manuscript preparation support.",
    images: ["/research-gig-image-10.png"],
  },
};

const packages = [
  { name: "Basic", price: "$25", words: "2,000", delivery: "3 days", scope: "Edit and proofread an existing research paper" },
  { name: "Standard", price: "$100", words: "4,000", delivery: "5 days", scope: "Improve structure, literature review, and academic writing" },
  { name: "Premium", price: "$150", words: "6,000", delivery: "14 days", scope: "Comprehensive scientific manuscript development and editing" },
];

const faqs = [
  ["What services do you offer?", "We provide scientific research writing assistance, academic editing, proofreading, literature review support, manuscript formatting, referencing, and journal-readiness preparation."],
  ["Can you write a scientific research paper from scratch?", "We can support planning, structure, literature review development, and drafting based on the research information, data, instructions, and sources you provide. You remain responsible for reviewing and approving your final academic work."],
  ["Do you provide original academic content?", "We provide original, source-based support tailored to your brief and follow ethical academic practices. You should review the completed work and follow your institution's academic-integrity requirements."],
];

export default function ScientificResearchPaperGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/research-marketplace">Research Marketplace</Link><span>&#8250;</span><span>Scientific Research Writing</span></nav>
    <div className="research-gig-detail-layout"><div className="research-gig-detail-main">
      <div className="research-gig-detail-cover"><img src="/research-gig-image-10.png" alt="Scientific research paper writing and editing service artwork" /></div>
      <div className="research-gig-detail-title"><h1>I will write and edit your scientific research paper</h1></div>
        <ShareButtons />
      <section className="research-gig-content-section"><h2>About This Gig</h2><h3>SCIENTIFIC RESEARCH PAPER WRITING &amp; EDITING</h3><p>Need a professionally written, edited, and formatted <strong>scientific research paper</strong>?</p><p>At <strong>Willibabs</strong>, we help researchers, academics, and PhD students improve their scientific manuscripts for academic and journal submission.</p><h3>WHAT YOU&apos;LL GET:</h3><ul className="research-gig-bullet-list"><li>Scientific research writing assistance</li><li>Academic editing and proofreading</li><li>Literature review improvement</li><li>Research paper formatting and referencing</li><li>Grammar, clarity, and structure improvement</li><li>Journal-ready manuscript preparation</li></ul><p><Link href="/contact?project=Scientific%20research%20paper%20writing%20and%20editing"><strong>Order now</strong></Link> to improve your research paper.</p></section>
      <section className="research-gig-content-section"><h2>Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody><tr><th>Scientific paper support</th>{packages.map((pkg) => <td key={pkg.name}><strong>{pkg.scope}</strong></td>)}</tr><tr><th>Word count (total)</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.words}</td>)}</tr><tr><th>Grammar and language editing</th>{packages.map((pkg) => <td key={pkg.name}>Included</td>)}</tr><tr><th>Formatting and referencing</th>{packages.map((pkg) => <td key={pkg.name}>Included</td>)}</tr><tr><th>Originality and citation guidance</th>{packages.map((pkg) => <td key={pkg.name}>Included</td>)}</tr><tr><th>Tracked changes file</th>{packages.map((pkg) => <td key={pkg.name}>Included</td>)}</tr><tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
      <section className="research-gig-content-section research-faq" aria-labelledby="scientific-paper-faq-title"><div className="research-faq-heading"><h2 id="scientific-paper-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
    </div><ScientificPaperPackageSelector /></div>
  </main>;
}

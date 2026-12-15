import Link from "next/link";
import ManuscriptPackageSelector from "./manuscript-package-selector";
import "../../research-marketplace.css";
import ShareButtons from "../../share-buttons";

export const metadata = {
  title: "Academic Research Manuscript Writing & Formatting | Willibabs Digital Solutions",
  description: "Professional academic manuscript writing support, editing, formatting, referencing, and journal preparation.",
  openGraph: {
    title: "Academic Research Manuscript Writing & Formatting | Willibabs Digital Solutions",
    description: "Professional academic manuscript writing support, editing, formatting, referencing, and journal preparation.",
    url: "https://willibabsdigitalsolutions.com/research-marketplace/gigs/academic-manuscript-formatting",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/research-gig-image-12.png", alt: "Academic Research Manuscript Writing & Formatting | Willibabs Digital Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Academic Research Manuscript Writing & Formatting | Willibabs Digital Solutions",
    description: "Professional academic manuscript writing support, editing, formatting, referencing, and journal preparation.",
    images: ["/research-gig-image-12.png"],
  },
};

const packages = [
  { name: "Basic", price: "$40", words: "2,000", revisions: "1", delivery: "2 days", service: "Manuscript formatting" },
  { name: "Standard", price: "$100", words: "4,000", revisions: "1", delivery: "5 days", service: "Editing and formatting" },
  { name: "Premium", price: "$180", words: "6,000", revisions: "2", delivery: "7 days", service: "Complete manuscript editing" },
];

const faqs = [
  ["What does your manuscript writing service include?", "Support can include manuscript structure, academic editing, literature review development, citation and reference checks, formatting, and preparation based on your research materials and selected package."],
  ["Can you format my manuscript for a specific journal?", "Yes. We can format your manuscript based on the publicly available author guidelines for your chosen journal. You should confirm the final requirements directly with the journal before submission."],
  ["What documents do you need to get started?", "Please send your draft or outline, research topic, source materials, target journal if known, author guidelines, referencing style, and deadline."],
  ["Do you support different referencing styles?", "Yes. We support APA, MLA, IEEE, Harvard, Chicago, Vancouver, and other styles required by your institution or selected journal."],
  ["Do you guarantee journal acceptance or publication?", "No. Journal acceptance, review, and publication decisions are independent decisions made by editors and reviewers. We focus on preparing a clear, carefully presented manuscript."],
];

export default function AcademicManuscriptFormattingGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/research-marketplace">Research Marketplace</Link><span>&#8250;</span><span>Academic Manuscript Support</span></nav>
    <div className="research-gig-detail-layout"><div className="research-gig-detail-main">
      <div className="research-gig-detail-cover"><img src="/research-gig-image-12.png" alt="Academic research manuscript writing and formatting service artwork" /></div>
      <div className="research-gig-detail-title"><h1>I will write and format your academic research manuscript</h1></div>
        <ShareButtons />
      <section className="research-gig-content-section"><h2>About This Gig</h2><h3>ACADEMIC RESEARCH MANUSCRIPT WRITING &amp; FORMATTING</h3><p>Are you looking for professional help to <strong>write, edit, or format your academic research manuscript</strong> for journal submission?</p><p>At <strong>Willibabs</strong>, we help researchers, PhD students, and academics develop clear, well-structured manuscripts based on their original research.</p><h3>OUR SERVICES INCLUDE:</h3><ul className="research-gig-bullet-list"><li>Academic manuscript writing support</li><li>Research paper editing and proofreading</li><li>Literature review development</li><li>APA, MLA, IEEE, and Harvard formatting</li><li>Academic citations and referencing</li><li>Journal manuscript preparation</li></ul><h3>WHY CHOOSE WILLIBABS?</h3><p>Professional quality • Confidentiality • Timely delivery</p><p><Link href="/contact?project=Academic%20research%20manuscript%20writing%20and%20formatting"><strong>Contact us to get started.</strong></Link></p></section>
      <section className="research-gig-content-section"><h2>Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody><tr><th>Service</th>{packages.map((pkg) => <td key={pkg.name}><strong>{pkg.service}</strong></td>)}</tr><tr><th>Articles</th>{packages.map((pkg) => <td key={pkg.name}>1</td>)}</tr><tr><th>Word count (total)</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.words}</td>)}</tr><tr><th>Academic editing</th>{packages.map((pkg) => <td key={pkg.name}>Included</td>)}</tr><tr><th>Journal formatting and referencing</th>{packages.map((pkg) => <td key={pkg.name}>Included</td>)}</tr><tr><th>Revision support</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.revisions} revision{pkg.revisions === "1" ? "" : "s"}</td>)}</tr><tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
      <section className="research-gig-content-section research-faq" aria-labelledby="manuscript-faq-title"><div className="research-faq-heading"><h2 id="manuscript-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
    </div><ManuscriptPackageSelector /></div>
  </main>;
}

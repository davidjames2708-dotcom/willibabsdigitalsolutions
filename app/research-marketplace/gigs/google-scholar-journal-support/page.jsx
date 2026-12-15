import Link from "next/link";
import GoogleScholarJournalPackageSelector from "./google-scholar-journal-package-selector";
import "../../research-marketplace.css";
import ShareButtons from "../../share-buttons";

export const metadata = {
  title: "Google Scholar Journal Publication Support | Willibabs Digital Solutions",
  description: "Professional research-paper editing, Google Scholar journal selection research, and manuscript submission preparation support.",
  openGraph: {
    title: "Google Scholar Journal Publication Support | Willibabs Digital Solutions",
    description: "Professional research-paper editing, Google Scholar journal selection research, and manuscript submission preparation support.",
    url: "https://willibabsdigitalsolutions.com/research-marketplace/gigs/google-scholar-journal-support",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/research-gig-image-16.png", alt: "Google Scholar Journal Publication Support | Willibabs Digital Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Google Scholar Journal Publication Support | Willibabs Digital Solutions",
    description: "Professional research-paper editing, Google Scholar journal selection research, and manuscript submission preparation support.",
    images: ["/research-gig-image-16.png"],
  },
};

const packages = [
  { name: "Basic", price: "$100", words: "3,000", selection: "No", formatting: "Word document", submission: "No", delivery: "5 days", title: "Edit and format one research paper" },
  { name: "Standard", price: "$200", words: "4,000", selection: "Yes", formatting: "Word document", submission: "Yes", delivery: "7 days", title: "Prepare one paper and support submission" },
  { name: "Premium", price: "$350", words: "6,000", selection: "Yes", formatting: "All requested formats", submission: "Yes", delivery: "14 days", title: "Full manuscript preparation and submission support" },
];

const faqs = [
  ["What information do you need to get started?", "Please share your manuscript or draft, research topic, target journal if known, author guidelines, source materials, required citation style, and preferred deadline."],
  ["Can you handle urgent orders?", "Please contact us before ordering with your deadline. We will confirm whether the requested manuscript preparation can be completed within your timeframe."],
  ["Do you provide editable source files and revisions?", "Yes. We provide editable working files where appropriate, and each package includes a defined review stage so you can request reasonable revisions within the agreed scope."],
  ["Can you guarantee publication in a Google Scholar-discoverable journal?", "No. Journal review, acceptance, indexing, and publication decisions are made independently by journals and their editors. We focus on preparing a strong, carefully formatted submission package."],
];

export default function GoogleScholarJournalSupportGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/research-marketplace">Research Marketplace</Link><span>&#8250;</span><span>Google Scholar Journal Support</span></nav>
    <div className="research-gig-detail-layout"><div className="research-gig-detail-main">
      <div className="research-gig-detail-cover"><img src="/research-gig-image-16.png" alt="Google Scholar journal publication support service artwork" /></div>
      <div className="research-gig-detail-title"><h1>I will provide Google Scholar journal publication support</h1></div>
        <ShareButtons />
      <section className="research-gig-content-section"><h2>About This Gig</h2><h3>GOOGLE SCHOLAR JOURNAL PUBLICATION SUPPORT</h3><p>Are you looking to prepare your research paper for a peer-reviewed journal that can be discovered through Google Scholar?</p><p>At <strong>Willibabs</strong>, we help researchers, PhD students, and academics prepare and submit quality manuscripts to suitable academic journals.</p><h3>WHAT YOU&apos;LL GET:</h3><ul className="research-gig-bullet-list"><li>Research paper editing and formatting</li><li>Google Scholar journal selection research</li><li>Academic referencing and similarity-check guidance</li><li>Manuscript submission assistance</li><li>Reviewer revision support</li></ul><h3>WHY WILLIBABS?</h3><p>Professional support • Confidentiality • Timely delivery</p><p><Link href="/contact?project=Google%20Scholar%20journal%20publication%20support"><strong>Contact us to get started.</strong></Link></p></section>
      <section className="research-gig-content-section"><h2>Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody><tr><th>Number of manuscripts</th>{packages.map((pkg) => <td key={pkg.name}>1</td>)}</tr><tr><th>Word count (per manuscript)</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.words}</td>)}</tr><tr><th>Journal selection assistance</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.selection}</td>)}</tr><tr><th>Formatting (journal style)</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.formatting}</td>)}</tr><tr><th>Submission support</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.submission}</td>)}</tr><tr><th>Revision support</th>{packages.map((pkg) => <td key={pkg.name}>Included</td>)}</tr><tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
      <section className="research-gig-content-section research-faq" aria-labelledby="google-journal-faq-title"><div className="research-faq-heading"><h2 id="google-journal-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
    </div><GoogleScholarJournalPackageSelector /></div>
  </main>;
}

import Link from "next/link";
import SpringerPackageSelector from "./springer-package-selector";
import "../../research-marketplace.css";
import ShareButtons from "../../share-buttons";

export const metadata = {
  title: "Springer Nature Manuscript Support | Willibabs Digital Solutions",
  description: "Professional Springer Nature manuscript editing, formatting, journal selection research, and submission preparation support.",
  openGraph: {
    title: "Springer Nature Manuscript Support | Willibabs Digital Solutions",
    description: "Professional Springer Nature manuscript editing, formatting, journal selection research, and submission preparation support.",
    url: "https://willibabsdigitalsolutions.com/research-marketplace/gigs/springer-nature-manuscript",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/research-gig-image-11.png", alt: "Springer Nature Manuscript Support | Willibabs Digital Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Springer Nature Manuscript Support | Willibabs Digital Solutions",
    description: "Professional Springer Nature manuscript editing, formatting, journal selection research, and submission preparation support.",
    images: ["/research-gig-image-11.png"],
  },
};

const packages = [
  { name: "Basic", price: "$70", manuscripts: "1", words: "Up to 3,000", selection: "Not included", formatting: "Included", submission: "Preparation guidance", revisions: "1 round", delivery: "5 days" },
  { name: "Standard", price: "$280", manuscripts: "1", words: "Up to 6,000", selection: "Included", formatting: "Included", submission: "Included", revisions: "2 rounds", delivery: "14 days" },
  { name: "Premium", price: "$650", manuscripts: "1", words: "Up to 8,000", selection: "Included", formatting: "Included", submission: "Included", revisions: "3 rounds", delivery: "30 days" },
];

const faqs = [
  ["What does your Springer Nature manuscript writing service include?", "Support can include manuscript editing, language refinement, structure review, formatting, reference checks, journal-selection research, and submission preparation based on the package you select."],
  ["Can you format my manuscript for Springer Nature journals?", "Yes. We can format a manuscript in line with the selected journal's publicly available author guidelines. You should confirm current requirements directly with the journal before submission."],
  ["What do you need to get started?", "Please share your manuscript or draft, research topic, target journal if known, author guidelines, supporting data or sources, citation style, and preferred deadline."],
  ["Can you help with journal selection and submission?", "Yes. Standard and Premium packages include research on suitable journal options and support preparing submission materials. Journal acceptance and publication decisions are made independently by the journal."],
];

export default function SpringerNatureManuscriptGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/research-marketplace">Research Marketplace</Link><span>&#8250;</span><span>Springer Nature Support</span></nav>
    <div className="research-gig-detail-layout"><div className="research-gig-detail-main">
      <div className="research-gig-detail-cover"><img src="/research-gig-image-11.png" alt="Springer Nature manuscript writing and formatting support service artwork" /></div>
      <div className="research-gig-detail-title"><h1>I will assist with Springer Nature manuscript writing</h1></div>
        <ShareButtons />
      <section className="research-gig-content-section"><h2>About This Gig</h2><h3>SPRINGER NATURE JOURNAL PUBLICATION SUPPORT</h3><p>Are you looking to prepare your research paper for a Springer Nature journal and need professional manuscript preparation or submission assistance?</p><p>At <strong>Willibabs</strong>, we help researchers, academics, and PhD students prepare their research manuscripts for suitable Springer Nature journals.</p><h3>OUR SERVICES INCLUDE:</h3><ul className="research-gig-bullet-list"><li>Research paper editing and proofreading</li><li>Springer Nature journal selection research</li><li>Manuscript formatting and referencing</li><li>Journal submission assistance</li><li>Reviewer revision support</li></ul><h3>WHY CHOOSE WILLIBABS?</h3><p>Professional service • Confidentiality • Timely delivery</p><p><Link href="/contact?project=Springer%20Nature%20manuscript%20support"><strong>Contact us to get started.</strong></Link></p></section>
      <section className="research-gig-content-section"><h2>Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody><tr><th>Number of manuscripts</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.manuscripts}</td>)}</tr><tr><th>Word count (per manuscript)</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.words}</td>)}</tr><tr><th>Journal selection assistance</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.selection}</td>)}</tr><tr><th>Formatting (journal style)</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.formatting}</td>)}</tr><tr><th>Submission support</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.submission}</td>)}</tr><tr><th>Revision support (up to rounds)</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.revisions}</td>)}</tr><tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
      <section className="research-gig-content-section research-faq" aria-labelledby="springer-faq-title"><div className="research-faq-heading"><h2 id="springer-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
    </div><SpringerPackageSelector /></div>
  </main>;
}

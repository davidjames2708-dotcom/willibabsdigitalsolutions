import Link from "next/link";
import Apa7PackageSelector from "./apa7-package-selector";
import "../../research-marketplace.css";
import ShareButtons from "../../share-buttons";

export const metadata = {
  title: "APA 7 Citations, References & Formatting | Willibabs Digital Solutions",
  description: "Professional APA 7th Edition formatting, in-text citation correction, and reference list formatting for academic papers, theses, dissertations, and research documents.",
  openGraph: {
    title: "APA 7 Citations, References & Formatting | Willibabs Digital Solutions",
    description: "Professional APA 7th Edition formatting, in-text citation correction, and reference list formatting for academic papers, theses, dissertations, and research documents.",
    url: "https://willibabsdigitalsolutions.com/research-marketplace/gigs/apa7-citations-formatting",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/research-gig-image-17.jpg", alt: "APA 7 Citations, References & Formatting | Willibabs Digital Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "APA 7 Citations, References & Formatting | Willibabs Digital Solutions",
    description: "Professional APA 7th Edition formatting, in-text citation correction, and reference list formatting for academic papers, theses, dissertations, and research documents.",
    images: ["/research-gig-image-17.jpg"],
  },
};

const packages = [
  { name: "Basic", price: "$10", scope: "In-text citations, reference list correction, and basic document formatting", delivery: "3 days" },
  { name: "Standard", price: "$40", scope: "Citations, references, title page, headings, and proofreading", delivery: "5 days" },
  { name: "Premium", price: "$80", scope: "Citations, references, full document formatting, proofreading, and editing", delivery: "7 days" },
];

const faqs = [
  ["Do you follow the latest APA 7th Edition guidelines?", "Yes. All formatting, in-text citations, and reference lists are prepared according to the latest APA 7th Edition guidelines, including DOI and URL formatting, heading structure, and alphabetical arrangement of references."],
  ["What types of documents do you format?", "Essays, research papers, journal manuscripts, theses, dissertations, literature reviews, reports, and other academic or professional documents that require APA 7th Edition style."],
  ["Can you correct my in-text citations and reference list?", "Yes. In-text citation correction and reference list formatting are core parts of every package, including proper author-date citation, alphabetical ordering, DOI and URL presentation, and consistency between citations and references."],
  ["Can you format a document that is already written?", "Yes. You can send a completed draft and we will apply the required APA 7th Edition formatting, including title page, headings, spacing, margins, fonts, page numbering, citations, and references. Your content and meaning are preserved."],
  ["What do I need to provide before placing an order?", "Please provide your document (Microsoft Word preferred), any institutional or journal formatting requirements, your reference materials if available, and your deadline. Contact us before ordering if your document is long or the requirements are complex."],
];

export default function Apa7CitationsFormattingGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>›</span><Link href="/research-marketplace">Research Marketplace</Link><span>›</span><span>Citations &amp; Formatting</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/research-gig-image-17.jpg" alt="APA 7 citations, references, and formatting service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will fix APA 7 citations, references, and formatting</h1></div>
        <ShareButtons />
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <h3>I WILL FIX APA 7 CITATIONS, REFERENCES, AND FORMATTING</h3>
          <p>Need professional APA 7th Edition formatting for your academic paper?</p>
          <p>Are you struggling with APA 7th Edition referencing, in-text citations, or academic formatting?</p>
          <p>I&apos;m here to help! I provide accurate and professional APA 7th Edition formatting services to students, researchers, academics, and professionals.</p>
          <h3>MY SERVICES INCLUDE:</h3>
          <ul className="research-gig-bullet-list">
            <li>APA 7th Edition paper formatting.</li>
            <li>In-text citation correction.</li>
            <li>Reference list formatting.</li>
            <li>Alphabetical arrangement of references.</li>
            <li>DOI and URL formatting.</li>
            <li>Heading and subheading formatting.</li>
            <li>Title page formatting.</li>
            <li>Page numbering and running head setup where required.</li>
            <li>Line spacing, margins, and font adjustments.</li>
            <li>Thesis, dissertation, and research paper formatting.</li>
          </ul>
          <h3>WHY CHOOSE MY SERVICE?</h3>
          <ul className="research-gig-bullet-list">
            <li>Attention to detail.</li>
            <li>Accurate APA 7th Edition guidelines.</li>
            <li>Timely delivery.</li>
            <li>Professional communication.</li>
            <li>Confidential handling of your documents.</li>
          </ul>
          <p>Let me help you make your academic paper properly formatted and professionally presented.</p>
          <p><Link href="/contact?project=APA%207%20citations%20and%20formatting%20support"><strong>Place your order today!</strong></Link></p>
        </section>
        <section className="research-gig-content-section" aria-labelledby="apa7-packages-title"><h2 id="apa7-packages-title">Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody><tr><th>Service scope</th>{packages.map((pkg) => <td key={pkg.name}><strong>{pkg.scope}</strong></td>)}</tr><tr><th>Tracked changes file</th>{packages.map((pkg) => <td key={pkg.name}>Included</td>)}</tr><tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
        <section className="research-gig-content-section research-faq" aria-labelledby="apa7-faq-title"><div className="research-faq-heading"><h2 id="apa7-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <Apa7PackageSelector />
    </div>
  </main>;
}

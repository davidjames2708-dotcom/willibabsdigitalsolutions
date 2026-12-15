import Link from "next/link";
import EditingPackageSelector from "./editing-package-selector";
import "../../research-marketplace.css";
import ShareButtons from "../../share-buttons";

export const metadata = {
  title: "Professional Editing & Proofreading | Willibabs Digital Solutions",
  description: "Professional document editing and proofreading for grammar, clarity, readability, and polished presentation.",
  openGraph: {
    title: "Professional Editing & Proofreading | Willibabs Digital Solutions",
    description: "Professional document editing and proofreading for grammar, clarity, readability, and polished presentation.",
    url: "https://willibabsdigitalsolutions.com/research-marketplace/gigs/editing-proofreading",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/research-gig-image-7.png", alt: "Professional Editing & Proofreading | Willibabs Digital Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Professional Editing & Proofreading | Willibabs Digital Solutions",
    description: "Professional document editing and proofreading for grammar, clarity, readability, and polished presentation.",
    images: ["/research-gig-image-7.png"],
  },
};

const packages = [
  { name: "Basic", price: "$20", words: "3,000", editing: "Readability and consistency review", delivery: "2 days" },
  { name: "Standard", price: "$40", words: "6,000", editing: "Tracked changes and clean final copy", delivery: "4 days" },
  { name: "Premium", price: "$60", words: "6,000", editing: "Comprehensive edit, tracked changes, clean final copy, and formatting review", delivery: "6 days" },
];

const faqs = [
  ["What is the difference between editing and proofreading?", "Proofreading focuses on spelling, grammar, punctuation, and small errors. Editing also improves clarity, sentence structure, flow, consistency, and overall readability."],
  ["Can you edit Microsoft Word documents?", "Yes. You can send a Microsoft Word document. Where appropriate, tracked changes can be used so you can review the edits clearly."],
  ["Will you change my writing style?", "No. We preserve your original message and voice while improving clarity, correctness, and professional presentation."],
  ["Can you proofread long documents or books?", "Yes. Please contact us with the word count, document type, and deadline so we can recommend a suitable scope and timeline."],
  ["Do you guarantee that every error will be removed?", "We work carefully to deliver a thorough, high-quality review. However, clients should review the final document and confirm that it meets their intended purpose before publication or submission."],
];

export default function EditingProofreadingGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/research-marketplace">Research Marketplace</Link><span>&#8250;</span><span>Writing &amp; Translation</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/research-gig-image-7.png" alt="Professional editing and proofreading service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will proofread and edit your documents for grammar and clarity</h1></div>
        <ShareButtons />
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p>Welcome to <strong>Willibabs!</strong></p>
          <p>Are you looking for professional editing and proofreading to make your content clear, polished, and error-free? I&apos;m here to help!</p>
          <p>I provide reliable editing and proofreading services to improve the quality, readability, and overall presentation of your documents while maintaining your original message and writing style.</p>
          <h3>MY SERVICES INCLUDE:</h3>
          <ul className="research-gig-bullet-list"><li>Grammar, spelling, and punctuation correction.</li><li>Sentence structure and clarity improvement.</li><li>Vocabulary and word choice enhancement.</li><li>Improving readability and flow.</li><li>Consistency and formatting checks.</li><li>Thorough proofreading and editing.</li></ul>
          <h3>DOCUMENTS I CAN EDIT:</h3>
          <ul className="research-gig-bullet-list"><li>Articles and blog posts.</li><li>Essays and reports.</li><li>Ebooks and manuscripts.</li><li>Business documents.</li><li>Website content.</li><li>Emails and other written materials.</li></ul>
          <h3>WHY CHOOSE WILLIBABS?</h3>
          <ul className="research-gig-bullet-list"><li>High-quality and accurate work.</li><li>Attention to detail.</li><li>On-time delivery.</li><li>Professional communication.</li><li>Client satisfaction.</li></ul>
          <p>Let <strong>Willibabs</strong> help you present your writing professionally and confidently.</p>
          <p><Link href="/contact?project=Editing%20and%20proofreading%20support"><strong>Place your order today.</strong></Link> Let&apos;s perfect your content!</p>
        </section>
        <section className="research-gig-content-section" aria-labelledby="editing-packages-title"><h2 id="editing-packages-title">Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody><tr><th>Word count (total)</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.words}</td>)}</tr><tr><th>Grammar and language editing</th>{packages.map((pkg) => <td key={pkg.name}><strong>{pkg.editing}</strong></td>)}</tr><tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
        <section className="research-gig-content-section research-faq" aria-labelledby="editing-faq-title"><div className="research-faq-heading"><h2 id="editing-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <EditingPackageSelector />
    </div>
  </main>;
}

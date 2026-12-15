import Link from "next/link";
import IeeePackageSelector from "./ieee-package-selector";
import "../../research-marketplace.css";
import ShareButtons from "../../share-buttons";

export const metadata = {
  title: "IEEE Research Article Writing, Editing & Publication Support | Willibabs Digital Solutions",
  description: "Professional IEEE research manuscript development, academic editing, technical writing, formatting, and publication support for IEEE journals and conferences.",
  openGraph: {
    title: "IEEE Research Article Writing, Editing & Publication Support | Willibabs Digital Solutions",
    description: "Professional IEEE research manuscript development, academic editing, technical writing, formatting, and publication support for IEEE journals and conferences.",
    url: "https://willibabsdigitalsolutions.com/research-marketplace/gigs/ieee-research-article",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/research-gig-image-24.jpg", alt: "IEEE Research Article Writing, Editing & Publication Support | Willibabs Digital Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "IEEE Research Article Writing, Editing & Publication Support | Willibabs Digital Solutions",
    description: "Professional IEEE research manuscript development, academic editing, technical writing, formatting, and publication support for IEEE journals and conferences.",
    images: ["/research-gig-image-24.jpg"],
  },
};

const packages = [
  { name: "Basic", price: "$100", words: "5,000", revisions: "1", delivery: "7 days" },
  { name: "Standard", price: "$350", words: "5,000", revisions: "1", delivery: "30 days" },
  { name: "Premium", price: "$800", words: "5,000", revisions: "check", delivery: "30 days" },
];

const faqs = [
  ["Do you write research articles for IEEE journals and conferences?", "Yes. We develop research manuscripts based on your original research and contributions, structured to the expectations of IEEE journals and conferences, with proper technical writing, formatting, and referencing."],
  ["Can you format my existing research paper using IEEE standards?", "Yes. If your manuscript is already written, we can format it fully to IEEE style, including layout, citations, references, figures, and tables, and deliver it in DOC and PDF formats."],
  ["Do you help with research topics and literature reviews?", "Yes. We can help you refine your research topic, strengthen your literature review, and position your contribution clearly so the manuscript reads as a coherent, well-grounded study."],
  ["Can you help me submit my paper to IEEE?", "Yes. Journal selection assistance and submission support are included in every package. We guide you through choosing a suitable IEEE journal or conference and preparing the submission correctly. Note that APC (article processing charges) are not included."],
  ["Can you add my name as an author to a published IEEE article?", "The Premium package covers authorship support, where you are added as a corresponding author on a published article. Contact us before ordering this package so we can discuss your requirements and confirm the details."],
  ["Do you accept revisions?", "Yes. The Basic and Standard packages include one revision round, and the Premium package includes full revision support, so the final work matches your expectations."],
  ["What do you need to start working?", "Send your research topic, your data or draft manuscript if you have one, the target journal or conference if already chosen, and any specific requirements. We will review everything and agree the scope before work begins."],
];

export default function IeeeResearchArticleGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/research-marketplace">Research Marketplace</Link><span>&#8250;</span><span>Journal Submission Support</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/research-gig-image-24.jpg" alt="IEEE research article writing, editing and publication support service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will edit and publish, add you as authors in ieee published article</h1><ShareButtons /></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p><strong>IEEE Research Article Writing, Editing &amp; Publication Support</strong></p>
          <p>Are you preparing a research paper for submission to an IEEE journal or conference?</p>
          <p>I provide professional research manuscript development, academic editing, technical writing, and IEEE publication support to help researchers present their work to professional academic standards.</p>
          <h3>My services include:</h3>
          <ul className="research-gig-bullet-list"><li>Research article development based on your original research and contributions.</li><li>Technical writing, editing, and proofreading.</li><li>Add you as corresponding Author in Articles published.</li><li>Citations increase.</li></ul>
          <h3>Why work with me?</h3>
          <ul className="research-gig-bullet-list"><li>Professional academic writing support.</li><li>Proper IEEE formatting and referencing.</li><li>Originality-focused manuscript development.</li><li>Clear communication and timely delivery.</li></ul>
          <p>Whether you are a researcher, lecturer, postgraduate student, or academic professional, I can help you prepare a well-structured research manuscript for IEEE publication consideration.</p>
          <p><strong>Ready to prepare your IEEE research paper? <Link href="/contact?project=IEEE%20research%20article%20support">Contact me before ordering</Link> to discuss your research topic and requirements.</strong></p>
          <p><em>Note: APC charge not included.</em></p>
        </section>
        <section className="research-gig-content-section" aria-labelledby="ieee-packages-title"><h2 id="ieee-packages-title">Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody><tr><th>Number of manuscripts</th>{packages.map((pkg) => <td key={pkg.name}>1</td>)}</tr><tr><th>Word count (per manuscript)</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.words}</td>)}</tr><tr><th>Journal selection assistance</th>{packages.map((pkg) => <td key={pkg.name}>YES</td>)}</tr><tr><th>Formatting (journal style)</th>{packages.map((pkg) => <td key={pkg.name}>DOC, PDF</td>)}</tr><tr><th>Submission support</th>{packages.map((pkg) => <td key={pkg.name}>YES</td>)}</tr><tr><th>Revision support (up to rounds)</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.revisions === "check" ? <strong>&#10003;</strong> : pkg.revisions}</td>)}</tr><tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
        <section className="research-gig-content-section research-faq" aria-labelledby="ieee-faq-title"><div className="research-faq-heading"><h2 id="ieee-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <IeeePackageSelector />
    </div>
  </main>;
}

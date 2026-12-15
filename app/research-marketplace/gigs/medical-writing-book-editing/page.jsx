import Link from "next/link";
import MedicalBookPackageSelector from "./medical-book-package-selector";
import "../../research-marketplace.css";
import ShareButtons from "../../share-buttons";

export const metadata = {
  title: "Medical Writing, Book Editing & Ebook Interior Design | Willibabs Digital Solutions",
  description: "Professional medical and nursing content writing, book editing, proofreading, ebook writing, and book interior design and formatting services.",
  openGraph: {
    title: "Medical Writing, Book Editing & Ebook Interior Design | Willibabs Digital Solutions",
    description: "Professional medical and nursing content writing, book editing, proofreading, ebook writing, and book interior design and formatting services.",
    url: "https://willibabsdigitalsolutions.com/research-marketplace/gigs/medical-writing-book-editing",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/research-gig-image-20.png", alt: "Medical Writing, Book Editing & Ebook Interior Design | Willibabs Digital Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Medical Writing, Book Editing & Ebook Interior Design | Willibabs Digital Solutions",
    description: "Professional medical and nursing content writing, book editing, proofreading, ebook writing, and book interior design and formatting services.",
    images: ["/research-gig-image-20.png"],
  },
};

const packages = [
  { name: "Basic", price: "$20", manuscripts: "1", words: "Up to 2,000", journal: "Basic journal selection", formatting: "Formatting included", revisions: "1 revision round", delivery: "3 days" },
  { name: "Standard", price: "$50", manuscripts: "1", words: "Up to 4,000", journal: "Advanced journal selection", formatting: "Formatting & submission support", revisions: "2 revision rounds", delivery: "5 days" },
  { name: "Premium", price: "$70", manuscripts: "2", words: "Up to 6,000 words each", journal: "Advanced journal selection", formatting: "Full formatting & submission support", revisions: "3 revision rounds", delivery: "7 days" },
];

const faqs = [
  ["What types of medical content can you write?", "Medical and healthcare articles, nursing content, medical ebooks, patient education materials, health science essays, research summaries, and educational content — clear, accurate, well-researched, and written for your target audience."],
  ["Can you edit an existing book or manuscript?", "Yes. You can send your book, ebook, or manuscript for editing and proofreading. I improve grammar, spelling, punctuation, sentence clarity, flow, chapter organization, and consistency while preserving your ideas and writing style."],
  ["Do you provide book interior formatting?", "Yes. Book interior design and formatting is a core part of this service — professional layout, chapter structure, typography, spacing, and print-ready PDF or ebook formatting so your book looks polished inside and out."],
];

export default function MedicalWritingBookEditingGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>›</span><Link href="/research-marketplace">Research Marketplace</Link><span>›</span><span>Writing &amp; Translation</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/research-gig-image-20.png" alt="Medical writing, book editing, and publishing services artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will write medical content, edit books, and design ebook interiors</h1></div>
        <ShareButtons />
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p>Are you looking for professional medical writing, nursing content, ebook writing, book editing, or book interior design services? I am here to help!</p>
          <p>I provide clear, well-organized, engaging, and professionally formatted content tailored to your project and target audience.</p>
          <h3>MY SERVICES INCLUDE:</h3>
          <ul className="research-gig-bullet-list">
            <li>Medical and healthcare content writing.</li>
            <li>Nursing articles and educational content.</li>
            <li>Medical ebook writing.</li>
            <li>Ebook and book editing.</li>
            <li>Proofreading and grammar correction.</li>
            <li>Book interior design and formatting.</li>
            <li>Chapter and manuscript organization.</li>
            <li>Professional PDF and ebook formatting.</li>
            <li>Content rewriting and improvement.</li>
            <li>Reference and citation formatting.</li>
          </ul>
          <h3>WHY CHOOSE MY SERVICE?</h3>
          <ul className="research-gig-bullet-list">
            <li>Clear and reader-friendly writing.</li>
            <li>Professional editing and proofreading.</li>
            <li>Well-structured content.</li>
            <li>Attention to detail.</li>
            <li>Organized and attractive book layouts.</li>
            <li>Reliable communication.</li>
            <li>Timely delivery.</li>
          </ul>
          <p>Whether you need an informative medical article, nursing ebook, professionally edited manuscript, or beautifully formatted book interior, I am ready to help bring your project to life.</p>
          <h3>LET&apos;S WORK TOGETHER!</h3>
          <p><Link href="/contact?project=Medical%20writing%20and%20book%20editing%20support"><strong>Contact me today to discuss your project and get started.</strong></Link></p>
        </section>
        <section className="research-gig-content-section" aria-labelledby="medical-book-packages-title"><h2 id="medical-book-packages-title">Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody><tr><th>Number of manuscripts</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.manuscripts}</td>)}</tr><tr><th>Word count (per manuscript)</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.words}</td>)}</tr><tr><th>Journal selection assistance</th>{packages.map((pkg) => <td key={pkg.name}><strong>{pkg.journal}</strong></td>)}</tr><tr><th>Formatting</th>{packages.map((pkg) => <td key={pkg.name}><strong>{pkg.formatting}</strong></td>)}</tr><tr><th>Revision support</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.revisions}</td>)}</tr><tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
        <section className="research-gig-content-section research-faq" aria-labelledby="medical-book-faq-title"><div className="research-faq-heading"><h2 id="medical-book-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <MedicalBookPackageSelector />
    </div>
  </main>;
}

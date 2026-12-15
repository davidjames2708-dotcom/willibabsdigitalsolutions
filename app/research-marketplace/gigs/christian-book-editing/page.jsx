import Link from "next/link";
import ChristianPackageSelector from "./christian-package-selector";
import "../../research-marketplace.css";
import ShareButtons from "../../share-buttons";

export const metadata = {
  title: "Christian Book Editing & Proofreading | Willibabs Digital Solutions",
  description: "Careful editing and proofreading for Christian books, devotionals, Bible studies, prayer journals, sermons, and faith-based manuscripts — preserving your voice and message.",
  openGraph: {
    title: "Christian Book Editing & Proofreading | Willibabs Digital Solutions",
    description: "Careful editing and proofreading for Christian books, devotionals, Bible studies, prayer journals, sermons, and faith-based manuscripts — preserving your voice and message.",
    url: "https://willibabsdigitalsolutions.com/research-marketplace/gigs/christian-book-editing",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/research-gig-image-22.png", alt: "Christian Book Editing & Proofreading | Willibabs Digital Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Christian Book Editing & Proofreading | Willibabs Digital Solutions",
    description: "Careful editing and proofreading for Christian books, devotionals, Bible studies, prayer journals, sermons, and faith-based manuscripts — preserving your voice and message.",
    images: ["/research-gig-image-22.png"],
  },
};

const packages = [
  { name: "Basic", price: "$50", delivery: "1 day" },
  { name: "Standard", price: "$150", delivery: "3 days" },
  { name: "Premium", price: "$300", delivery: "1 day" },
];

const faqs = [
  ["Do you edit all types of Christian books?", "Yes. We edit and proofread Christian books, devotionals, Bible studies, prayer journals, sermon compilations, inspirational books, memoirs, and other faith-based manuscripts of different lengths and genres."],
  ["Will you preserve my writing style and message?", "Yes, absolutely. Every edit is made with respect for your original voice, message, and purpose. We improve grammar, clarity, flow, and readability without taking away your unique style or altering the meaning of your content."],
  ["Do you work with American and British English?", "Yes. Simply tell us which variety you prefer when ordering, and the manuscript will be edited consistently in American or British English, including spelling, punctuation, and usage conventions."],
  ["Will I receive an edited Word document?", "Yes. You receive your edited manuscript as a Microsoft Word document, with tracked changes where appropriate so you can review every correction and suggestion before accepting them."],
  ["Can you edit a manuscript longer than the package word limit?", "Yes. Please contact us before ordering with your word count, manuscript type, and deadline. We will recommend a suitable package or prepare a custom arrangement for longer books and manuscripts."],
];

export default function ChristianBookEditingGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>›</span><Link href="/research-marketplace">Research Marketplace</Link><span>›</span><span>Editing &amp; Proofreading</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/research-gig-image-22.png" alt="Christian book editing and proofreading service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will edit and proofread your Christian book or manuscript</h1></div>
        <ShareButtons />
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p>Every Christian book carries a message worth communicating clearly. At <strong>Willibabs</strong>, we help authors refine their manuscripts while preserving the voice, message, and purpose behind their writing.</p>
          <p>We provide careful editing and proofreading for Christian books, devotionals, Bible studies, prayer journals, sermons, and other faith-based manuscripts.</p>
          <h3>OUR SERVICES INCLUDE:</h3>
          <ul className="research-gig-bullet-list">
            <li>Grammar, spelling, and punctuation corrections.</li>
            <li>Sentence structure and readability improvements.</li>
            <li>Clarity, consistency, and flow.</li>
            <li>Line and copy editing.</li>
            <li>Proofreading for errors and inconsistencies.</li>
            <li>Respectful editing that preserves your original voice and message.</li>
          </ul>
          <p>Whether you are preparing your first manuscript or refining a book for publication, we approach every project with attention to detail and respect for its content.</p>
          <p>We work with both American and British English and welcome manuscripts of different lengths.</p>
          <p>Let us help you present your message with clarity, confidence, and editorial quality.</p>
          <p><Link href="/contact?project=Christian%20book%20editing%20and%20proofreading%20support"><strong>Place your order today!</strong></Link></p>
        </section>
        <section className="research-gig-content-section" aria-labelledby="christian-packages-title"><h2 id="christian-packages-title">Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody><tr><th>Edited Word document</th>{packages.map((pkg) => <td key={pkg.name}>Included</td>)}</tr><tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
        <section className="research-gig-content-section research-faq" aria-labelledby="christian-faq-title"><div className="research-faq-heading"><h2 id="christian-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <ChristianPackageSelector />
    </div>
  </main>;
}

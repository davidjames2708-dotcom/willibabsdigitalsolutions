import Link from "next/link";
import PeerReviewedPackageSelector from "./peer-reviewed-package-selector";
import "../../research-marketplace.css";
import ShareButtons from "../../share-buttons";

export const metadata = {
  title: "Peer-Reviewed Research Article Writing | Willibabs Digital Solutions",
  description: "Professional research article writing, academic editing, and journal submission support.",
  openGraph: {
    title: "Peer-Reviewed Research Article Writing | Willibabs Digital Solutions",
    description: "Professional research article writing, academic editing, and journal submission support.",
    url: "https://willibabsdigitalsolutions.com/research-marketplace/gigs/peer-reviewed-research-articles",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/research-gig-image-5.png", alt: "Peer-Reviewed Research Article Writing | Willibabs Digital Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Peer-Reviewed Research Article Writing | Willibabs Digital Solutions",
    description: "Professional research article writing, academic editing, and journal submission support.",
    images: ["/research-gig-image-5.png"],
  },
};

const packages = [
  { name: "Basic", price: "$100", articles: "1", journals: "1", delivery: "5 days" },
  { name: "Standard", price: "$200", articles: "3", journals: "2", delivery: "7 days" },
  { name: "Premium", price: "$300", articles: "5", journals: "3", delivery: "10 days" },
];

const faqs = [
  ["What information do you need to begin?", "Please share your research topic, field of study, manuscript draft or source materials, preferred journal if known, citation style, and deadline. We will confirm the scope before work starts."],
  ["Can you write a research article from my topic?", "Yes. We can support the development of a structured research article using the research information, data, instructions, and sources you provide. You remain responsible for reviewing the final manuscript before submission."],
  ["Can you help identify Scopus-indexed journals?", "Yes. We can research journal options that fit your subject area, scope, and publication objectives, including journals listed in recognised indexing databases. Current indexing and suitability should always be confirmed directly with the journal and database."],
  ["Do you edit and format existing manuscripts?", "Yes. Support can include academic editing, proofreading, language refinement, citation checks, and formatting according to a journal's stated author guidelines."],
  ["Can you submit my article to a journal?", "We can guide you through preparing submission materials, such as the manuscript, cover letter, and required documents. Final journal submission and all publication decisions remain with you and the independent journal."],
  ["Do you guarantee journal acceptance or publication?", "No. Journal acceptance, review timelines, and publication decisions are made independently by journal editors and reviewers. Our role is to help prepare a clear, carefully presented manuscript and submission package."],
];

export default function PeerReviewedResearchArticlesGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/research-marketplace">Research Marketplace</Link><span>&#8250;</span><span>Research &amp; Academic Services</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/research-gig-image-5.png" alt="Professional research article writing and publication support" /></div>
        <div className="research-gig-detail-title"><h1>I will write and edit research articles for peer-reviewed journals</h1></div>
        <ShareButtons />
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p>Are you looking for professional research article writing, academic editing, and journal publication support? You&apos;re in the right place.</p>
          <p>We provide professional academic research and publication support designed to help researchers, university lecturers, PhD scholars, postgraduate students, and professionals communicate their research findings effectively and prepare high-quality manuscripts for scholarly publication.</p>
          <p>Whether you are preparing your first research manuscript or seeking to publish in reputable international journals, I offer tailored support throughout the research writing and publication preparation process.</p>
          <h3>MY SERVICES INCLUDE:</h3>
          <ul className="research-gig-bullet-list">
            <li><strong>Research Article Writing Support:</strong> Professional assistance with structuring, developing, and refining research manuscripts across various academic disciplines.</li>
            <li><strong>Journal Selection Assistance:</strong> Guidance in identifying suitable scholarly journals based on your research scope, objectives, and target audience.</li>
            <li><strong>Scopus-Indexed Journal Guidance:</strong> Assistance with identifying suitable Scopus-indexed journals across Q1, Q2, Q3, and Q4 quartiles.</li>
            <li><strong>Academic Editing and Proofreading:</strong> Improving grammar, clarity, coherence, academic language, and overall manuscript presentation.</li>
            <li><strong>Manuscript Formatting:</strong> Formatting research articles according to journal-specific author guidelines and publication requirements.</li>
            <li><strong>Literature Review Support:</strong> Assistance with organizing, synthesizing, and presenting relevant scholarly literature.</li>
            <li><strong>Journal Submission Support:</strong> Guidance through manuscript preparation and journal submission requirements.</li>
          </ul>
          <h3>WHY WORK WITH WILLIBABS?</h3>
          <ul className="research-gig-bullet-list">
            <li>Commitment to academic quality and research integrity.</li><li>Originality-focused writing and editing.</li><li>Attention to detail and journal-specific requirements.</li><li>Timely communication and reliable delivery.</li><li>Confidential handling of your research materials.</li><li>Professional support tailored to your academic objectives.</li>
          </ul>
          <h3>WHO CAN BENEFIT FROM WILLIBABS SERVICES?</h3>
          <ul className="research-gig-bullet-list"><li>University lecturers and academic researchers.</li><li>PhD and doctoral candidates.</li><li>Master&apos;s and postgraduate students.</li><li>Independent researchers and research professionals.</li><li>Academics preparing manuscripts for international journals.</li></ul>
          <p><strong>Let&apos;s Make Your Research Publication-Ready!</strong></p>
          <p>Your research deserves to be presented professionally. <Link href="/contact?project=Peer-reviewed%20research%20article%20support"><strong>Send us a message</strong></Link> before placing your order so we can discuss your research objectives, requirements, and expected deliverables.</p>
        </section>
        <section className="research-gig-content-section" aria-labelledby="peer-reviewed-packages-title">
          <h2 id="peer-reviewed-packages-title">Compare packages</h2>
          <div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody>
            <tr><th>Articles included</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.articles}</td>)}</tr>
            <tr><th>Word count (per article)</th>{packages.map((pkg) => <td key={pkg.name}>5,000</td>)}</tr>
            <tr><th>Journal selection assistance</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.journals}</td>)}</tr>
            <tr><th>Formatting (journal style)</th>{packages.map((pkg) => <td key={pkg.name}><strong>APA, MLA, IEEE, Harvard, Chicago, Vancouver, Springer, Elsevier, and specific journal author guidelines.</strong></td>)}</tr>
            <tr><th>Submission support</th>{packages.map((pkg) => <td key={pkg.name}>Yes</td>)}</tr>
            <tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr>
          </tbody></table></div>
        </section>
        <section className="research-gig-content-section research-faq" aria-labelledby="peer-reviewed-faq-title">
          <div className="research-faq-heading"><h2 id="peer-reviewed-faq-title">Frequently Asked Questions</h2></div>
          <div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
        </section>
      </div>
      <PeerReviewedPackageSelector />
    </div>
  </main>;
}

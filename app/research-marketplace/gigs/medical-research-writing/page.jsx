import Link from "next/link";
import MedicalPackageSelector from "./medical-package-selector";
import "../../research-marketplace.css";
import ShareButtons from "../../share-buttons";

export const metadata = {
  title: "Medical Articles, Research Papers & Nursing Writing | Willibabs Digital Solutions",
  description: "Professional medical article writing, scientific research papers, review articles, and nursing research content — well-researched, original, and properly referenced.",
  openGraph: {
    title: "Medical Articles, Research Papers & Nursing Writing | Willibabs Digital Solutions",
    description: "Professional medical article writing, scientific research papers, review articles, and nursing research content — well-researched, original, and properly referenced.",
    url: "https://willibabsdigitalsolutions.com/research-marketplace/gigs/medical-research-writing",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/research-gig-image-19.png", alt: "Medical Articles, Research Papers & Nursing Writing | Willibabs Digital Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Medical Articles, Research Papers & Nursing Writing | Willibabs Digital Solutions",
    description: "Professional medical article writing, scientific research papers, review articles, and nursing research content — well-researched, original, and properly referenced.",
    images: ["/research-gig-image-19.png"],
  },
};

const packages = [
  { name: "Basic", price: "$10", delivery: "2 days" },
  { name: "Standard", price: "$30", delivery: "3 days" },
  { name: "Premium", price: "$60", delivery: "4 days" },
];

const faqs = [
  ["What types of academic writing services do you offer?", "Medical articles, scientific research papers, review articles, nursing research papers, case studies, literature reviews, essays, and reports — written, edited, or proofread to academic standards."],
  ["Can you help with medical and nursing research?", "Yes. Medical, nursing, and health-science topics are a core focus of this gig, including clinical topics, public health, patient care, evidence-based practice, and healthcare research."],
  ["Do you follow specific formatting guidelines?", "Yes. APA 7th Edition is the default for medical and nursing work, and MLA, Harvard, Vancouver, or journal-specific styles can be followed where required. Please mention your required style when ordering."],
  ["Can you edit an existing research paper?", "Yes. You can send a draft for editing, proofreading, restructuring, or formatting. Your original arguments and findings are preserved while clarity, flow, accuracy, and presentation are improved."],
  ["Do you provide references and citations?", "Yes. Every paper is supported with credible, properly cited sources — peer-reviewed journals and authoritative medical or scientific literature — with a complete reference list in your required style."],
  ["Can I request a specific word count?", "Yes. Let us know the required word count when ordering or messaging, and the work will be written or edited to that length. For large projects, contact us first so we can agree on scope and delivery."],
  ["Do you accept urgent projects?", "Yes, where possible. Please contact us before ordering with your deadline so we can confirm availability and recommend the most suitable package."],
];

export default function MedicalResearchWritingGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>›</span><Link href="/research-marketplace">Research Marketplace</Link><span>›</span><span>Research &amp; Academic Writing</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/research-gig-image-19.png" alt="Medical articles, research papers, and nursing content writing service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will write medical articles, research papers, reviews, scientific and nursing research papers</h1></div>
        <ShareButtons />
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <h3>PROFESSIONAL MEDICAL, SCIENTIFIC &amp; NURSING WRITING</h3>
          <p>Need well-researched, original medical or nursing content? I provide professional writing and editing services for students, researchers, healthcare professionals, and academics in medical, nursing, and science fields.</p>
          <h3>MY SERVICES INCLUDE:</h3>
          <ul className="research-gig-bullet-list">
            <li>Medical article writing.</li>
            <li>Scientific research paper writing and editing.</li>
            <li>Review articles and literature reviews.</li>
            <li>Nursing research papers and evidence-based practice content.</li>
            <li>Case studies and clinical reports.</li>
            <li>Health science essays and assignments.</li>
            <li>Referencing and citations in APA, MLA, Harvard, or Vancouver style.</li>
            <li>Formatting to journal or institutional style.</li>
            <li>Proofreading, editing, and plagiarism-free presentation.</li>
          </ul>
          <p>Every piece of work is carefully researched using credible, peer-reviewed sources, properly cited, and tailored to your instructions and required guidelines.</p>
          <h3>WHY CHOOSE MY SERVICE?</h3>
          <ul className="research-gig-bullet-list">
            <li>High-quality, well-researched content.</li>
            <li>100% original work.</li>
            <li>Attention to detail and accuracy.</li>
            <li>Timely delivery.</li>
            <li>Professional communication.</li>
            <li>Confidential handling of your documents.</li>
          </ul>
          <p>Get professional, well-researched, and engaging content today.</p>
          <p><strong>Before ordering, please send your topic, word count, required referencing style, and deadline</strong> so we can choose the right package for your project.</p>
          <p><Link href="/contact?project=Medical%20and%20nursing%20research%20writing%20support"><strong>Place your order today!</strong></Link></p>
        </section>
        <section className="research-gig-content-section" aria-labelledby="medical-packages-title"><h2 id="medical-packages-title">Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody>{["Number of manuscripts", "Journal selection assistance", "Formatting (journal style)", "Submission support", "Revision support"].map((feature) => <tr key={feature}><th>{feature}</th>{packages.map((pkg) => <td key={pkg.name}>Included</td>)}</tr>)}<tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
        <section className="research-gig-content-section research-faq" aria-labelledby="medical-faq-title"><div className="research-faq-heading"><h2 id="medical-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <MedicalPackageSelector />
    </div>
  </main>;
}

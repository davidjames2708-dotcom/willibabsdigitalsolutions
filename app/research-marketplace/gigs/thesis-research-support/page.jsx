import Link from "next/link";
import ThesisPackageSelector from "./thesis-package-selector";
import "../../research-marketplace.css";
import ShareButtons from "../../share-buttons";

export const metadata = {
  title: "Professional Thesis Research Support | Willibabs Digital Solutions",
  description: "Professional thesis and dissertation support, academic editing, proofreading, research guidance, and formatting.",
  openGraph: {
    title: "Professional Thesis Research Support | Willibabs Digital Solutions",
    description: "Professional thesis and dissertation support, academic editing, proofreading, research guidance, and formatting.",
    url: "https://willibabsdigitalsolutions.com/research-marketplace/gigs/thesis-research-support",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/research-gig-image-9.png", alt: "Professional Thesis Research Support | Willibabs Digital Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Professional Thesis Research Support | Willibabs Digital Solutions",
    description: "Professional thesis and dissertation support, academic editing, proofreading, research guidance, and formatting.",
    images: ["/research-gig-image-9.png"],
  },
};

const packages = [
  { name: "Basic", price: "$30", words: "1,000", scope: "Editing and thesis-structure guidance", delivery: "5 days" },
  { name: "Standard", price: "$40", words: "2,000", scope: "Editing, literature review and methodology guidance", delivery: "7 days" },
  { name: "Premium", price: "$70", words: "4,000", scope: "Comprehensive editing, formatting and research guidance", delivery: "10 days" },
];

const faqs = [
  ["Do you provide thesis and dissertation writing assistance?", "Yes. We provide ethical support with planning, structure, research development, literature reviews, methodology, academic editing, formatting, and referencing. You remain responsible for your own final academic work."],
  ["Can you help with thesis editing and proofreading?", "Yes. We can improve grammar, clarity, flow, consistency, academic tone, citations, and formatting while preserving your original ideas and voice."],
  ["Do you assist with literature reviews?", "Yes. We can help organise a literature review, refine its structure, improve synthesis, and support appropriate referencing using sources you provide or approve."],
  ["Do you provide SPSS and statistical data analysis?", "We can provide guidance for interpreting results and presenting analysis. Please share your dataset, research questions, required method, and institutional requirements before ordering."],
  ["Can you help with research methodology?", "Yes. We can provide guidance on research design, research questions, methodology structure, data-collection plans, and the presentation of your approach."],
  ["What do you need to get started?", "Please send your topic, current draft or outline, academic level, university guidelines, citation style, required support, and preferred deadline."],
];

export default function ThesisResearchSupportGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/research-marketplace">Research Marketplace</Link><span>&#8250;</span><span>Thesis &amp; Dissertation Support</span></nav>
    <div className="research-gig-detail-layout"><div className="research-gig-detail-main">
      <div className="research-gig-detail-cover"><img src="/research-gig-image-9.png" alt="Professional thesis writing assistance and research support service artwork" /></div>
      <div className="research-gig-detail-title"><h1>I will provide professional thesis writing assistance, editing and proofreading</h1></div>
        <ShareButtons />
      <section className="research-gig-content-section"><h2>About This Gig</h2><h3>PROFESSIONAL THESIS WRITING, EDITING &amp; RESEARCH ASSISTANCE</h3><p>Need expert assistance with your thesis or research project? I provide professional <strong>thesis writing, dissertation assistance, academic editing, and research support</strong> tailored to your academic requirements.</p><p>Whether you&apos;re working on a Bachelor&apos;s, Master&apos;s, or PhD project, I can help you develop a well-structured, clear, and academically sound document.</p><h3>MY SERVICES INCLUDE:</h3><ul className="research-gig-bullet-list"><li>Thesis and dissertation writing assistance</li><li>Research proposal development</li><li>Literature review and referencing</li><li>Research methodology and data analysis guidance</li><li>Chapter-by-chapter writing support</li><li>Proofreading, editing, and formatting</li><li>APA, MLA, Harvard, and IEEE referencing</li><li>Plagiarism checks and citation support</li></ul><p>I focus on quality research, proper academic formatting, credible references, and timely delivery.</p><p><Link href="/contact?project=Thesis%20and%20dissertation%20research%20support"><strong>Send me a message before ordering</strong></Link> so we can discuss your topic, requirements, and project scope. Let&apos;s make your research project stronger and more professional.</p></section>
      <section className="research-gig-content-section"><h2>Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody><tr><th>Word count (total)</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.words}</td>)}</tr><tr><th>Thesis and research support</th>{packages.map((pkg) => <td key={pkg.name}><strong>{pkg.scope}</strong></td>)}</tr><tr><th>Academic formatting and referencing</th>{packages.map((pkg) => <td key={pkg.name}>Included</td>)}</tr><tr><th>Revision support</th>{packages.map((pkg) => <td key={pkg.name}>One revision</td>)}</tr><tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
      <section className="research-gig-content-section research-faq" aria-labelledby="thesis-faq-title"><div className="research-faq-heading"><h2 id="thesis-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
    </div><ThesisPackageSelector /></div>
  </main>;
}

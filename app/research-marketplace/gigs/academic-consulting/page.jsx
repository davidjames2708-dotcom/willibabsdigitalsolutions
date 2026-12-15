import Link from "next/link";
import AcademicConsultingPackageSelector from "./academic-consulting-package-selector";
import "../../research-marketplace.css";
import ShareButtons from "../../share-buttons";

export const metadata = {
  title: "Professional Academic Consulting & Research Support | Willibabs Digital Solutions",
  description: "Professional academic consulting, research guidance, and tailored project support.",
  openGraph: {
    title: "Professional Academic Consulting & Research Support | Willibabs Digital Solutions",
    description: "Professional academic consulting, research guidance, and tailored project support.",
    url: "https://willibabsdigitalsolutions.com/research-marketplace/gigs/academic-consulting",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/research-gig-image-8.png", alt: "Professional Academic Consulting & Research Support | Willibabs Digital Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Professional Academic Consulting & Research Support | Willibabs Digital Solutions",
    description: "Professional academic consulting, research guidance, and tailored project support.",
    images: ["/research-gig-image-8.png"],
  },
};

const packages = [
  { name: "Basic", price: "$25", consultation: "30 minutes", review: "Up to 5 pages", guidance: "Focused guidance", delivery: "5 days" },
  { name: "Standard", price: "$50", consultation: "60 minutes", review: "Up to 15 pages", guidance: "Detailed guidance", delivery: "7 days" },
  { name: "Premium", price: "$75", consultation: "90 minutes", review: "Up to 30 pages", guidance: "Comprehensive guidance", delivery: "10 days" },
];

const faqs = [
  ["What academic consulting services do you offer?", "We provide tailored guidance for research projects, proposals, literature reviews, methodology, thesis and dissertation planning, academic writing, editing, formatting, and referencing."],
  ["Do you support undergraduate, Master's, and PhD students?", "Yes. We support students and researchers at undergraduate, postgraduate, Master's, doctoral, and professional research levels."],
  ["Can you help with thesis and dissertation projects?", "Yes. We can provide guidance on structure, research questions, literature reviews, methodology, formatting, referencing, and manuscript preparation."],
  ["Can you help with journal publication and research articles?", "Yes. We can support journal selection research, article development, academic editing, formatting, and submission preparation. Journal decisions remain independent."],
  ["Which referencing styles do you support?", "We support APA, MLA, Harvard, IEEE, Chicago, Vancouver, and other styles required by your institution or target journal."],
  ["Can you improve my Google Scholar and ResearchGate profile?", "Yes. We can provide ethical profile setup, publication organisation, metadata checks, and visibility guidance for Google Scholar and ResearchGate."],
  ["Can I request a customized academic consulting package?", "Yes. Contact us with your project type, materials, goals, and deadline. We will recommend a suitable scope and quote before work begins."],
];

export default function AcademicConsultingGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/research-marketplace">Research Marketplace</Link><span>&#8250;</span><span>Academic Consulting</span></nav>
    <div className="research-gig-detail-layout"><div className="research-gig-detail-main">
      <div className="research-gig-detail-cover"><img src="/research-gig-image-8.png" alt="Professional academic consulting research support service artwork" /></div>
      <div className="research-gig-detail-title"><h1>I will provide Professional Academic Consulting Research Support Services</h1></div>
        <ShareButtons />
      <section className="research-gig-content-section"><h2>About This Gig</h2><h3>EXPERT GUIDANCE FOR RESEARCH &amp; ACADEMIC PROJECTS</h3><p>Are you looking for reliable <strong>academic consulting and research support</strong>? I provide professional academic assistance to students, researchers, graduates, and professionals seeking quality guidance for their academic projects.</p><h3>MY SERVICES INCLUDE:</h3><ul className="research-gig-bullet-list"><li>Academic research and consultation</li><li>Thesis and dissertation assistance</li><li>Research proposal development</li><li>Journal article writing and editing</li><li>Literature review and methodology support</li><li>Academic proofreading and formatting</li><li>SPSS, Excel, Python, and R data analysis guidance</li><li>Google Scholar and ResearchGate profile optimization</li><li>Citation visibility and peer review application guidance</li><li>Referencing in APA, MLA, Harvard, and IEEE styles</li></ul><p>Whether you are working on an undergraduate project, MSc/MEng thesis, PhD research, journal manuscript, or academic publication, I provide tailored support based on your requirements.</p><p>Expect well-organized academic content, clear communication, attention to detail, and timely delivery.</p><p><strong>Let&apos;s strengthen your academic work with professional research support.</strong></p><p><Link href="/contact?project=Academic%20consulting%20and%20research%20support"><strong>Contact us before ordering</strong></Link> to discuss your project and requirements.</p></section>
      <section className="research-gig-content-section"><h2>Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody><tr><th>Academic consultation</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.consultation}</td>)}</tr><tr><th>Document review</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.review}</td>)}</tr><tr><th>Research and methodology guidance</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.guidance}</td>)}</tr><tr><th>Referencing and formatting guidance</th>{packages.map((pkg) => <td key={pkg.name}>Included</td>)}</tr><tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
      <section className="research-gig-content-section research-faq" aria-labelledby="consulting-faq-title"><div className="research-faq-heading"><h2 id="consulting-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
    </div><AcademicConsultingPackageSelector /></div>
  </main>;
}

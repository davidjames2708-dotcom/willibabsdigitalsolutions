import Link from "next/link";
import ProposalPackageSelector from "./proposal-package-selector";
import "../../research-marketplace.css";

export const metadata = {
  title: "Research Proposal Writing | Willibabs Digital Solutions",
  description: "Professional research proposal writing for thesis, dissertation, and funding applications - problem statement, objectives, methodology, and references.",
};

const packages = [
  { name: "Basic", price: "$60", r1: "Up to 2,000 words", r2: "Core proposal sections", delivery: "4 days" },
  { name: "Standard", price: "$120", r1: "Up to 4,000 words", r2: "Full proposal + preliminary literature review", delivery: "6 days" },
  { name: "Premium", price: "$200", r1: "Up to 7,000 words + full methodology detail", r2: "Complete proposal + timeline + budget outline", delivery: "8 days" }
];

const faqs = [
  ["What information do you need from me?", "Your field of study, topic or area of interest, academic level, institutional guidelines or template if available, and any specific requirements from your supervisor or funding body."],
  ["Can you follow my university's template?", "Yes. Share the template or guidelines and the proposal will be structured exactly to those requirements."],
  ["Will the proposal be original?", "Yes. Every proposal is written from scratch for your specific project - original, plagiarism-free academic work."],
  ["Can you help me refine my topic first?", "Yes. If your topic is still broad, contact us before ordering and we can help narrow it into a researchable, focused project."],
  ["Do you write funding or grant proposals?", "Yes. The Premium package suits funding applications, including timeline and budget outline sections where required."]
];

export default function ResearchProposalWritingGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/research-marketplace">Research Marketplace</Link><span>&#8250;</span><span>Research &amp; Academic Services</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/research-gig-image-26.jpg" alt="Research proposal writing service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will write your research proposal for thesis, dissertation, or funding applications</h1></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p>Welcome to <strong>Willibabs!</strong></p>
          <p>Do you need a compelling, well-structured research proposal that gets approved? I&apos;m here to help!</p>
          <p>I provide professional research proposal writing for undergraduate, master&apos;s, and PhD projects, as well as grant and funding applications - clear problem definition, strong methodology, and correct academic structure.</p>
          <h3>MY <li>Background and problem statement development.</li><li>Research questions, objectives, and hypotheses.</li><li>Preliminary literature review.</li><li>Methodology and research design.</li><li>Significance and scope definition.</li><li>Correct referencing in your required style.</li> INCLUDE:</h3>
          <ul className="research-gig-bullet-list"><li>Background and problem statement development.</li><li>Research questions, objectives, and hypotheses.</li><li>Preliminary literature review.</li><li>Methodology and research design.</li><li>Significance and scope definition.</li><li>Correct referencing in your required style.</li></ul>
          <h3>PROJECTS I CAN SUPPORT:</h3>
          <ul className="research-gig-bullet-list"><li>Undergraduate project proposals.</li><li>Master&apos;s thesis proposals.</li><li>PhD dissertation proposals.</li><li>Grant and funding applications.</li><li>Concept notes and pre-proposals.</li><li>Institutional proposal formats and templates.</li></ul>
          <h3>WHY CHOOSE WILLIBABS?</h3>
          <ul className="research-gig-bullet-list"><li>Clear, logical, and persuasive structure.</li><li>Methodology matched to your research questions.</li><li>On-time delivery.</li><li>Professional communication.</li><li>Client satisfaction.</li></ul>
          <p>Let <strong>Willibabs</strong> handle your research work professionally and confidentially.</p>
          <p><Link href="/contact?project=research%20proposal%20support"><strong>Place your order today.</strong></Link> Let&apos;s get your proposal approved!</p>
        </section>
        <section className="research-gig-content-section" aria-labelledby="research_proposal_writing-packages-title"><h2 id="research_proposal_writing-packages-title">Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody><tr><th>Proposal length</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.r1}</td>)}</tr><tr><th>Content depth</th>{packages.map((pkg) => <td key={pkg.name}><strong>{pkg.r2}</strong></td>)}</tr><tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
        <section className="research-gig-content-section research-faq" aria-labelledby="research_proposal_writing-faq-title"><div className="research-faq-heading"><h2 id="research_proposal_writing-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <ProposalPackageSelector />
    </div>
  </main>;
}

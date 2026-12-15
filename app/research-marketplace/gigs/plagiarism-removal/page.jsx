import Link from "next/link";
import PlagiarismPackageSelector from "./plagiarism-package-selector";
import "../../research-marketplace.css";

export const metadata = {
  title: "Plagiarism Removal & Reduction | Willibabs Digital Solutions",
  description: "Professional plagiarism reduction and rewriting to bring your document within institutional similarity limits while preserving meaning and academic quality.",
};

const packages = [
  { name: "Basic", price: "$25", r1: "3,000", r2: "Flagged passages rewritten", delivery: "2 days" },
  { name: "Standard", price: "$45", r1: "6,000", r2: "Full rewrite + similarity report review", delivery: "4 days" },
  { name: "Premium", price: "$75", r1: "10,000", r2: "Comprehensive rewrite + report review + final polish", delivery: "6 days" }
];

const faqs = [
  ["How much can you reduce my similarity score?", "Results depend on the document and the sources flagged. Share your similarity report before ordering and we will tell you honestly what reduction is achievable."],
  ["Will my meaning change?", "No. Rewriting preserves your arguments, findings, and academic meaning - only the expression changes."],
  ["Do you use AI or spinning tools?", "No. All rewriting is done carefully by human editors. Automated spinning tools produce incoherent text and are never used."],
  ["Will my citations be affected?", "Properly quoted and referenced material is preserved. We focus reduction on passages that can be legitimately rephrased."],
  ["Which report formats do you accept?", "Turnitin, iThenticate, or any institutional similarity report. If you do not have a report, contact us and we will advise on the best way forward."]
];

export default function PlagiarismRemovalGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/research-marketplace">Research Marketplace</Link><span>&#8250;</span><span>Writing &amp; Translation</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/research-gig-image-24.png" alt="Plagiarism removal and reduction service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will reduce plagiarism and rewrite your document to meet similarity limits</h1></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p>Welcome to <strong>Willibabs!</strong></p>
          <p>Is a high similarity report putting your thesis, dissertation, or article at risk? I&apos;m here to help!</p>
          <p>I provide careful plagiarism reduction services, rewriting flagged content in original academic language while preserving your meaning, arguments, and referencing integrity.</p>
          <h3>MY <li>Rewriting of similarity-flagged passages.</li><li>Paraphrasing in clear academic language.</li><li>Proper restructuring of sentences and paragraphs.</li><li>Preservation of citations and referenced content.</li><li>Similarity report review and targeted reduction.</li><li>Final quality and coherence check.</li> INCLUDE:</h3>
          <ul className="research-gig-bullet-list"><li>Rewriting of similarity-flagged passages.</li><li>Paraphrasing in clear academic language.</li><li>Proper restructuring of sentences and paragraphs.</li><li>Preservation of citations and referenced content.</li><li>Similarity report review and targeted reduction.</li><li>Final quality and coherence check.</li></ul>
          <h3>PROJECTS I CAN SUPPORT:</h3>
          <ul className="research-gig-bullet-list"><li>Theses and dissertations.</li><li>Research articles and manuscripts.</li><li>Essays and assignments.</li><li>Literature reviews.</li><li>Reports and project documents.</li><li>Any document with a similarity report.</li></ul>
          <h3>WHY CHOOSE WILLIBABS?</h3>
          <ul className="research-gig-bullet-list"><li>Significant, verifiable similarity reduction.</li><li>Meaning and academic quality preserved.</li><li>On-time delivery.</li><li>Confidential document handling.</li><li>Client satisfaction.</li></ul>
          <p>Let <strong>Willibabs</strong> handle your research work professionally and confidentially.</p>
          <p><Link href="/contact?project=plagiarism%20reduction%20support"><strong>Place your order today.</strong></Link> Let&apos;s bring your document within the required limits!</p>
        </section>
        <section className="research-gig-content-section" aria-labelledby="plagiarism_removal-packages-title"><h2 id="plagiarism_removal-packages-title">Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody><tr><th>Word count (total)</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.r1}</td>)}</tr><tr><th>Reduction depth</th>{packages.map((pkg) => <td key={pkg.name}><strong>{pkg.r2}</strong></td>)}</tr><tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
        <section className="research-gig-content-section research-faq" aria-labelledby="plagiarism_removal-faq-title"><div className="research-faq-heading"><h2 id="plagiarism_removal-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <PlagiarismPackageSelector />
    </div>
  </main>;
}

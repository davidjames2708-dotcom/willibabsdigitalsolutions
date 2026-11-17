import Link from "next/link";
import PeerReviewedPackageSelector from "./peer-reviewed-package-selector";
import "../../research-marketplace.css";

export const metadata = {
  title: "Peer-Reviewed Research Article Writing | Willibabs Digital Solutions",
  description: "Professional research article writing, academic editing, and journal submission support.",
};

const packages = [
  { name: "Basic", price: "$100", articles: "1", journals: "1", delivery: "5 days" },
  { name: "Standard", price: "$200", articles: "3", journals: "2", delivery: "7 days" },
  { name: "Premium", price: "$300", articles: "5", journals: "3", delivery: "10 days" },
];

export default function PeerReviewedResearchArticlesGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>â€º</span><Link href="/research-marketplace">Research Marketplace</Link><span>â€º</span><span>Research &amp; Academic Services</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/research-gig-image-5.png" alt="Professional research article writing and publication support" /></div>
        <div className="research-gig-detail-title"><h1>I will write and edit research articles for peer-reviewed journals</h1></div>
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
      </div>
      <PeerReviewedPackageSelector />
    </div>
  </main>;
}

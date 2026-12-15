import Link from "next/link";
import GoogleScholarPackageSelector from "./google-scholar-package-selector";
import "../../research-marketplace.css";
import ShareButtons from "../../share-buttons";

export const metadata = {
  title: "Google Scholar Research Article Publication | Willibabs Digital Solutions",
  description: "Research article writing, editing, journal selection, and publication support.",
  openGraph: {
    title: "Google Scholar Research Article Publication | Willibabs Digital Solutions",
    description: "Research article writing, editing, journal selection, and publication support.",
    url: "https://willibabsdigitalsolutions.com/research-marketplace/gigs/google-scholar-research-articles",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/research-gig-image-3.png", alt: "Google Scholar Research Article Publication | Willibabs Digital Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Google Scholar Research Article Publication | Willibabs Digital Solutions",
    description: "Research article writing, editing, journal selection, and publication support.",
    images: ["/research-gig-image-3.png"],
  },
};

const faqs = [
  ["What do you need to get started?", "Please share your research topic, field of study, manuscript draft or source materials, references, target journal if known, and preferred deadline."],
  ["Can you write a research article from my topic?", "Yes. Article development is based on the research information, data, instructions, and sources you provide. You review the manuscript before submission."],
  ["Do you help select Google Scholar-indexed journals?", "Yes. I can help research suitable journal options and review their scope and author guidelines. You should confirm current indexing directly with the journal and database before submission."],
  ["Can you edit and format an existing manuscript?", "Yes. Support includes academic editing, proofreading, reference formatting, and alignment with a journal’s stated author guidelines."],
  ["Can you assist with journal submission?", "Yes. I can help prepare the manuscript, cover letter, and submission materials according to the selected journal’s requirements."],
  ["Can you revise a manuscript after reviewer feedback?", "Yes. You can share genuine reviewer comments for support with revisions and preparing a clear response document."],
];

const packages = [
  { name: "Basic", price: "$80", articles: "1", journals: "1", delivery: "5 days" },
  { name: "Standard", price: "$100", articles: "3", journals: "2", delivery: "7 days" },
  { name: "Premium", price: "$150", articles: "5", journals: "3", delivery: "10 days" },
];

export default function GoogleScholarResearchArticlesGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>›</span><Link href="/research-marketplace">Research Marketplace</Link><span>›</span><span>Research &amp; Academic Services</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/research-gig-image-3.png" alt="Google Scholar research article publication service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will write and publish research articles in Google Scholar Indexed Journals</h1></div>
        <ShareButtons />
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <h3>Professional Research Article Writing, Manuscript Editing &amp; Journal Publication Support</h3>
          <p>Are you looking for professional assistance with preparing a high-quality research article for academic journal submission? I provide comprehensive research writing and manuscript development support to researchers, academics, scholars, and professionals seeking to communicate their research effectively.</p>
          <p>Whether you need assistance developing a research article, refining an existing manuscript, identifying suitable academic journals, or preparing your paper for submission, I am committed to delivering well-structured, carefully researched, and professionally presented work.</p>
          <h3>MY SERVICES INCLUDE:</h3>
          <ul className="research-gig-bullet-list"><li><strong>Research Article Writing:</strong> Development of well-structured academic research articles.</li><li><strong>Academic Manuscript Editing:</strong> Improving clarity, coherence, structure, and academic presentation.</li><li><strong>Journal Identification:</strong> Researching suitable journals based on your subject area and publication objectives.</li><li><strong>Scopus &amp; Web of Science Journal Guidance:</strong> Assistance with identifying journals indexed in recognised academic databases.</li><li><strong>Google Scholar Research:</strong> Identifying relevant scholarly publications and research sources.</li><li><strong>Literature Reviews:</strong> Comprehensive literature reviews and systematic review support.</li><li><strong>Manuscript Formatting:</strong> Formatting manuscripts according to journal-specific author guidelines.</li><li><strong>Proofreading &amp; Referencing:</strong> Academic proofreading, citation management, and referencing in APA, IEEE, Harvard, and other styles.</li><li><strong>Journal Submission Support:</strong> Guidance on manuscript preparation, submission requirements, and publication processes.</li><li><strong>Reviewer Response Support:</strong> Assistance with preparing responses to reviewers and addressing manuscript revisions.</li></ul>
          <h3>WHY WORK WITH WILLIBABS</h3>
          <ul className="research-gig-bullet-list"><li>Professionally structured and well-presented academic content.</li><li>Attention to research accuracy, clarity, and consistency.</li><li>Proper referencing and adherence to academic guidelines.</li><li>Clear, responsive, and professional communication.</li><li>Commitment to deadlines and project requirements.</li><li>Ethical research and publication practices.</li></ul>
          <h3>LET'S WORK ON YOUR NEXT RESEARCH PROJECT!</h3>
          <p>Whether you are an independent researcher, postgraduate student, academic, lecturer, or research professional, we are ready to support your scholarly writing and manuscript preparation needs.</p>
          <p><Link href="/contact?project=Google%20Scholar%20research%20article%20support"><strong>Contact us today</strong></Link> with your research topic, manuscript requirements, or target journal. Let's discuss how I can help you prepare your work for academic publication.</p>
        </section>
        <section className="research-gig-content-section" aria-labelledby="google-scholar-packages-title">
          <h2 id="google-scholar-packages-title">Compare packages</h2>
          <div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody>
            <tr><th>Articles included</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.articles}</td>)}</tr>
            <tr><th>Word count (per article)</th>{packages.map((pkg) => <td key={pkg.name}>5,000</td>)}</tr>
            <tr><th>Journal selection assistance</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.journals}</td>)}</tr>
            <tr><th>Formatting (journal style)</th>{packages.map((pkg) => <td key={pkg.name}><strong>APA, MLA, IEEE, Harvard, Chicago, Vancouver, Springer, Elsevier, and specific journal author guidelines.</strong></td>)}</tr>
            <tr><th>Submission support</th>{packages.map((pkg) => <td key={pkg.name}>Yes</td>)}</tr>
            <tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr>
          </tbody></table></div>
        </section>
        <section className="research-gig-content-section research-faq" aria-labelledby="google-scholar-faq-title">
          <div className="research-faq-heading"><h2 id="google-scholar-faq-title">Frequently Asked Questions</h2><a href="#google-scholar-faq-title">See All</a></div>
          <div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
        </section>
      </div>
      <GoogleScholarPackageSelector />
    </div>
  </main>;
}

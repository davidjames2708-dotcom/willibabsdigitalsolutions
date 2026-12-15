import Link from "next/link";
import LitReviewPackageSelector from "./lit-review-package-selector";
import "../../research-marketplace.css";

export const metadata = {
  title: "Systematic Literature Review Writing | Willibabs Digital Solutions",
  description: "Professional systematic literature review writing following PRISMA and institutional guidelines - database search, screening, synthesis, and academic write-up.",
};

const packages = [
  { name: "Basic", price: "$80", r1: "Up to 15 sources", r2: "Thematic summary", delivery: "5 days" },
  { name: "Standard", price: "$150", r1: "Up to 30 sources", r2: "Critical thematic synthesis", delivery: "7 days" },
  { name: "Premium", price: "$250", r1: "Up to 50 sources + PRISMA documentation", r2: "Full critical synthesis + gap analysis + framework", delivery: "10 days" }
];

const faqs = [
  ["What is the difference between a narrative and a systematic review?", "A narrative review summarizes literature on a topic broadly. A systematic review follows a documented, reproducible search and screening methodology, often reported with a PRISMA flow diagram."],
  ["Which citation styles do you support?", "APA, Harvard, MLA, Chicago, Vancouver, and most institutional styles. Tell us your required style when ordering."],
  ["Are the sources real and verifiable?", "Yes. All sources are genuine scholarly publications - journal articles, books, and conference papers - with correct bibliographic details you can verify."],
  ["Can you work with sources I already have?", "Yes. You can provide your own source list, or we can conduct the search and selection for you."],
  ["Do you follow PRISMA 2020 guidelines?", "Yes. The Premium package follows PRISMA 2020 including the flow diagram, search strategy documentation, and screening records."]
];

export default function SystematicLiteratureReviewGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/research-marketplace">Research Marketplace</Link><span>&#8250;</span><span>Research &amp; Academic Services</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/research-gig-image-25.png" alt="Systematic literature review writing service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will write your systematic literature review following PRISMA guidelines</h1></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p>Welcome to <strong>Willibabs!</strong></p>
          <p>Do you need a rigorous, well-structured literature review for your thesis, dissertation, or journal article? I&apos;m here to help!</p>
          <p>I provide professional literature review writing, from structured database searches and screening to critical synthesis and academic write-up following PRISMA or your institution&apos;s guidelines.</p>
          <h3>MY <li>Structured database search strategy.</li><li>Study screening and selection documentation.</li><li>PRISMA flow diagram preparation.</li><li>Critical synthesis of themes and findings.</li><li>Identification of research gaps.</li><li>Correct referencing in your required style.</li> INCLUDE:</h3>
          <ul className="research-gig-bullet-list"><li>Structured database search strategy.</li><li>Study screening and selection documentation.</li><li>PRISMA flow diagram preparation.</li><li>Critical synthesis of themes and findings.</li><li>Identification of research gaps.</li><li>Correct referencing in your required style.</li></ul>
          <h3>PROJECTS I CAN SUPPORT:</h3>
          <ul className="research-gig-bullet-list"><li>Thesis and dissertation literature review chapters.</li><li>Systematic review articles for journals.</li><li>Narrative and scoping reviews.</li><li>Annotated bibliographies.</li><li>Theoretical and conceptual frameworks.</li><li>Standalone literature review assignments.</li></ul>
          <h3>WHY CHOOSE WILLIBABS?</h3>
          <ul className="research-gig-bullet-list"><li>Methodologically rigorous approach.</li><li>Genuine, verifiable scholarly sources.</li><li>On-time delivery.</li><li>Clear communication at every stage.</li><li>Client satisfaction.</li></ul>
          <p>Let <strong>Willibabs</strong> handle your research work professionally and confidentially.</p>
          <p><Link href="/contact?project=literature%20review%20support"><strong>Place your order today.</strong></Link> Let&apos;s build your review on solid evidence!</p>
        </section>
        <section className="research-gig-content-section" aria-labelledby="systematic_literature_review-packages-title"><h2 id="systematic_literature_review-packages-title">Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody><tr><th>Review scope</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.r1}</td>)}</tr><tr><th>Synthesis depth</th>{packages.map((pkg) => <td key={pkg.name}><strong>{pkg.r2}</strong></td>)}</tr><tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
        <section className="research-gig-content-section research-faq" aria-labelledby="systematic_literature_review-faq-title"><div className="research-faq-heading"><h2 id="systematic_literature_review-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <LitReviewPackageSelector />
    </div>
  </main>;
}

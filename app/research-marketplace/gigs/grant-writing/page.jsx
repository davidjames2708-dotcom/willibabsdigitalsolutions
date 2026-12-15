import Link from "next/link";
import GrantPackageSelector from "./grant-package-selector";
import "../../research-marketplace.css";
import ShareButtons from "../../share-buttons";

export const metadata = {
  title: "Grant Writing, Grant Research & Application Support | Willibabs Digital Solutions",
  description: "Professional grant writing, grant proposal development, grant research, and application support.",
  openGraph: {
    title: "Grant Writing, Grant Research & Application Support | Willibabs Digital Solutions",
    description: "Professional grant writing, grant proposal development, grant research, and application support.",
    url: "https://willibabsdigitalsolutions.com/research-marketplace/gigs/grant-writing",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/research-gig-image-13.png", alt: "Grant Writing, Grant Research & Application Support | Willibabs Digital Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Grant Writing, Grant Research & Application Support | Willibabs Digital Solutions",
    description: "Professional grant writing, grant proposal development, grant research, and application support.",
    images: ["/research-gig-image-13.png"],
  },
};

const packages = [
  { name: "Basic", price: "$30", proposal: "Grant opportunity research", budget: "Not included", alignment: "Eligibility overview", review: "Summary feedback", submission: "No", strategy: "No", delivery: "1 day" },
  { name: "Standard", price: "$100", proposal: "Proposal writing and editing", budget: "Included", alignment: "Included", review: "Included", submission: "Included", strategy: "Included", delivery: "3 days" },
  { name: "Premium", price: "$180", proposal: "Detailed proposal and letter of intent", budget: "Included", alignment: "Included", review: "Included", submission: "Included", strategy: "Included", delivery: "30 days" },
];

const faqs = [
  ["What does your grant writing service include?", "Support may include grant research, opportunity shortlisting, proposal and narrative development, budget preparation, eligibility review, editing, and application-submission guidance, depending on the selected package."],
  ["Can you help me find suitable grant opportunities?", "Yes. We can research funding opportunities that fit your organisation, project, sector, location, and eligibility profile. You should independently confirm the current requirements with each funder."],
  ["What information do you need to get started?", "Please share your organisation or project details, funding goals, location, sector, budget information, target funders if known, supporting documents, and deadline."],
  ["Can you help with grant applications?", "Yes. We can help prepare application responses, project narratives, budgets, and supporting materials according to the funder's stated requirements."],
  ["Do you guarantee grant approval or funding?", "No. Funding decisions are made independently by grant-making organisations. We focus on preparing a well-researched, clearly presented application aligned with the published requirements."],
];

export default function GrantWritingGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/research-marketplace">Research Marketplace</Link><span>&#8250;</span><span>Grant Writing Support</span></nav>
    <div className="research-gig-detail-layout"><div className="research-gig-detail-main">
      <div className="research-gig-detail-cover"><img src="/research-gig-image-13.png" alt="Grant writing, grant research, and grant application service artwork" /></div>
      <div className="research-gig-detail-title"><h1>I will do grant writing, grant proposals, grant research, and grant application</h1></div>
        <ShareButtons />
      <section className="research-gig-content-section"><h2>About This Gig</h2><p><strong>Are you looking for funding opportunities or professional grant writing support?</strong></p><p>I provide grant writing, grant proposal development, grant research, and application assistance for businesses, startups, nonprofits, researchers, and individuals seeking funding.</p><p>Whether you need government grants, foundation funding, business grants, or academic research grants, I help prepare clear, persuasive, and well-structured applications tailored to funder requirements.</p><h3>MY SERVICES INCLUDE:</h3><ul className="research-gig-bullet-list"><li>Grant writing and proposal development</li><li>Grant research and funding opportunities</li><li>Government and nonprofit grant applications</li><li>Business and startup grant proposals</li><li>Academic and research grant applications</li><li>Grant narratives and project descriptions</li><li>Budget preparation and justification</li><li>Eligibility and funding requirement reviews</li><li>Grant editing, proofreading, and formatting</li><li>Application submission guidance</li></ul><h3>WHY CHOOSE WILLIBABS?</h3><p>I offer personalized support, thorough research, professional communication, confidentiality, and timely delivery. Every proposal is tailored to your project goals and funding requirements.</p><p><Link href="/contact?project=Grant%20writing%20and%20application%20support"><strong>Contact us before ordering</strong></Link> to discuss your project and funding needs.</p></section>
      <section className="research-gig-content-section"><h2>Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody><tr><th>Proposal writing and editing</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.proposal}</td>)}</tr><tr><th>Budget preparation</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.budget}</td>)}</tr><tr><th>Alignment with funding body requirements</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.alignment}</td>)}</tr><tr><th>Review and feedback</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.review}</td>)}</tr><tr><th>Submission support</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.submission}</td>)}</tr><tr><th>Success strategy and guidance</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.strategy}</td>)}</tr><tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
      <section className="research-gig-content-section research-faq" aria-labelledby="grant-faq-title"><div className="research-faq-heading"><h2 id="grant-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
    </div><GrantPackageSelector /></div>
  </main>;
}

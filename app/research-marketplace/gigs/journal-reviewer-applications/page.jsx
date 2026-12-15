import Link from "next/link";
import ReviewerPackageSelector from "./reviewer-package-selector";
import "../../research-marketplace.css";
import ShareButtons from "../../share-buttons";

export const metadata = {
  title: "Journal Reviewer Profile & Application Support | Willibabs Digital Solutions",
  description: "Professional academic reviewer profile optimisation, publisher-specific application support, and journal reviewer guidance.",
  openGraph: {
    title: "Journal Reviewer Profile & Application Support | Willibabs Digital Solutions",
    description: "Professional academic reviewer profile optimisation, publisher-specific application support, and journal reviewer guidance.",
    url: "https://willibabsdigitalsolutions.com/research-marketplace/gigs/journal-reviewer-applications",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/research-gig-image-15.png", alt: "Journal Reviewer Profile & Application Support | Willibabs Digital Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Journal Reviewer Profile & Application Support | Willibabs Digital Solutions",
    description: "Professional academic reviewer profile optimisation, publisher-specific application support, and journal reviewer guidance.",
    images: ["/research-gig-image-15.png"],
  },
};

const packages = [
  { name: "Basic", price: "$150", publisher: "Springer Nature", applications: "1", profile: "Reviewer profile review", documentation: "Application checklist", delivery: "5 days" },
  { name: "Standard", price: "$250", publisher: "Elsevier", applications: "1", profile: "Profile optimisation", documentation: "Application and CV guidance", delivery: "7 days" },
  { name: "Premium", price: "$400", publisher: "IEEE", applications: "1", profile: "Comprehensive profile preparation", documentation: "Application, CV, and research-interest guidance", delivery: "30 days" },
];

const faqs = [
  ["Are these legitimate journals and publishers?", "Yes. IEEE, Springer Nature, and Elsevier are established publishers. We only provide profile and application-preparation guidance. Reviewer selection, invitations, and certificates are issued independently by the relevant journal or publisher."],
  ["Can you guarantee a peer review invitation?", "No. Invitations and reviewer appointments are made solely by journals and editors based on their requirements and your qualifications. We help you present a clear, well-prepared application."],
  ["What do you need to prepare my reviewer application?", "Please share your CV, ORCID or research profile links, research areas, publication list, previous reviewing experience if any, and the publisher or journal you are interested in."],
  ["Can you help with IEEE, Springer Nature, and Elsevier applications?", "Yes. We can help prepare publisher-specific reviewer profiles and application materials, while you submit them through the official publisher or journal process."],
];

export default function JournalReviewerApplicationsGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/research-marketplace">Research Marketplace</Link><span>&#8250;</span><span>Journal Reviewer Applications</span></nav>
    <div className="research-gig-detail-layout"><div className="research-gig-detail-main">
      <div className="research-gig-detail-cover"><img src="/research-gig-image-15.png" alt="Journal reviewer profile and application support service artwork" /></div>
      <div className="research-gig-detail-title"><h1>I will prepare your academic reviewer profile and journal reviewer applications</h1></div>
        <ShareButtons />
      <section className="research-gig-content-section"><h2>About This Gig</h2><h3>IEEE, SPRINGER NATURE &amp; ELSEVIER REVIEWER APPLICATION SUPPORT</h3><p>Are you looking for support preparing journal reviewer applications with reputable academic publishers?</p><p>At <strong>Willibabs</strong>, we help qualified researchers and professionals prepare legitimate reviewer profiles and applications that match their expertise.</p><h3>OUR SERVICES INCLUDE:</h3><ul className="research-gig-bullet-list"><li>IEEE reviewer application guidance</li><li>Springer Nature reviewer application preparation</li><li>Elsevier reviewer application guidance</li><li>Journal reviewer registration support</li><li>Reviewer profile optimization</li><li>Editorial application support</li><li>Peer review certificate and onboarding guidance</li></ul><h3>WHY CHOOSE WILLIBABS?</h3><ul className="research-gig-bullet-list"><li>Professional support</li><li>Reputable journal targeting</li><li>Research-specific opportunities</li><li>Confidential and timely service</li></ul><p><strong>Get started today.</strong></p><p><Link href="/contact?project=Journal%20reviewer%20profile%20and%20application%20support"><strong>Send us your CV, research area, and preferred publisher.</strong></Link></p></section>
      <section className="research-gig-content-section"><h2>Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody><tr><th>Publisher focus</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.publisher}</td>)}</tr><tr><th>Reviewer applications prepared</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.applications}</td>)}</tr><tr><th>Reviewer profile support</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.profile}</td>)}</tr><tr><th>Supporting documentation</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.documentation}</td>)}</tr><tr><th>Official submission guidance</th>{packages.map((pkg) => <td key={pkg.name}>Included</td>)}</tr><tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
      <section className="research-gig-content-section research-faq" aria-labelledby="reviewer-faq-title"><div className="research-faq-heading"><h2 id="reviewer-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
    </div><ReviewerPackageSelector /></div>
  </main>;
}

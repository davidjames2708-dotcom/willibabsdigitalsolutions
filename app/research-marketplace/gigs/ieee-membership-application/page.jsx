import Link from "next/link";
import IeeeMembershipPackageSelector from "./ieee-membership-package-selector";
import "../../research-marketplace.css";
import ShareButtons from "../../share-buttons";

export const metadata = {
  title: "IEEE Membership & Senior Membership Application Support for EB1A and O1 | Willibabs Digital Solutions",
  description: "Professional IEEE membership application assistance, senior membership eligibility assessment, and documentation support for EB1A and O1 applications.",
  openGraph: {
    title: "IEEE Membership & Senior Membership Application Support for EB1A and O1 | Willibabs Digital Solutions",
    description: "Professional IEEE membership application assistance, senior membership eligibility assessment, and documentation support for EB1A and O1 applications.",
    url: "https://willibabsdigitalsolutions.com/research-marketplace/gigs/ieee-membership-application",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/research-gig-image-25.jpg", alt: "IEEE Membership & Senior Membership Application Support for EB1A and O1 | Willibabs Digital Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "IEEE Membership & Senior Membership Application Support for EB1A and O1 | Willibabs Digital Solutions",
    description: "Professional IEEE membership application assistance, senior membership eligibility assessment, and documentation support for EB1A and O1 applications.",
    images: ["/research-gig-image-25.jpg"],
  },
};

const packages = [
  { name: "Basic", price: "$50", registration: "check", eligibility: "—", documents: "—", application: "—", review: "check", delivery: "2 days" },
  { name: "Standard", price: "$120", registration: "check", eligibility: "check", documents: "check", application: "—", review: "check", delivery: "3 days" },
  { name: "Premium", price: "$400", registration: "check", eligibility: "check", documents: "check", application: "check", review: "check", delivery: "7 days" },
];

const faqs = [
  ["What information do you need to get started?", "Your current CV or career profile, your academic and professional qualifications, details of your technical experience and achievements, and whether you are targeting regular Membership or Senior Membership. If the application supports an EB1A or O1 case, tell us so the documentation can be organized with that evidence in mind."],
  ["Can you handle urgent orders?", "Yes. If you are working toward a deadline, contact us before ordering with your timeline and we will confirm what is realistically achievable before you commit."],
  ["Do you provide editable source files and revisions?", "Yes. You receive editable documents you can reuse and update, and revisions are included so the final application materials reflect your experience accurately."],
];

export default function IeeeMembershipApplicationGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/research-marketplace">Research Marketplace</Link><span>&#8250;</span><span>Research &amp; Academic Services</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/research-gig-image-25.jpg" alt="IEEE membership and senior membership application support for EB1A and O1 service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will help you apply for IEEE senior membership for EB1A and O1</h1><ShareButtons /></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p><strong>IEEE Membership &amp; Senior Membership Application Support for EB1A and O1!</strong></p>
          <p>Are you an engineer, researcher, scientist, or technology professional looking to apply for <strong>IEEE Membership or IEEE Senior Membership</strong> to strengthen your professional credentials for an EB1A or O1 application?</p>
          <p>I provide professional IEEE membership application assistance, eligibility assessment, and documentation support to help qualified professionals present their technical experience, leadership, and achievements effectively.</p>
          <h3>MY SERVICES INCLUDE:</h3>
          <ul className="research-gig-bullet-list"><li>IEEE Membership application guidance.</li><li>IEEE Senior Membership eligibility assessment.</li><li>Senior Member application preparation.</li><li>Professional experience and achievement documentation.</li><li>IEEE reference and endorsement guidance.</li><li>Technical CV and career profile optimization.</li><li>EB1A and O1 evidence organization.</li><li>Application review and submission support.</li></ul>
          <h3>WHY CHOOSE MY SERVICE?</h3>
          <ul className="research-gig-bullet-list"><li>Personalized application assistance.</li><li>Professional and accurate documentation.</li><li>Clear communication and timely delivery.</li><li>Confidential and reliable support.</li></ul>
          <p><strong>Ready to advance your professional recognition?</strong></p>
          <p><Link href="/contact?project=IEEE%20membership%20application%20support"><strong>CONTACT ME NOW</strong></Link> to discuss your IEEE membership eligibility and application requirements!</p>
        </section>
        <section className="research-gig-content-section" aria-labelledby="ieee-membership-packages-title"><h2 id="ieee-membership-packages-title">Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody><tr><th>Membership registration &amp; profile setup</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.registration === "check" ? <strong>&#10003;</strong> : "—"}</td>)}</tr><tr><th>Eligibility review &amp; CV assessment</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.eligibility === "check" ? <strong>&#10003;</strong> : "—"}</td>)}</tr><tr><th>Documentation checklist</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.documents === "check" ? <strong>&#10003;</strong> : "—"}</td>)}</tr><tr><th>Full application preparation</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.application === "check" ? <strong>&#10003;</strong> : "—"}</td>)}</tr><tr><th>Application review &amp; submission support</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.review === "check" ? <strong>&#10003;</strong> : "—"}</td>)}</tr><tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
        <section className="research-gig-content-section research-faq" aria-labelledby="ieee-membership-faq-title"><div className="research-faq-heading"><h2 id="ieee-membership-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <IeeeMembershipPackageSelector />
    </div>
  </main>;
}

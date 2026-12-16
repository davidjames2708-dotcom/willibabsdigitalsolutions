import Link from "next/link";
import LmsPackageSelector from "./lms-package-selector";
import "../../../research-marketplace/research-marketplace.css";
import ShareButtons from "../../../research-marketplace/share-buttons";

export const metadata = {
  title: "Online Learning and LMS Website Development | Willibabs Digital Solutions",
  description: "Professional online learning and LMS website development — course platforms, student management, progress tracking, and certification features built to a clear, agreed scope.",
  openGraph: {
    title: "Online Learning and LMS Website Development | Willibabs Digital Solutions",
    description: "Professional online learning and LMS website development — course platforms, student management, progress tracking, and certification features built to a clear, agreed scope.",
    url: "https://willibabsdigitalsolutions.com/tech-marketplace/gigs/online-learning-lms-website",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/tech-gig-image-5.png", alt: "Online learning and LMS website development service artwork" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Learning and LMS Website Development | Willibabs Digital Solutions",
    description: "Professional online learning and LMS website development — course platforms, student management, progress tracking, and certification features built to a clear, agreed scope.",
    images: ["/tech-gig-image-5.png"],
  },
};

const packages = [
  { name: "Basic", price: "$3,000", delivery: "10 days" },
  { name: "Standard", price: "$7,500", delivery: "28 days" },
  { name: "Premium", price: "$15,000", delivery: "43 days" },
];

const tableRows = [
  ["Scoped pages or modules", true, true, true],
  ["User roles, workflows and acceptance criteria", true, true, true],
  ["Responsive pages, source files and launch checklist", true, true, true],
  ["Core features and admin controls", false, true, true],
  ["Payment/booking testing in staging environment", false, false, true],
];

const faqs = [
  ["What is included in online learning and LMS website development?", "Every package is scoped work with clear deliverables: we define user roles, workflows and acceptance criteria together, develop the agreed pages, features and admin controls, and deliver responsive site pages, source files, and a launch checklist. Larger packages add payment or booking testing in a controlled staging environment before launch."],
  ["What do you need from me before you start?", "Your materials and desired scope — the courses or content you plan to offer, how many user roles you need (students, instructors, admins), any examples of learning platforms you like, and your branding assets if you have them. Message us before ordering and we will confirm exactly what your project requires."],
  ["Will my site work on mobile devices?", "Yes. Responsive pages are part of every package — your students can learn anytime, anywhere, from phones, tablets, and desktop computers, exactly as a modern learning platform should."],
  ["Can you adjust the package for a larger or more complex project?", "Yes. The packages are starting points, not cages. If your platform needs more than ten pages, custom integrations, or advanced modules beyond the Premium scope, message us first — we will shape a custom scope, timeline, and quote around your exact requirements."],
  ["Are hosting, domains, and subscriptions included?", "Not unless agreed. Hosting, domains, paid themes, and external subscriptions are separate — as are any third-party fees, licensing costs, or advertising budgets. We will always tell you upfront which of these your project needs so there are no surprises."],
];

export default function OnlineLearningLmsWebsiteGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/tech-marketplace">Tech Marketplace</Link><span>&#8250;</span><span>Website Development</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/tech-gig-image-5.png" alt="Online learning and LMS website development service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will develop an online learning and LMS website</h1><ShareButtons /></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p><strong>Your business deserves a fast, accessible site that serves real visitors.</strong> I offer scoped work on online learning and LMS website development.</p>
          <h3>WHAT THIS SERVICE INCLUDES:</h3>
          <ul className="research-gig-bullet-list">
            <li>Define user roles, workflows and acceptance criteria.</li>
            <li>Develop the agreed core features and admin controls.</li>
            <li>Test payments or bookings in a controlled staging environment.</li>
            <li>Deliver the agreed files with a clear scope and completion checklist.</li>
          </ul>
          <p><strong>Deliverables:</strong> Responsive site pages, source/theme files and a launch checklist.</p>
          <p>Hosting, domains, paid themes and external subscriptions are not included unless agreed. Any third-party fees, official charges, advertising budgets, subscriptions or licensing costs must be agreed separately.</p>
          <p><Link href="/contact?project=Online%20learning%20and%20LMS%20website"><strong>Please message me</strong></Link> with your materials and desired scope before placing an order.</p>
        </section>
        <section className="research-gig-content-section" aria-labelledby="lms-packages-title"><h2 id="lms-packages-title">Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody>{tableRows.map(([feature, basic, standard, premium]) => <tr key={feature}><th>{feature}</th>{[basic, standard, premium].map((included, index) => <td key={index}>{included ? <strong>&#10003;</strong> : "—"}</td>)}</tr>)}<tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
        <section className="research-gig-content-section research-faq" aria-labelledby="lms-faq-title"><div className="research-faq-heading"><h2 id="lms-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <LmsPackageSelector />
    </div>
  </main>;
}

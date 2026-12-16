import Link from "next/link";
import ConstructionPackageSelector from "./construction-package-selector";
import "../../../research-marketplace/research-marketplace.css";
import ShareButtons from "../../../research-marketplace/share-buttons";

export const metadata = {
  title: "Custom Construction and Engineering Management App Development | Willibabs Digital Solutions",
  description: "Custom construction and engineering management applications — project tracking, site management dashboards, workforce and material tracking, budget monitoring, and reports from the Willibabs development team.",
  openGraph: {
    title: "Custom Construction and Engineering Management App Development | Willibabs Digital Solutions",
    description: "Custom construction and engineering management applications — project tracking, site management dashboards, workforce and material tracking, budget monitoring, and reports from the Willibabs development team.",
    url: "https://willibabsdigitalsolutions.com/tech-marketplace/gigs/construction-management-app",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/tech-gig-image-3.png", alt: "Custom construction and engineering management app development service artwork" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom Construction and Engineering Management App Development | Willibabs Digital Solutions",
    description: "Custom construction and engineering management applications — project tracking, site management dashboards, workforce and material tracking, budget monitoring, and reports from the Willibabs development team.",
    images: ["/tech-gig-image-3.png"],
  },
};

const packages = [
  { name: "Basic", price: "$300", delivery: "20 days" },
  { name: "Standard", price: "$500", delivery: "20 days" },
  { name: "Premium", price: "$700", delivery: "30 days" },
];

const tableRows = [
  ["Project dashboard", true, true, true],
  ["Project progress tracking", true, true, true],
  ["Admin dashboard", true, true, true],
  ["Reports and documentation", false, true, true],
  ["Material and inventory tracking", false, true, true],
  ["Task and workforce management", false, true, true],
];

const faqs = [
  ["Can you build a custom construction management app?", "Yes. Every application is scoped around your requirements — your projects, your workflow, your team structure. Contact us before ordering with your idea and the features you need, and we will shape the scope together."],
  ["Can you include project progress tracking?", "Yes. Project progress tracking is a core part of every package — milestones, completion percentages, site status, and visual dashboards that show how each project is moving at a glance."],
  ["Can you build a material management system?", "Yes. Material and inventory tracking is included from the Standard package upward — stock levels, material usage per project, deliveries, and inventory reporting tailored to how your sites operate."],
  ["Can multiple employees use the application?", "Yes. The application supports multiple users with role-based access — administrators, project managers, engineers, and site workers each see the tools and information relevant to their role."],
  ["Can you include project cost tracking?", "Yes. Budget and cost tracking can be built into your application — project budgets, expenses, material costs, and clear reporting so you always know where money is going on each project."],
  ["Will the application work on mobile phones?", "Yes. The application is built mobile-responsive, so your team can update progress, check dashboards, and log site activity from phones and tablets on site as well as from desktop computers in the office."],
  ["Can you add features to my existing construction application?", "Yes. If you already have an application that needs new features, improvements, or fixes, share the details of what exists and what you need added — we will assess it and confirm a scope before work begins."],
];

export default function ConstructionManagementAppGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/tech-marketplace">Tech Marketplace</Link><span>&#8250;</span><span>Construction Software</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/tech-gig-image-3.png" alt="Custom construction and engineering management app development service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will develop a custom construction and engineering management app</h1><ShareButtons /></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p><strong>Do you need a custom application to manage your construction or engineering projects?</strong></p>
          <p><strong>I will develop a professional, user-friendly construction and engineering management application designed around your business needs.</strong></p>
          <h3>MY SERVICES INCLUDE:</h3>
          <ul className="research-gig-bullet-list">
            <li>Construction project management apps.</li>
            <li>Project progress tracking.</li>
            <li>Building and site management dashboards.</li>
            <li>Task and workforce management.</li>
            <li>Material and inventory tracking.</li>
            <li>Project cost and budget tracking.</li>
            <li>Construction reports and documentation.</li>
            <li>Engineer and contractor dashboards.</li>
            <li>Site activity monitoring.</li>
            <li>Custom business workflows.</li>
          </ul>
          <h3>WHY CHOOSE THIS SERVICE?</h3>
          <p>I focus on developing practical applications that help construction businesses organize projects, monitor progress, manage information and improve their daily operations.</p>
          <p>Every project is scoped around your requirements.</p>
          <p><Link href="/contact?project=Construction%20management%20app"><strong>CONTACT ME NOW</strong></Link> before ordering so we can discuss your application idea and the features you need. Let&apos;s turn your construction management idea into a working application!</p>
        </section>
        <section className="research-gig-content-section" aria-labelledby="construction-packages-title"><h2 id="construction-packages-title">Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody>{tableRows.map(([feature, basic, standard, premium]) => <tr key={feature}><th>{feature}</th>{[basic, standard, premium].map((included, index) => <td key={index}>{included ? <strong>&#10003;</strong> : "—"}</td>)}</tr>)}<tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
        <section className="research-gig-content-section research-faq" aria-labelledby="construction-faq-title"><div className="research-faq-heading"><h2 id="construction-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <ConstructionPackageSelector />
    </div>
  </main>;
}

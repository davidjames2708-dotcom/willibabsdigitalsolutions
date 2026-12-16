import Link from "next/link";
import BugsPackageSelector from "./bugs-package-selector";
import "../../../research-marketplace/research-marketplace.css";
import ShareButtons from "../../../research-marketplace/share-buttons";

export const metadata = {
  title: "Website Bugs and Performance Issues Repair | Willibabs Digital Solutions",
  description: "Website bugs and performance issues repair — audit of bottlenecks, scoped fixes with before/after notes, verified responsiveness and documented results.",
  openGraph: {
    title: "Website Bugs and Performance Issues Repair | Willibabs Digital Solutions",
    description: "Website bugs and performance issues repair — audit of bottlenecks, scoped fixes with before/after notes, verified responsiveness and documented results.",
    url: "https://willibabsdigitalsolutions.com/tech-marketplace/gigs/website-bugs-performance-repair",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/tech-gig-image-14.png", alt: "Website bugs and performance issues repair service artwork" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Bugs and Performance Issues Repair | Willibabs Digital Solutions",
    description: "Website bugs and performance issues repair — audit of bottlenecks, scoped fixes with before/after notes, verified responsiveness and documented results.",
    images: ["/tech-gig-image-14.png"],
  },
};

const faqs = [
  ["What is included in website bugs and performance issues repair?", "Every package starts with an audit of your site's measurable problems and bottlenecks — broken layouts, errors, slow pages — and ends with delivery of the agreed files plus a completion checklist and launch checklist. Standard adds the actual scoped fixes, documented with before/after notes so you can see exactly what changed, and Premium adds full responsiveness verification with any remaining limitations documented honestly."],
  ["What do you need from me before you start?", "Your website address, access details where needed (hosting, admin, or the relevant files), and a description of what is going wrong — error messages, broken pages, slow loading, things that used to work but stopped. Screenshots help enormously. Message us before ordering and we will confirm exactly what your repair requires."],
  ["Will my site work on mobile devices?", "Yes. Responsiveness checks are part of the service — many bugs only appear on phones and tablets, so we verify how your pages behave across devices. The Advanced package formally verifies responsiveness with remaining limitations documented in writing."],
  ["Can you adjust the package for a larger or more complex project?", "Yes. The packages are starting points, not cages. If your site has more than ten pages, deep technical problems, or issues beyond the Premium scope, message us first — we will shape a custom scope, timeline, and quote around your exact requirements."],
  ["Are hosting, domains, and subscriptions included?", "Not unless agreed. Hosting, domains, paid themes, premium plugins, and external subscriptions are separate — as are any third-party fees, licensing costs, or advertising budgets. If a fix requires a paid tool or license, we will always tell you upfront so there are no surprises."],
];

export default function WebsiteBugsPerformanceRepairGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/tech-marketplace">Tech Marketplace</Link><span>&#8250;</span><span>Website Development</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/tech-gig-image-14.png" alt="Website bugs and performance issues repair service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will fix website bugs and performance issues</h1><ShareButtons /></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p><strong>Your business deserves a fast, accessible site that serves real visitors.</strong> I offer scoped work on website bugs and performance issues repair.</p>
          <h3>WHAT THIS SERVICE INCLUDES:</h3>
          <ul className="research-gig-bullet-list">
            <li>Audit measurable site problems and bottlenecks.</li>
            <li>Apply scoped fixes with before/after notes.</li>
            <li>Verify responsiveness and document remaining limitations.</li>
            <li>Deliver the agreed files with a clear scope and completion checklist.</li>
          </ul>
          <p><strong>Deliverables:</strong> Responsive site pages, source/theme files and a launch checklist.</p>
          <p>Hosting, domains, paid themes and external subscriptions are not included unless agreed. Any third-party fees, official charges, advertising budgets, subscriptions or licensing costs must be agreed separately.</p>
          <p><Link href="/contact?project=Website%20bugs%20and%20performance%20issues%20repair"><strong>Please message me</strong></Link> with your materials and desired scope before placing an order.</p>
        </section>
        <section className="research-gig-content-section research-faq" aria-labelledby="bugs-faq-title"><div className="research-faq-heading"><h2 id="bugs-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <BugsPackageSelector />
    </div>
  </main>;
}

import Link from "next/link";
import BusinessWebsitePackageSelector from "./business-website-package-selector";
import "../../../research-marketplace/research-marketplace.css";
import ShareButtons from "../../../research-marketplace/share-buttons";

export const metadata = {
  title: "Professional Business Website Design | Willibabs Digital Solutions",
  description: "Professional business website design — accessible responsive screens, agreed functionality, user journey testing, delivered with a clear scope and launch checklist.",
  openGraph: {
    title: "Professional Business Website Design | Willibabs Digital Solutions",
    description: "Professional business website design — accessible responsive screens, agreed functionality, user journey testing, delivered with a clear scope and launch checklist.",
    url: "https://willibabsdigitalsolutions.com/tech-marketplace/gigs/professional-business-website",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/tech-gig-image-8.png", alt: "Professional business website design service artwork" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Professional Business Website Design | Willibabs Digital Solutions",
    description: "Professional business website design — accessible responsive screens, agreed functionality, user journey testing, delivered with a clear scope and launch checklist.",
    images: ["/tech-gig-image-8.png"],
  },
};

const faqs = [
  ["What is included in developing a professional business website design?", "Every package is scoped work with clear deliverables: we plan the agreed site pages and required functionality together, build accessible responsive screens and navigation, and deliver the agreed files with a clear scope, completion checklist, and launch checklist. Larger packages add testing of common user journeys and complete handover files."],
  ["What do you need from me before you start?", "Your materials — logo, brand colors, images, and text — plus examples of websites you like and the scope you want built. Message us before ordering and we will confirm exactly what your project requires."],
  ["Will my site work on mobile devices?", "Yes. Responsive, accessible screens are part of every package — your visitors get a site that looks and works properly on phones, tablets, and desktop computers."],
  ["Can you adjust the package for a larger or more complex project?", "Yes. The packages are starting points, not cages. If your website needs more than ten pages, custom functionality, or advanced modules beyond the Premium scope, message us first — we will shape a custom scope, timeline, and quote around your exact requirements."],
  ["Are hosting, domains, and subscriptions included?", "Not unless agreed. Hosting, domains, paid themes, and external subscriptions are separate — as are any third-party fees, licensing costs, or advertising budgets. We will always tell you upfront which of these your project needs so there are no surprises."],
];

export default function ProfessionalBusinessWebsiteGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/tech-marketplace">Tech Marketplace</Link><span>&#8250;</span><span>Website Development</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/tech-gig-image-8.png" alt="Professional business website design service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will develop a professional business website design</h1><ShareButtons /></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p><strong>Your business deserves a fast, accessible site that serves real visitors.</strong> I offer scoped work on developing a professional business website design.</p>
          <h3>WHAT THIS SERVICE INCLUDES:</h3>
          <ul className="research-gig-bullet-list">
            <li>Plan the agreed site pages and required functionality.</li>
            <li>Build accessible responsive screens and navigation.</li>
            <li>Test common user journeys and provide handover files.</li>
            <li>Deliver the agreed files with a clear scope and completion checklist.</li>
          </ul>
          <p><strong>Deliverables:</strong> Responsive site pages, source/theme files and a launch checklist.</p>
          <p>Hosting, domains, paid themes and external subscriptions are not included unless agreed. Any third-party fees, official charges, advertising budgets, subscriptions or licensing costs must be agreed separately.</p>
          <p><Link href="/contact?project=Professional%20business%20website"><strong>Please message me</strong></Link> with your materials and desired scope before placing an order.</p>
        </section>
        <section className="research-gig-content-section research-faq" aria-labelledby="bizsite-faq-title"><div className="research-faq-heading"><h2 id="bizsite-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <BusinessWebsitePackageSelector />
    </div>
  </main>;
}

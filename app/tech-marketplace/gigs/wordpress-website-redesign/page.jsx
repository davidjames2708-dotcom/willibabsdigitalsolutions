import Link from "next/link";
import WordpressRedesignPackageSelector from "./wordpress-redesign-package-selector";
import "../../../research-marketplace/research-marketplace.css";
import ShareButtons from "../../../research-marketplace/share-buttons";

export const metadata = {
  title: "WordPress Website Redesign | Willibabs Digital Solutions",
  description: "Redesign your existing WordPress website — modern responsive layouts, improved performance, SEO-friendly structure and a user-friendly experience, delivered with a clear scope and launch checklist.",
  openGraph: {
    title: "WordPress Website Redesign | Willibabs Digital Solutions",
    description: "Redesign your existing WordPress website — modern responsive layouts, improved performance, SEO-friendly structure and a user-friendly experience, delivered with a clear scope and launch checklist.",
    url: "https://willibabsdigitalsolutions.com/tech-marketplace/gigs/wordpress-website-redesign",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/tech-gig-image-10.png", alt: "WordPress website redesign service artwork" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "WordPress Website Redesign | Willibabs Digital Solutions",
    description: "Redesign your existing WordPress website — modern responsive layouts, improved performance, SEO-friendly structure and a user-friendly experience, delivered with a clear scope and launch checklist.",
    images: ["/tech-gig-image-10.png"],
  },
};

const faqs = [
  ["What is included in redesigning your existing WordPress website?", "Every package is scoped work with clear deliverables: we agree the pages or modules to be redesigned, build responsive layouts on the WordPress platform, set up the agreed navigation and reusable components, and deliver the files with a completion checklist and launch checklist. The Advanced package adds full testing of forms, mobile display, and launch readiness."],
  ["What do you need from me before you start?", "Access to your existing WordPress website (admin login or a staging copy), your brand materials — logo, colors, images, and text — plus examples of designs you like and the scope you want redesigned. Message us before ordering and we will confirm exactly what your project requires."],
  ["Will my site work on mobile devices?", "Yes. Responsive, mobile-friendly layouts are at the heart of the redesign — your visitors get a site that looks and works properly on phones, tablets, and desktop computers, and the Advanced package includes dedicated mobile-display testing."],
  ["Can you adjust the package for a larger or more complex project?", "Yes. The packages are starting points, not cages. If your redesign needs more than ten pages, custom functionality, or advanced modules beyond the Premium scope, message us first — we will shape a custom scope, timeline, and quote around your exact requirements."],
  ["Are hosting, domains, and subscriptions included?", "Not unless agreed. Hosting, domains, paid themes, premium plugins, and external subscriptions are separate — as are any third-party fees, licensing costs, or advertising budgets. We will always tell you upfront which of these your project needs so there are no surprises."],
];

export default function WordpressWebsiteRedesignGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/tech-marketplace">Tech Marketplace</Link><span>&#8250;</span><span>Website Development</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/tech-gig-image-10.png" alt="WordPress website redesign service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will redesign your existing WordPress website</h1><ShareButtons /></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p><strong>Your business deserves a fast, accessible site that serves real visitors.</strong> I offer scoped work on redesigning your existing WordPress website.</p>
          <h3>WHAT THIS SERVICE INCLUDES:</h3>
          <ul className="research-gig-bullet-list">
            <li>Build responsive layouts on the named website platform.</li>
            <li>Set up agreed pages, navigation and reusable components.</li>
            <li>Test forms, mobile display and launch readiness.</li>
            <li>Deliver the agreed files with a clear scope and completion checklist.</li>
          </ul>
          <p><strong>Deliverables:</strong> Responsive site pages, source/theme files and a launch checklist.</p>
          <p>Hosting, domains, paid themes and external subscriptions are not included unless agreed. Any third-party fees, official charges, advertising budgets, subscriptions or licensing costs must be agreed separately.</p>
          <p><Link href="/contact?project=WordPress%20website%20redesign"><strong>Please message me</strong></Link> with your materials and desired scope before placing an order.</p>
        </section>
        <section className="research-gig-content-section research-faq" aria-labelledby="wpr-faq-title"><div className="research-faq-heading"><h2 id="wpr-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <WordpressRedesignPackageSelector />
    </div>
  </main>;
}

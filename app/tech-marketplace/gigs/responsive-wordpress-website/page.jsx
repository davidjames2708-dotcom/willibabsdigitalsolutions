import Link from "next/link";
import WordpressPackageSelector from "./wordpress-package-selector";
import "../../../research-marketplace/research-marketplace.css";
import ShareButtons from "../../../research-marketplace/share-buttons";

export const metadata = {
  title: "Responsive WordPress Website Design | Willibabs Digital Solutions",
  description: "Responsive WordPress website design — mobile-friendly, fast loading, secure and easy to manage, delivered with a clear scope and launch checklist.",
  openGraph: {
    title: "Responsive WordPress Website Design | Willibabs Digital Solutions",
    description: "Responsive WordPress website design — mobile-friendly, fast loading, secure and easy to manage, delivered with a clear scope and launch checklist.",
    url: "https://willibabsdigitalsolutions.com/tech-marketplace/gigs/responsive-wordpress-website",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/tech-gig-image-9.png", alt: "Responsive WordPress website design service artwork" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Responsive WordPress Website Design | Willibabs Digital Solutions",
    description: "Responsive WordPress website design — mobile-friendly, fast loading, secure and easy to manage, delivered with a clear scope and launch checklist.",
    images: ["/tech-gig-image-9.png"],
  },
};

const faqs = [
  ["What is included in responsive WordPress website design?", "Every package is scoped work with clear deliverables: we agree the pages or modules to be designed, build responsive layouts on the WordPress platform, set up the agreed navigation and reusable components, and deliver the files with a completion checklist and launch checklist. Larger packages add full testing of forms, mobile display, and launch readiness."],
  ["What do you need from me before you start?", "Your materials — logo, brand colors, images, and text — plus examples of websites you like and the scope you want built. If you already have WordPress hosting, access details help us start faster; if not, we will advise you on what to set up. Message us before ordering and we will confirm exactly what your project requires."],
  ["Will my site work on mobile devices?", "Yes. Responsive, mobile-friendly layouts are the heart of this service — your visitors get a site that looks and works properly on phones, tablets, and desktop computers, and the Advanced package includes dedicated mobile-display testing."],
  ["Can you adjust the package for a larger or more complex project?", "Yes. The packages are starting points, not cages. If your website needs more than ten pages, custom functionality, or advanced modules beyond the Premium scope, message us first — we will shape a custom scope, timeline, and quote around your exact requirements."],
  ["Are hosting, domains, and subscriptions included?", "Not unless agreed. Hosting, domains, paid themes, premium plugins, and external subscriptions are separate — as are any third-party fees, licensing costs, or advertising budgets. We will always tell you upfront which of these your project needs so there are no surprises."],
];

export default function ResponsiveWordpressWebsiteGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/tech-marketplace">Tech Marketplace</Link><span>&#8250;</span><span>Website Development</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/tech-gig-image-9.png" alt="Responsive WordPress website design service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will design a responsive WordPress website</h1><ShareButtons /></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p><strong>Your business deserves a fast, accessible site that serves real visitors.</strong> I offer scoped work on responsive WordPress website design.</p>
          <h3>WHAT THIS SERVICE INCLUDES:</h3>
          <ul className="research-gig-bullet-list">
            <li>Build responsive layouts on the named website platform.</li>
            <li>Set up agreed pages, navigation and reusable components.</li>
            <li>Test forms, mobile display and launch readiness.</li>
            <li>Deliver the agreed files with a clear scope and completion checklist.</li>
          </ul>
          <p><strong>Deliverables:</strong> Responsive site pages, source/theme files and a launch checklist.</p>
          <p>Hosting, domains, paid themes and external subscriptions are not included unless agreed. Any third-party fees, official charges, advertising budgets, subscriptions or licensing costs must be agreed separately.</p>
          <p><Link href="/contact?project=Responsive%20WordPress%20website"><strong>Please message me</strong></Link> with your materials and desired scope before placing an order.</p>
        </section>
        <section className="research-gig-content-section research-faq" aria-labelledby="wp-faq-title"><div className="research-faq-heading"><h2 id="wp-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <WordpressPackageSelector />
    </div>
  </main>;
}

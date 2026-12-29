import Link from "next/link";
import LandingPagePackageSelector from "./landing-page-package-selector";
import "../../../research-marketplace/research-marketplace.css";
import ShareButtons from "../../../research-marketplace/share-buttons";

export const metadata = {
  title: "I will design a highconverting landing page | Willibabs Digital Solutions",
  description: "High-converting landing page design — focused campaign landing pages, CTA flow, mobile accessibility, agreed forms, event tracking and responsive delivery.",
  openGraph: {
    title: "I will design a highconverting landing page | Willibabs Digital Solutions",
    description: "High-converting landing page design — focused campaign landing pages, CTA flow, mobile accessibility, agreed forms, event tracking and responsive delivery.",
    url: "https://willibabsdigitalsolutions.com/tech-marketplace/gigs/highconverting-landing-page",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/tech-gig-image-18.jpg", alt: "High-converting landing page design service artwork" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "I will design a highconverting landing page | Willibabs Digital Solutions",
    description: "High-converting landing page design — focused campaign landing pages, CTA flow, mobile accessibility, agreed forms, event tracking and responsive delivery.",
    images: ["/tech-gig-image-18.jpg"],
  },
};

const faqs = [
  ["What is included in high-converting landing page design?", "Every package includes designing a focused campaign landing page and CTA flow, delivering the agreed files with a clear scope and completion checklist, and providing responsive site pages, source/theme files and a launch checklist. Standard and Premium also include optimizing structure for mobile and accessibility, while Premium includes setting up agreed forms and basic event tracking."],
  ["What do you need from me before you start?", "Your materials and desired scope. Please message me before placing an order so the work can be scoped clearly."],
  ["Will my site work on mobile devices?", "Yes. Responsive layouts and responsive site pages are part of the service."],
  ["Can you adjust the package for a larger or more complex project?", "Yes. Please message me with your materials and desired scope before placing an order."],
];

export default function HighconvertingLandingPageGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/tech-marketplace">Tech Marketplace</Link><span>&#8250;</span><span>Website Development</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/tech-gig-image-18.jpg" alt="High-converting landing page design service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will design a highconverting landing page</h1><ShareButtons /></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p><strong>Your business deserves a fast, accessible site that serves real visitors.</strong> I offer scoped work on high-converting landing page design.</p>
          <h3>WHAT THIS SERVICE INCLUDES:</h3>
          <ul className="research-gig-bullet-list">
            <li>Design a focused campaign landing page and CTA flow.</li>
            <li>Optimize structure for mobile and accessibility.</li>
            <li>Set up agreed forms and basic event tracking.</li>
            <li>Deliver the agreed files with a clear scope and completion checklist.</li>
          </ul>
          <p><strong>Deliverables:</strong> Responsive site pages, source/theme files and a launch checklist.</p>
          <p>Hosting, domains, paid themes and external subscriptions are not included unless agreed. Any third-party fees, official charges, advertising budgets, subscriptions or licensing costs must be agreed separately.</p>
          <p><Link href="/contact?project=High-converting%20landing%20page%20design"><strong>Please message me</strong></Link> with your materials and desired scope before placing an order.</p>
        </section>
        <section className="research-gig-content-section research-faq" aria-labelledby="landing-page-faq-title"><div className="research-faq-heading"><h2 id="landing-page-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <LandingPagePackageSelector />
    </div>
  </main>;
}

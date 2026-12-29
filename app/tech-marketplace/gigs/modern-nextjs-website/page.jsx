import Link from "next/link";
import NextjsPackageSelector from "./nextjs-package-selector";
import "../../../research-marketplace/research-marketplace.css";
import ShareButtons from "../../../research-marketplace/share-buttons";

export const metadata = {
  title: "Modern Next.js Website Development | Willibabs Digital Solutions",
  description: "Modern Next.js website development — maintainable React components, responsive layouts, agreed forms, pages and APIs, tested functionality and documented source code.",
  openGraph: {
    title: "Modern Next.js Website Development | Willibabs Digital Solutions",
    description: "Modern Next.js website development — maintainable React components, responsive layouts, agreed forms, pages and APIs, tested functionality and documented source code.",
    url: "https://willibabsdigitalsolutions.com/tech-marketplace/gigs/modern-nextjs-website",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/tech-gig-image-16.png", alt: "Modern Next.js website development service artwork" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Modern Next.js Website Development | Willibabs Digital Solutions",
    description: "Modern Next.js website development — maintainable React components, responsive layouts, agreed forms, pages and APIs, tested functionality and documented source code.",
    images: ["/tech-gig-image-16.png"],
  },
};

const faqs = [
  ["What is included in modern next.js website development?", "Every package includes creating maintainable React components and responsive layouts, testing functionality and delivering documented source code, delivering the agreed files with a clear scope and completion checklist, and providing responsive site pages, source/theme files and a launch checklist. Standard and Premium also include connecting the agreed forms, pages and APIs."],
  ["What do you need from me before you start?", "Your materials and desired scope. Please message me before placing an order so the work can be scoped clearly."],
  ["Will my site work on mobile devices?", "Yes. Responsive layouts and responsive site pages are part of the service."],
  ["Can you adjust the package for a larger or more complex project?", "Yes. Please message me with your materials and desired scope before placing an order."],
];

export default function ModernNextjsWebsiteGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/tech-marketplace">Tech Marketplace</Link><span>&#8250;</span><span>Website Development</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/tech-gig-image-16.png" alt="Modern Next.js website development service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will develop a modern Nextjs website</h1><ShareButtons /></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p><strong>Your business deserves a fast, accessible site that serves real visitors.</strong> I offer scoped work on modern next.js website development.</p>
          <h3>WHAT THIS SERVICE INCLUDES:</h3>
          <ul className="research-gig-bullet-list">
            <li>Create maintainable React components and responsive layouts.</li>
            <li>Connect the agreed forms, pages and APIs.</li>
            <li>Test functionality and deliver documented source code.</li>
            <li>Deliver the agreed files with a clear scope and completion checklist.</li>
          </ul>
          <p><strong>Deliverables:</strong> Responsive site pages, source/theme files and a launch checklist.</p>
          <p>Hosting, domains, paid themes and external subscriptions are not included unless agreed. Any third-party fees, official charges, advertising budgets, subscriptions or licensing costs must be agreed separately.</p>
          <p><Link href="/contact?project=Modern%20Next.js%20website%20development"><strong>Please message me</strong></Link> with your materials and desired scope before placing an order.</p>
        </section>
        <section className="research-gig-content-section research-faq" aria-labelledby="nextjs-faq-title"><div className="research-faq-heading"><h2 id="nextjs-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <NextjsPackageSelector />
    </div>
  </main>;
}

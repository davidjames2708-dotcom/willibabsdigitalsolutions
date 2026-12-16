import Link from "next/link";
import MarketplacePackageSelector from "./marketplace-package-selector";
import "../../../research-marketplace/research-marketplace.css";
import ShareButtons from "../../../research-marketplace/share-buttons";

export const metadata = {
  title: "Freelance Marketplace Website Development | Willibabs Digital Solutions",
  description: "Freelance marketplace website development — user roles, workflows, core features, admin controls and payment testing, delivered with a clear scope and launch checklist.",
  openGraph: {
    title: "Freelance Marketplace Website Development | Willibabs Digital Solutions",
    description: "Freelance marketplace website development — user roles, workflows, core features, admin controls and payment testing, delivered with a clear scope and launch checklist.",
    url: "https://willibabsdigitalsolutions.com/tech-marketplace/gigs/freelance-marketplace-website",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/tech-gig-image-13.png", alt: "Freelance marketplace website development service artwork" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Freelance Marketplace Website Development | Willibabs Digital Solutions",
    description: "Freelance marketplace website development — user roles, workflows, core features, admin controls and payment testing, delivered with a clear scope and launch checklist.",
    images: ["/tech-gig-image-13.png"],
  },
};

const faqs = [
  ["What is included in freelance marketplace website development?", "Every package starts with defining user roles, workflows and acceptance criteria — the blueprint of how clients, freelancers and administrators will use your platform. Standard adds development of the agreed core features and admin controls, and Premium adds testing of payments or bookings in a controlled staging environment before launch."],
  ["What do you need from me before you start?", "A clear picture of how your marketplace should work — who the users are, what they should be able to do, examples of platforms you admire, and any branding materials you have. Message us before ordering and we will shape the exact scope together; marketplace projects succeed or fail on the clarity of this conversation."],
  ["Will my site work on mobile devices?", "Yes. Responsive layouts are part of every package — your marketplace will work properly on phones, tablets, and desktop computers, which matters enormously since many freelancers and clients will use it on the go."],
  ["Can you adjust the package for a larger or more complex project?", "Yes — and for marketplaces, this is common. If your platform needs more than ten pages or advanced scoped modules, custom integrations, or functionality beyond the Premium scope, message us first — we will shape a custom scope, timeline, and quote around your exact requirements."],
  ["Are hosting, domains, and subscriptions included?", "Not unless agreed. Hosting, domains, paid themes, premium plugins, payment-gateway fees, and external subscriptions are separate — as are any third-party fees, licensing costs, or advertising budgets. Marketplace platforms often need paid infrastructure; we will always tell you upfront what your project requires so there are no surprises."],
];

export default function FreelanceMarketplaceWebsiteGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/tech-marketplace">Tech Marketplace</Link><span>&#8250;</span><span>Website Development</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/tech-gig-image-13.png" alt="Freelance marketplace website development service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will develop a freelance marketplace website</h1><ShareButtons /></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p><strong>Your business deserves a fast, accessible site that serves real visitors.</strong> I offer scoped work on freelance marketplace website development.</p>
          <h3>WHAT THIS SERVICE INCLUDES:</h3>
          <ul className="research-gig-bullet-list">
            <li>Define user roles, workflows and acceptance criteria.</li>
            <li>Develop the agreed core features and admin controls.</li>
            <li>Test payments or bookings in a controlled staging environment.</li>
            <li>Deliver the agreed files with a clear scope and completion checklist.</li>
          </ul>
          <p><strong>Deliverables:</strong> Responsive site pages, source/theme files and a launch checklist.</p>
          <p>Hosting, domains, paid themes and external subscriptions are not included unless agreed. Any third-party fees, official charges, advertising budgets, subscriptions or licensing costs must be agreed separately.</p>
          <p><Link href="/contact?project=Freelance%20marketplace%20website"><strong>Please message me</strong></Link> with your materials and desired scope before placing an order.</p>
        </section>
        <section className="research-gig-content-section research-faq" aria-labelledby="marketplace-faq-title"><div className="research-faq-heading"><h2 id="marketplace-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <MarketplacePackageSelector />
    </div>
  </main>;
}

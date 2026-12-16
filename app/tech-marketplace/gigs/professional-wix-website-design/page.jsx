import Link from "next/link";
import WixDesignPackageSelector from "./wix-design-package-selector";
import "../../../research-marketplace/research-marketplace.css";
import ShareButtons from "../../../research-marketplace/share-buttons";

export const metadata = {
  title: "Professional Wix Website Design | Willibabs Digital Solutions",
  description: "Professional Wix website design — responsive layouts, agreed pages and navigation, forms and mobile testing, delivered with a clear scope and launch checklist.",
  openGraph: {
    title: "Professional Wix Website Design | Willibabs Digital Solutions",
    description: "Professional Wix website design — responsive layouts, agreed pages and navigation, forms and mobile testing, delivered with a clear scope and launch checklist.",
    url: "https://willibabsdigitalsolutions.com/tech-marketplace/gigs/professional-wix-website-design",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/tech-gig-image-7.png", alt: "Professional Wix website design service artwork" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Professional Wix Website Design | Willibabs Digital Solutions",
    description: "Professional Wix website design — responsive layouts, agreed pages and navigation, forms and mobile testing, delivered with a clear scope and launch checklist.",
    images: ["/tech-gig-image-7.png"],
  },
};

const packages = [
  { name: "Basic", price: "$500", delivery: "10 days" },
  { name: "Standard", price: "$1,100", delivery: "20 days" },
  { name: "Premium", price: "$2,200", delivery: "35 days" },
];

const tableRows = [
  ["Scoped pages or modules", true, true, true],
  ["Responsive layouts on the Wix platform", true, true, true],
  ["Agreed files with clear scope and completion checklist", true, true, true],
  ["Responsive pages, source files and launch checklist", true, true, true],
  ["Agreed pages, navigation and reusable components", false, true, true],
  ["Forms and mobile display testing", true, true, true],
  ["Full launch-readiness testing pass", false, false, true],
];

const faqs = [
  ["What is included in professional Wix website design?", "Every package is scoped work with clear deliverables: we agree the pages or modules to be designed, build responsive layouts on the Wix platform, set up the agreed navigation and reusable components, and deliver the files with a completion checklist and launch checklist. Larger packages add full testing of forms, mobile display, and launch readiness."],
  ["What do you need from me before you start?", "Your materials — logo, brand colors, images, and text — plus examples of websites you like and the scope you want designed. If you already have a Wix account, access details help us start faster. Message us before ordering and we will confirm exactly what your project requires."],
  ["Will my site work on mobile devices?", "Yes. Responsive layouts are part of every package, and the Advanced package includes dedicated mobile-display testing — your visitors get a site that looks and works properly on phones, tablets, and desktops."],
  ["Can you adjust the package for a larger or more complex project?", "Yes. The packages are starting points, not cages. If your design needs more than ten pages, custom functionality, or advanced modules beyond the Premium scope, message us first — we will shape a custom scope, timeline, and quote around your exact requirements."],
  ["Are hosting, domains, and subscriptions included?", "Not unless agreed. Your Wix subscription, hosting, domains, paid themes, and external subscriptions are separate — as are any third-party fees, licensing costs, or advertising budgets. We will always tell you upfront which of these your project needs so there are no surprises."],
];

export default function ProfessionalWixWebsiteDesignGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/tech-marketplace">Tech Marketplace</Link><span>&#8250;</span><span>Website Development</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/tech-gig-image-7.png" alt="Professional Wix website design service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will design a professional Wix website</h1><ShareButtons /></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p><strong>Your business deserves a fast, accessible site that serves real visitors.</strong> I offer scoped work on professional Wix website design.</p>
          <h3>WHAT THIS SERVICE INCLUDES:</h3>
          <ul className="research-gig-bullet-list">
            <li>Build responsive layouts on the named website platform.</li>
            <li>Set up agreed pages, navigation and reusable components.</li>
            <li>Test forms, mobile display and launch readiness.</li>
            <li>Deliver the agreed files with a clear scope and completion checklist.</li>
          </ul>
          <p><strong>Deliverables:</strong> Responsive site pages, source/theme files and a launch checklist.</p>
          <p>Hosting, domains, paid themes and external subscriptions are not included unless agreed. Any third-party fees, official charges, advertising budgets, subscriptions or licensing costs must be agreed separately.</p>
          <p><Link href="/contact?project=Professional%20Wix%20website%20design"><strong>Please message me</strong></Link> with your materials and desired scope before placing an order.</p>
        </section>
        <section className="research-gig-content-section" aria-labelledby="wixdesign-packages-title"><h2 id="wixdesign-packages-title">Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody>{tableRows.map(([feature, basic, standard, premium]) => <tr key={feature}><th>{feature}</th>{[basic, standard, premium].map((included, index) => <td key={index}>{included ? <strong>&#10003;</strong> : "—"}</td>)}</tr>)}<tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
        <section className="research-gig-content-section research-faq" aria-labelledby="wixdesign-faq-title"><div className="research-faq-heading"><h2 id="wixdesign-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <WixDesignPackageSelector />
    </div>
  </main>;
}

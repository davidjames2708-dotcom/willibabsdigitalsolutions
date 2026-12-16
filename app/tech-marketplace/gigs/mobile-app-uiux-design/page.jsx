import Link from "next/link";
import UiUxPackageSelector from "./uiux-package-selector";
import "../../../research-marketplace/research-marketplace.css";
import ShareButtons from "../../../research-marketplace/share-buttons";

export const metadata = {
  title: "Modern Mobile App UI/UX Design in Figma | Willibabs Digital Solutions",
  description: "Clean, modern mobile app UI/UX design in Figma — wireframes, high-fidelity screens, clickable prototypes, and developer-ready source files from the Willibabs design team.",
  openGraph: {
    title: "Modern Mobile App UI/UX Design in Figma | Willibabs Digital Solutions",
    description: "Clean, modern mobile app UI/UX design in Figma — wireframes, high-fidelity screens, clickable prototypes, and developer-ready source files from the Willibabs design team.",
    url: "https://willibabsdigitalsolutions.com/tech-marketplace/gigs/mobile-app-uiux-design",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/tech-gig-image-4.png", alt: "Modern mobile app UI/UX design service artwork" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Modern Mobile App UI/UX Design in Figma | Willibabs Digital Solutions",
    description: "Clean, modern mobile app UI/UX design in Figma — wireframes, high-fidelity screens, clickable prototypes, and developer-ready source files from the Willibabs design team.",
    images: ["/tech-gig-image-4.png"],
  },
};

const packages = [
  { name: "Basic", price: "$100", delivery: "5 days" },
  { name: "Standard", price: "$150", delivery: "20 days" },
  { name: "Premium", price: "$300", delivery: "25 days" },
];

const tableRows = [
  ["Color palette", true, true, true],
  ["Typography", true, true, true],
  ["Wireframes", false, true, true],
  ["Clickable prototype", false, true, true],
  ["Figma source file + assets", false, false, true],
];

const faqs = [
  ["What do you need from me to get started?", "Just three things: your app idea (even a rough description is fine), examples of apps or designs you like, and your logo if you have one. From there, we shape the layout, colors, and screens together before design work begins."],
  ["Will I receive the Figma source file?", "Yes — with the Premium package, you receive the full Figma source file along with all exported assets, so your developers can work directly from the original design. Basic and Standard packages deliver finished screens and prototypes; if you need source files on a lower tier, mention it when you contact us and we will confirm the scope."],
  ["Can I test the design before development?", "Yes. From the Standard package upward, you receive a clickable prototype in Figma — you can tap through the screens on your phone or computer exactly like a real app, before a single line of code is written."],
  ["How many revisions are included?", "Basic includes 2 revisions and Standard includes 3. Premium comes with priority support, which means faster turnaround on feedback throughout the project. We always aim to get the design right through clear communication at the start, so revisions are rarely needed."],
  ["Which types of apps have you designed?", "We have designed finance, healthcare, and fitness apps, among others — but the process works for any mobile app idea. Share yours and we will confirm how the design approach fits your industry."],
  ["Will my developer be able to build from this design?", "Yes. Layouts are delivered clean, consistent, and developer-friendly — organized spacing, defined colors, and typography that translate directly into code. Your developer receives everything needed to build the app exactly as designed."],
];

export default function MobileAppUiUxDesignGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/tech-marketplace">Tech Marketplace</Link><span>&#8250;</span><span>UI/UX Design</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/tech-gig-image-4.png" alt="Modern mobile app UI/UX design service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will design a modern mobile app UI/UX in Figma</h1><ShareButtons /></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p><strong>I will design a clean, modern mobile app UI/UX in Figma that users love to use.</strong></p>
          <p>I turn your idea into wireframes, high-fidelity screens, and a clickable prototype. Clean layout, modern colors, easy navigation, and consistent spacing.</p>
          <h3>WHAT YOU GET:</h3>
          <ul className="research-gig-bullet-list">
            <li>Wireframes + high-fidelity screens.</li>
            <li>Clickable prototype in Figma.</li>
            <li>Source Figma file + assets.</li>
            <li>Clean, developer-friendly layout.</li>
          </ul>
          <p>I have designed finance, healthcare, and fitness apps. I work fast, communicate clearly, and deliver on time.</p>
          <p><strong>What I need from you:</strong> your app idea, examples you like, and your logo if you have one.</p>
          <p><Link href="/contact?project=Mobile%20app%20UI%2FUX%20design"><strong>Message me before ordering</strong></Link> so we can plan your app together.</p>
        </section>
        <section className="research-gig-content-section" aria-labelledby="uiux-packages-title"><h2 id="uiux-packages-title">Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody>{tableRows.map(([feature, basic, standard, premium]) => <tr key={feature}><th>{feature}</th>{[basic, standard, premium].map((included, index) => <td key={index}>{included ? <strong>&#10003;</strong> : "—"}</td>)}</tr>)}<tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
        <section className="research-gig-content-section research-faq" aria-labelledby="uiux-faq-title"><div className="research-faq-heading"><h2 id="uiux-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
        <section className="research-gig-content-section research-gig-portfolio-section" aria-labelledby="uiux-portfolio-title">
          <div className="research-gig-portfolio-heading"><span className="research-gig-portfolio-pill">Portfolio</span><h2 id="uiux-portfolio-title">See our design work</h2></div>
          <p className="research-gig-portfolio-intro">Before you order, review a real sample of what the Willibabs design team delivers. This portfolio sample shows finance, healthcare, and fitness mobile app interfaces designed in Figma — dashboards, transactions, doctor booking, and workout-tracking screens in the clean, modern, conversion-focused style your app will receive.</p>
          <div className="research-gig-portfolio-card">
            <img className="research-gig-portfolio-thumb" src="/uiux-portfolio-image.png" alt="Portfolio preview — finance, healthcare, and fitness mobile app UI/UX design screens designed in Figma by the Willibabs team" />
            <div className="research-gig-portfolio-fileinfo">
              <strong>Willibabs — Mobile App UI/UX Design Portfolio</strong>
              <span>PDF document · Finance, healthcare & fitness app samples · High-fidelity Figma screens</span>
              <a className="research-gig-portfolio-download" href="/willibabs-uiux-portfolio.pdf" download="Willibabs-Mobile-App-UIUX-Portfolio.pdf"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v8.2M4.8 7.4 8 10.6l3.2-3.2M2.5 13.5h11" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>Download the portfolio (PDF)</a>
            </div>
          </div>
          <p className="research-gig-portfolio-note">Download it, zoom into every screen, and judge the quality for yourself — this is the standard your project will be designed to.</p>
        </section>
      </div>
      <UiUxPackageSelector />
    </div>
  </main>;
}

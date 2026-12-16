import Link from "next/link";
import AppDevelopmentPackageSelector from "./app-development-package-selector";
import "../../../research-marketplace/research-marketplace.css";
import ShareButtons from "../../../research-marketplace/share-buttons";

export const metadata = {
  title: "Professional Mobile App Development for Your Business | Willibabs Digital Solutions",
  description: "Custom Android and iOS app development, cross-platform mobile applications, UI/UX design, backend and API integration, testing, and ongoing support from the Willibabs development team.",
  openGraph: {
    title: "Professional Mobile App Development for Your Business | Willibabs Digital Solutions",
    description: "Custom Android and iOS app development, cross-platform mobile applications, UI/UX design, backend and API integration, testing, and ongoing support from the Willibabs development team.",
    url: "https://willibabsdigitalsolutions.com/tech-marketplace/gigs/mobile-app-development",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/tech-gig-image-1.png", alt: "Professional mobile app development service artwork" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Professional Mobile App Development for Your Business | Willibabs Digital Solutions",
    description: "Custom Android and iOS app development, cross-platform mobile applications, UI/UX design, backend and API integration, testing, and ongoing support from the Willibabs development team.",
    images: ["/tech-gig-image-1.png"],
  },
};

const packages = [
  { name: "Basic", price: "$300", delivery: "7 days" },
  { name: "Standard", price: "$1,500", delivery: "21 days" },
  { name: "Premium", price: "$7,000", delivery: "45 days" },
];

const features = [
  "Android and/or iOS development",
  "Modern and user-friendly design",
  "Core features and functionality",
  "API integration (optional)",
  "App store submission (optional)",
  "Maintenance and support (optional)",
];

const faqs = [
  ["What types of mobile apps do you develop?", "We develop business apps, ecommerce apps, booking apps, social platforms, and custom applications tailored to your specific requirements. Share your idea and target users, and we will recommend the most suitable structure and features for your project."],
  ["Do you develop for both Android and iOS?", "Yes. We build native-quality applications for both Android and iOS, including cross-platform solutions that let you reach users on both platforms with a single, well-maintained codebase where that approach fits your project."],
  ["Can you develop an app from scratch?", "Yes. We handle the complete process — planning, UI/UX design and prototyping, development, backend and API integration, testing, and launch preparation. You can come to us with just an idea, and we will shape it into a working application."],
  ["Will I receive the source code?", "Yes. You receive the source code of your application on completion, along with the project files. The code is written to be clean and maintainable, so future updates — by us or another developer — remain straightforward."],
  ["Can you update or fix an existing app?", "Yes. Beyond new development, we take on maintenance, bug fixing, performance optimization, and feature updates for existing applications. Share the details of your current app and what needs attention, and we will assess it before confirming scope."],
];

export default function MobileAppDevelopmentGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/tech-marketplace">Tech Marketplace</Link><span>&#8250;</span><span>App Development</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/tech-gig-image-1.png" alt="Professional mobile app development service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will develop a professional mobile app for your business</h1><ShareButtons /></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p><strong>PROFESSIONAL MOBILE APP DEVELOPMENT — ANDROID, iOS &amp; CROSS-PLATFORM!</strong></p>
          <p>Looking to turn your app idea into a powerful, functional, and user-friendly application? The Willibabs development team is dedicated to building high-quality mobile applications tailored to your business needs.</p>
          <p>We develop modern, scalable, and responsive apps designed to deliver excellent user experiences and help businesses grow.</p>
          <h3>OUR APP DEVELOPMENT SERVICES INCLUDE:</h3>
          <ul className="research-gig-bullet-list">
            <li>Custom Android and iOS app development.</li>
            <li>Cross-platform mobile applications.</li>
            <li>UI/UX design and prototyping.</li>
            <li>Backend and API integration.</li>
            <li>Database development and management.</li>
            <li>Authentication and user management.</li>
            <li>Third-party integrations.</li>
            <li>App testing, bug fixing, and optimization.</li>
            <li>App maintenance and updates.</li>
          </ul>
          <p>Whether you need a business app, ecommerce app, booking app, social platform, or a custom application, our team is ready to help bring your vision to life.</p>
          <h3>WHY CHOOSE WILLIBABS?</h3>
          <ul className="research-gig-bullet-list">
            <li>Professional development team.</li>
            <li>Clean, maintainable code.</li>
            <li>User-focused design.</li>
            <li>Reliable communication.</li>
            <li>Quality-focused delivery.</li>
          </ul>
          <p><Link href="/contact?project=Mobile%20app%20development"><strong>CONTACT US NOW</strong></Link> to discuss your project — please contact us before placing an order!</p>
        </section>
        <section className="research-gig-content-section" aria-labelledby="app-development-packages-title"><h2 id="app-development-packages-title">Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody>{features.map((feature) => <tr key={feature}><th>{feature}</th>{packages.map((pkg) => <td key={pkg.name}><strong>&#10003;</strong></td>)}</tr>)}<tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
        <section className="research-gig-content-section research-faq" aria-labelledby="app-development-faq-title"><div className="research-faq-heading"><h2 id="app-development-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <AppDevelopmentPackageSelector />
    </div>
  </main>;
}

import Link from "next/link";
import WebsitePackageSelector from "./website-package-selector";
import "../../../research-marketplace/research-marketplace.css";
import ShareButtons from "../../../research-marketplace/share-buttons";

export const metadata = {
  title: "Professional Website Design and Development for Your Business | Willibabs Digital Solutions",
  description: "Business website design and development, ecommerce websites, landing pages, WordPress development, UI/UX design, speed optimization, and third-party integrations from the Willibabs development team.",
  openGraph: {
    title: "Professional Website Design and Development for Your Business | Willibabs Digital Solutions",
    description: "Business website design and development, ecommerce websites, landing pages, WordPress development, UI/UX design, speed optimization, and third-party integrations from the Willibabs development team.",
    url: "https://willibabsdigitalsolutions.com/tech-marketplace/gigs/website-design-development",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/tech-gig-image-2.png", alt: "Professional website design and development service artwork" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Professional Website Design and Development for Your Business | Willibabs Digital Solutions",
    description: "Business website design and development, ecommerce websites, landing pages, WordPress development, UI/UX design, speed optimization, and third-party integrations from the Willibabs development team.",
    images: ["/tech-gig-image-2.png"],
  },
};

const packages = [
  { name: "Basic", price: "$150", delivery: "7 days" },
  { name: "Standard", price: "$600", delivery: "14 days" },
  { name: "Premium", price: "$2,000", delivery: "30 days" },
];

const features = [
  "Modern and responsive design",
  "Custom development or CMS (WordPress)",
  "Mobile-friendly and SEO-ready",
  "Contact forms and integrations",
  "Security and speed optimization",
  "Ongoing support (optional)",
];

const faqs = [
  ["What types of websites do you develop?", "We develop business websites, ecommerce stores, landing pages, WordPress websites, custom web applications, and portfolio or agency websites. Whether you are a startup, entrepreneur, or established business, we tailor the structure and features to your goals."],
  ["Will my website work on mobile devices?", "Yes. Every website we deliver is fully responsive — designed and tested to work cleanly on phones, tablets, and desktops. Mobile-friendly performance is part of every package, not an extra."],
  ["Can you redesign my existing website?", "Yes. We handle website redesign and customization — modernizing the design, improving navigation, speed, and mobile experience while preserving your content and brand. Share your current website and what you want improved, and we will assess it before confirming scope."],
  ["Do you provide ecommerce website development?", "Yes. We build ecommerce websites with product pages, cart and checkout flow, and payment integration suited to your market. Tell us what you sell and which payment options you need, and we will recommend the right setup."],
  ["Will I be able to edit my website after delivery?", "Yes. When your website is built on a CMS such as WordPress, you can edit text, images, and pages yourself — and we show you how. For custom-developed sites, we structure the code cleanly and offer ongoing support for future updates."],
];

export default function WebsiteDesignDevelopmentGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/tech-marketplace">Tech Marketplace</Link><span>&#8250;</span><span>Website Development</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/tech-gig-image-2.png" alt="Professional website design and development service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will design and develop a professional website for your business</h1><ShareButtons /></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p><strong>PROFESSIONAL WEBSITE DESIGN &amp; DEVELOPMENT — MODERN, RESPONSIVE &amp; USER-FRIENDLY!</strong></p>
          <p>Looking for a professional website that makes your business stand out online? The Willibabs team of skilled designers and developers is dedicated to creating modern, responsive, and user-friendly websites tailored to your business goals.</p>
          <h3>OUR WEBSITE SERVICES INCLUDE:</h3>
          <ul className="research-gig-bullet-list">
            <li>Business website design and development.</li>
            <li>Ecommerce website development.</li>
            <li>Landing page design.</li>
            <li>WordPress website development.</li>
            <li>Custom website development.</li>
            <li>Portfolio and agency websites.</li>
            <li>UI/UX design.</li>
            <li>Website redesign and customization.</li>
            <li>Website speed and mobile optimization.</li>
            <li>API and third-party integrations.</li>
          </ul>
          <h3>WHY CHOOSE WILLIBABS?</h3>
          <ul className="research-gig-bullet-list">
            <li>Professional design and development team.</li>
            <li>Modern and responsive designs.</li>
            <li>User-friendly navigation.</li>
            <li>Clean and organized code.</li>
            <li>Reliable communication.</li>
            <li>Quality-focused delivery.</li>
          </ul>
          <p>Whether you are a startup, entrepreneur, or established business, we can help you build a website that represents your brand and supports your growth.</p>
          <p><Link href="/contact?project=Website%20design%20and%20development"><strong>CONTACT US NOW</strong></Link> to discuss your project — please contact us before placing an order!</p>
        </section>
        <section className="research-gig-content-section" aria-labelledby="website-packages-title"><h2 id="website-packages-title">Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody>{features.map((feature) => <tr key={feature}><th>{feature}</th>{packages.map((pkg) => <td key={pkg.name}><strong>&#10003;</strong></td>)}</tr>)}<tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
        <section className="research-gig-content-section research-faq" aria-labelledby="website-faq-title"><div className="research-faq-heading"><h2 id="website-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <WebsitePackageSelector />
    </div>
  </main>;
}

import Link from "next/link";
import ProfilePackageSelector from "./profile-package-selector";
import "../../research-marketplace.css";
import ShareButtons from "../../share-buttons";

export const metadata = {
  title: "Google Scholar & ResearchGate Profile Optimisation | Willibabs Digital Solutions",
  description: "Professional Google Scholar and ResearchGate profile optimisation, publication organisation, and research visibility support.",
  openGraph: {
    title: "Google Scholar & ResearchGate Profile Optimisation | Willibabs Digital Solutions",
    description: "Professional Google Scholar and ResearchGate profile optimisation, publication organisation, and research visibility support.",
    url: "https://willibabsdigitalsolutions.com/research-marketplace/gigs/google-scholar-researchgate-profiles",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/research-gig-image-6.jpeg", alt: "Google Scholar & ResearchGate Profile Optimisation | Willibabs Digital Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Google Scholar & ResearchGate Profile Optimisation | Willibabs Digital Solutions",
    description: "Professional Google Scholar and ResearchGate profile optimisation, publication organisation, and research visibility support.",
    images: ["/research-gig-image-6.jpeg"],
  },
};

const packages = [
  { name: "Basic", price: "$50", service: "Profile review", records: "Up to 10", delivery: "7 days" },
  { name: "Standard", price: "$100", service: "Profile optimisation", records: "Up to 20", delivery: "14 days" },
  { name: "Premium", price: "$150", service: "Visibility review", records: "Up to 30", delivery: "21 days" },
];

const faqs = [
  ["Can you help improve my Google Scholar and ResearchGate profiles?", "Yes. We can help organise publication records, review profile details, verify metadata, and improve the clarity and presentation of your scholarly profile."],
  ["Can you guarantee an increase in citations or H-index?", "No. Citations and H-index outcomes depend on independent readers and researchers. Our work supports accurate, discoverable profiles and publication records through ethical academic practices."],
  ["Can you provide backdated citations?", "No. We do not create, alter, or backdate citations. We can help verify records, identify legitimate missing publications, and improve profile accuracy."],
  ["Can you review publication records and DOI information?", "Yes. We can review publication metadata, author names, DOI information, duplicate records, and profile listings for accuracy and consistency."],
  ["Do you support both Google Scholar and ResearchGate?", "Yes. Support can cover profile setup, optimisation, publication organisation, and record management for both platforms."],
];

export default function GoogleScholarResearchGateProfilesGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/research-marketplace">Research Marketplace</Link><span>&#8250;</span><span>Research Visibility</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/research-gig-image-6.jpeg" alt="Google Scholar and ResearchGate profile optimisation service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will optimize your Google Scholar and ResearchGate profiles for research visibility</h1></div>
        <ShareButtons />
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p>Are you a researcher, academic, lecturer, professor, or PhD scholar looking to strengthen your academic visibility and improve the discoverability of your research publications?</p>
          <p>We provide professional <strong>Google Scholar and ResearchGate profile optimization and citation support services</strong> designed to help researchers establish a stronger academic presence, improve publication visibility, and manage their scholarly profiles effectively.</p>
          <p>Whether you are an early-career researcher or an established academic, I can help you improve the presentation, accuracy, and visibility of your research work across major academic platforms.</p>
          <h3>OUR SERVICES INCLUDE:</h3>
          <ul className="research-gig-bullet-list"><li>Google Scholar Profile Setup and Optimization</li><li>ResearchGate Profile Setup and Optimization</li><li>Academic Publication Upload and Organization</li><li>Citation Tracking and Verification</li><li>Google Scholar Profile Corrections and Updates</li><li>ResearchGate Publication Management</li><li>Author Name and Publication Record Corrections</li><li>Academic Research Visibility Enhancement</li><li>H-index and Citation Metrics Analysis</li><li>DOI and Publication Metadata Verification</li><li>Academic Profile Management and Support</li></ul>
          <h3>WHY CHOOSE WILLIBABS SERVICES?</h3>
          <ul className="research-gig-bullet-list"><li>Professional and reliable academic support</li><li>Attention to detail and accuracy</li><li>Confidential handling of client information</li><li>Ethical and transparent research practices</li><li>Clear communication and timely delivery</li><li>Services tailored to individual academic needs</li></ul>
          <p><strong>Let&apos;s strengthen your academic presence and make your research easier to discover!</strong></p>
          <p><Link href="/contact?project=Google%20Scholar%20and%20ResearchGate%20profile%20optimisation"><strong>Contact us today</strong></Link> to discuss your requirements and get started.</p>
        </section>
        <section className="research-gig-content-section" aria-labelledby="profile-packages-title">
          <h2 id="profile-packages-title">Compare packages</h2>
          <div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody>
            <tr><th>Service</th>{packages.map((pkg) => <td key={pkg.name}><strong>{pkg.service}</strong></td>)}</tr>
            <tr><th>Academic profiles reviewed</th>{packages.map((pkg, index) => <td key={pkg.name}>{index === 2 ? "Up to 2" : "1"}</td>)}</tr>
            <tr><th>Publication records reviewed</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.records}</td>)}</tr>
            <tr><th>Metadata and citation-record verification</th>{packages.map((pkg) => <td key={pkg.name}>Included</td>)}</tr>
            <tr><th>Visibility recommendations</th>{packages.map((pkg, index) => <td key={pkg.name}>{index === 0 ? "Essential" : "Detailed"}</td>)}</tr>
            <tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr>
          </tbody></table></div>
        </section>
        <section className="research-gig-content-section research-faq" aria-labelledby="profile-faq-title"><div className="research-faq-heading"><h2 id="profile-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <ProfilePackageSelector />
    </div>
  </main>;
}

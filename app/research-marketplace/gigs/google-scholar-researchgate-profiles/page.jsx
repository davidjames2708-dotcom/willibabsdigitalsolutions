import Link from "next/link";
import "../../research-marketplace.css";

export const metadata = {
  title: "Google Scholar & ResearchGate Profile Optimisation | Willibabs Digital Solutions",
  description: "Professional Google Scholar and ResearchGate profile optimisation, publication organisation, and research visibility support.",
};

export default function GoogleScholarResearchGateProfilesGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>â€º</span><Link href="/research-marketplace">Research Marketplace</Link><span>â€º</span><span>Research Visibility</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/research-gig-image-6.jpeg" alt="Google Scholar and ResearchGate profile optimisation service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will optimize your Google Scholar and ResearchGate profiles for research visibility</h1></div>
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
      </div>
      <aside className="research-gig-order-card"><p className="research-gig-order-label">Delivered by</p><strong className="research-gig-order-team">✦ Willibabs Team</strong><p>Share your profile links, publication records, and research-visibility goals so we can recommend the right support.</p><div><span>Packages from</span><strong>On request</strong></div><Link className="research-package-cta" href="/contact?project=Google%20Scholar%20and%20ResearchGate%20profile%20optimisation">Contact the team â†’</Link><small>We will confirm the scope, timeline, and pricing before work begins.</small></aside>
    </div>
  </main>;
}

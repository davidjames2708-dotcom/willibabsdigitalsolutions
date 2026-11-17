import Link from "next/link";
import "../../research-marketplace.css";

export const metadata = {
  title: "Professional Editing & Proofreading | Willibabs Digital Solutions",
  description: "Professional document editing and proofreading for grammar, clarity, readability, and polished presentation.",
};

export default function EditingProofreadingGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>â€º</span><Link href="/research-marketplace">Research Marketplace</Link><span>â€º</span><span>Writing &amp; Translation</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/research-gig-image-7.png" alt="Professional editing and proofreading service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will proofread and edit your documents for grammar and clarity</h1></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p>Welcome to <strong>Willibabs Digital Solutions!</strong></p>
          <p>Are you looking for professional editing and proofreading to make your content clear, polished, and error-free? I&apos;m here to help!</p>
          <p>I provide reliable editing and proofreading services to improve the quality, readability, and overall presentation of your documents while maintaining your original message and writing style.</p>
          <h3>MY SERVICES INCLUDE:</h3>
          <ul className="research-gig-bullet-list"><li>Grammar, spelling, and punctuation correction.</li><li>Sentence structure and clarity improvement.</li><li>Vocabulary and word choice enhancement.</li><li>Improving readability and flow.</li><li>Consistency and formatting checks.</li><li>Thorough proofreading and editing.</li></ul>
          <h3>DOCUMENTS I CAN EDIT:</h3>
          <ul className="research-gig-bullet-list"><li>Articles and blog posts.</li><li>Essays and reports.</li><li>Ebooks and manuscripts.</li><li>Business documents.</li><li>Website content.</li><li>Emails and other written materials.</li></ul>
          <h3>WHY CHOOSE WILLIBABS DIGITAL SOLUTIONS?</h3>
          <ul className="research-gig-bullet-list"><li>High-quality and accurate work.</li><li>Attention to detail.</li><li>On-time delivery.</li><li>Professional communication.</li><li>Client satisfaction.</li></ul>
          <p>Let <strong>Willibabs Digital Solutions</strong> help you present your writing professionally and confidently.</p>
          <p><Link href="/contact?project=Editing%20and%20proofreading%20support"><strong>Place your order today.</strong></Link> Let&apos;s perfect your content!</p>
        </section>
      </div>
      <aside className="research-gig-order-card"><p className="research-gig-order-label">Delivered by</p><strong className="research-gig-order-team">✦ Willibabs Team</strong><p>Share your document type, word count, editing requirements, and deadline so we can recommend the right scope.</p><div><span>Packages from</span><strong>On request</strong></div><Link className="research-package-cta" href="/contact?project=Editing%20and%20proofreading%20support">Contact the team â†’</Link><small>We will confirm the scope, timeline, and pricing before work begins.</small></aside>
    </div>
  </main>;
}

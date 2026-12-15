import Link from "next/link";
import ResumePackageSelector from "./resume-package-selector";
import "../../research-marketplace.css";
import ShareButtons from "../../share-buttons";

export const metadata = {
  title: "Professional Resume Writing, Cover Letters & LinkedIn Optimization | Willibabs Digital Solutions",
  description: "ATS-friendly resume and CV writing, customized cover letters, LinkedIn profile optimization, and career document formatting for job seekers at every level.",
  openGraph: {
    title: "Professional Resume Writing, Cover Letters & LinkedIn Optimization | Willibabs Digital Solutions",
    description: "ATS-friendly resume and CV writing, customized cover letters, LinkedIn profile optimization, and career document formatting for job seekers at every level.",
    url: "https://willibabsdigitalsolutions.com/research-marketplace/gigs/resume-writing",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/research-gig-image-21.png", alt: "Professional Resume Writing, Cover Letters & LinkedIn Optimization | Willibabs Digital Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Professional Resume Writing, Cover Letters & LinkedIn Optimization | Willibabs Digital Solutions",
    description: "ATS-friendly resume and CV writing, customized cover letters, LinkedIn profile optimization, and career document formatting for job seekers at every level.",
    images: ["/research-gig-image-21.png"],
  },
};

const packages = [
  { name: "Basic", price: "$20", documents: "1", words: "Up to 2,000", keywords: "Basic", coverLetter: "—", linkedin: "—", revisions: "1 revision round", delivery: "3 days" },
  { name: "Standard", price: "$35", documents: "1", words: "Up to 4,000", keywords: "Advanced", coverLetter: "Included", linkedin: "—", revisions: "2 revision rounds", delivery: "5 days" },
  { name: "Premium", price: "$75", documents: "2", words: "Up to 6,000 words each", keywords: "Advanced", coverLetter: "Included", linkedin: "Included", revisions: "3 revision rounds", delivery: "7 days" },
];

const faqs = [
  ["Do you write ATS friendly resumes?", "Yes. Every resume is written and formatted to be ATS-friendly — clean structure, relevant keywords for your target role, standard headings, and formatting that applicant tracking systems can parse correctly, while still looking professional to human recruiters."],
  ["Can you write resumes for people with no work experience?", "Yes. For entry-level applicants, graduates, and people with little or no work experience, I focus on education, skills, internships, volunteer work, projects, and transferable strengths to present your potential confidently and professionally."],
  ["Do you provide customized cover letters?", "Yes. Cover letters are tailored to your target job title, industry, and career goals — not generic templates. The Standard and Premium packages include a tailored cover letter, and you can message us if you need one written for a specific job application."],
];

export default function ResumeWritingGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>›</span><Link href="/research-marketplace">Research Marketplace</Link><span>›</span><span>Resume Writing</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/research-gig-image-21.png" alt="Professional resume writing, cover letter, and LinkedIn optimization service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will write professional resumes, cover letters and optimize LinkedIn</h1></div>
        <ShareButtons />
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p><strong>I am here to help you present your skills, qualifications and professional experience with confidence.</strong></p>
          <p>I specialize in professional resume writing, cover letter writing, CV editing and LinkedIn profile optimization to help job seekers build a strong professional identity.</p>
          <h3>MY SERVICES INCLUDE:</h3>
          <ul className="research-gig-bullet-list">
            <li>Professional resume and CV writing.</li>
            <li>ATS-friendly resume writing and formatting.</li>
            <li>Customized cover letter writing.</li>
            <li>LinkedIn profile optimization.</li>
            <li>LinkedIn headline and About section writing.</li>
            <li>Professional experience and achievement rewriting.</li>
            <li>Resume editing, proofreading and redesign.</li>
            <li>Career change and executive resumes.</li>
            <li>Entry level and graduate resumes.</li>
            <li>Professional career document formatting.</li>
          </ul>
          <h3>WHY CHOOSE MY SERVICES?</h3>
          <p>I focus on clear professional language, relevant keywords, achievement driven content and clean formatting to make your career documents more effective and readable.</p>
          <p>Whether you are applying for your first job, changing careers or pursuing a senior position, I will help you communicate your professional value.</p>
          <p><strong>Please send me your existing resume, work experience, target job title and career goals before ordering.</strong> Let&apos;s create a stronger professional profile together!</p>
          <p><Link href="/contact?project=Resume%20writing%20and%20LinkedIn%20optimization%20support"><strong>Place your order today!</strong></Link></p>
        </section>
        <section className="research-gig-content-section" aria-labelledby="resume-packages-title"><h2 id="resume-packages-title">Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody><tr><th>Number of documents</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.documents}</td>)}</tr><tr><th>Word count (per document)</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.words}</td>)}</tr><tr><th>ATS keyword optimization</th>{packages.map((pkg) => <td key={pkg.name}><strong>{pkg.keywords}</strong></td>)}</tr><tr><th>Tailored cover letter</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.coverLetter}</td>)}</tr><tr><th>LinkedIn profile optimization</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.linkedin}</td>)}</tr><tr><th>Revision support</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.revisions}</td>)}</tr><tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
        <section className="research-gig-content-section research-faq" aria-labelledby="resume-faq-title"><div className="research-faq-heading"><h2 id="resume-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <ResumePackageSelector />
    </div>
  </main>;
}

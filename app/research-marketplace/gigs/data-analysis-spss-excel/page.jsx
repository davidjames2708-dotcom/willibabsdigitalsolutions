import Link from "next/link";
import DataAnalysisPackageSelector from "./data-analysis-package-selector";
import "../../research-marketplace.css";

export const metadata = {
  title: "Statistical Data Analysis (SPSS & Excel) | Willibabs Digital Solutions",
  description: "Professional statistical data analysis using SPSS and Excel - descriptive and inferential statistics, interpretation, and results write-up for research projects.",
};

const packages = [
  { name: "Basic", price: "$50", r1: "Up to 100 cases", r2: "Descriptive statistics only", delivery: "3 days" },
  { name: "Standard", price: "$100", r1: "Up to 300 cases", r2: "Descriptive + inferential statistics", delivery: "5 days" },
  { name: "Premium", price: "$160", r1: "Up to 1,000 cases", r2: "Full analysis + complete results write-up", delivery: "7 days" }
];

const faqs = [
  ["What statistical tests can you perform?", "Descriptive statistics, t-tests, ANOVA, chi-square, correlation, regression, reliability analysis, and non-parametric alternatives. If your study requires a specific test, contact us before ordering."],
  ["What format should my data be in?", "Excel, CSV, or SPSS (.sav) files are preferred. If your data is in another format or on paper questionnaires, contact us to discuss preparation."],
  ["Will you interpret the results?", "Yes. Every package includes clear interpretation. The Premium package includes a complete results chapter write-up in academic language."],
  ["Is my data confidential?", "Yes. Your data is handled confidentially and is never shared, reused, or published."],
  ["Can you help me choose the right tests?", "Yes. Share your research questions, hypotheses, and variables, and we will recommend the appropriate statistical approach before analysis begins."]
];

export default function DataAnalysisSpssExcelGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/research-marketplace">Research Marketplace</Link><span>&#8250;</span><span>Research &amp; Academic Services</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/research-gig-image-23.png" alt="Statistical data analysis with SPSS and Excel service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will perform statistical data analysis using SPSS and Excel</h1></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p>Welcome to <strong>Willibabs!</strong></p>
          <p>Are you struggling with the data analysis chapter of your research? I&apos;m here to help!</p>
          <p>I provide professional statistical data analysis using SPSS and Microsoft Excel, with clear interpretation and presentation of results that meet academic and institutional standards.</p>
          <h3>MY <li>Descriptive statistics (frequencies, means, standard deviations).</li><li>Inferential statistics (t-tests, ANOVA, chi-square, correlation, regression).</li><li>Reliability testing (Cronbach&apos;s alpha).</li><li>Data cleaning, coding, and preparation.</li><li>Tables, charts, and APA-formatted output.</li><li>Clear interpretation and write-up of results.</li> INCLUDE:</h3>
          <ul className="research-gig-bullet-list"><li>Descriptive statistics (frequencies, means, standard deviations).</li><li>Inferential statistics (t-tests, ANOVA, chi-square, correlation, regression).</li><li>Reliability testing (Cronbach&apos;s alpha).</li><li>Data cleaning, coding, and preparation.</li><li>Tables, charts, and APA-formatted output.</li><li>Clear interpretation and write-up of results.</li></ul>
          <h3>PROJECTS I CAN SUPPORT:</h3>
          <ul className="research-gig-bullet-list"><li>Thesis and dissertation data.</li><li>Survey and questionnaire responses.</li><li>Experimental and clinical research data.</li><li>Business and organizational data.</li><li>Journal article results sections.</li><li>Research project datasets in Excel, CSV, or SPSS formats.</li></ul>
          <h3>WHY CHOOSE WILLIBABS?</h3>
          <ul className="research-gig-bullet-list"><li>Accurate and verifiable statistical output.</li><li>Clear explanation of every test performed.</li><li>On-time delivery.</li><li>Confidential handling of your data.</li><li>Client satisfaction.</li></ul>
          <p>Let <strong>Willibabs</strong> handle your research work professionally and confidentially.</p>
          <p><Link href="/contact?project=data%20analysis%20support"><strong>Place your order today.</strong></Link> Let&apos;s analyze your data correctly!</p>
        </section>
        <section className="research-gig-content-section" aria-labelledby="data_analysis_spss_excel-packages-title"><h2 id="data_analysis_spss_excel-packages-title">Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody><tr><th>Dataset size</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.r1}</td>)}</tr><tr><th>Analysis depth</th>{packages.map((pkg) => <td key={pkg.name}><strong>{pkg.r2}</strong></td>)}</tr><tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
        <section className="research-gig-content-section research-faq" aria-labelledby="data_analysis_spss_excel-faq-title"><div className="research-faq-heading"><h2 id="data_analysis_spss_excel-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <DataAnalysisPackageSelector />
    </div>
  </main>;
}

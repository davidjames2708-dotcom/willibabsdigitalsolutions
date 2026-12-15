import Link from "next/link";
import DataAnalysisPackageSelector from "./data-analysis-package-selector";
import "../../research-marketplace.css";
import ShareButtons from "../../share-buttons";

export const metadata = {
  title: "Research Data Analysis — SPSS, Excel, Python & R | Willibabs Digital Solutions",
  description: "Professional research data analysis using SPSS, Microsoft Excel, Python, and R. Descriptive and inferential statistics, regression, hypothesis testing, visualization, and clear reports.",
  openGraph: {
    title: "Research Data Analysis — SPSS, Excel, Python & R | Willibabs Digital Solutions",
    description: "Professional research data analysis using SPSS, Microsoft Excel, Python, and R. Descriptive and inferential statistics, regression, hypothesis testing, visualization, and clear reports.",
    url: "https://willibabsdigitalsolutions.com/research-marketplace/gigs/research-data-analysis",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/research-gig-image-23.png", alt: "Research Data Analysis — SPSS, Excel, Python & R | Willibabs Digital Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Research Data Analysis — SPSS, Excel, Python & R | Willibabs Digital Solutions",
    description: "Professional research data analysis using SPSS, Microsoft Excel, Python, and R. Descriptive and inferential statistics, regression, hypothesis testing, visualization, and clear reports.",
    images: ["/research-gig-image-23.png"],
  },
};

const packages = [
  { name: "Basic", price: "$50", rows: "500", software: "—", tests: "Descriptive statistical analysis", charts: "3 professional charts", report: "Concise report with clear interpretations", delivery: "3 days" },
  { name: "Standard", price: "$150", rows: "2,000", software: "check", tests: "3 statistical tests and 1 regression analysis", charts: "6 professional charts", report: "Comprehensive report with detailed interpretations", delivery: "5 days" },
  { name: "Premium", price: "$330", rows: "5,000", software: "check", tests: "6 statistical tests and up to 3 regression models", charts: "10 professional visualizations", report: "Comprehensive report with key findings and recommendations", delivery: "7 days" },
];

const faqs = [
  ["Can you analyze my research data using SPSS, Excel, Python, or R?", "Yes. We work with all four tools. You can tell us your preferred software, or we can recommend the most suitable option based on your dataset, research design, and the analysis your study requires."],
  ["What types of statistical analysis do you offer?", "We cover descriptive statistics, inferential statistics, regression and correlation analysis, ANOVA, t-tests, chi-square tests, hypothesis testing, reliability analysis, and survey analysis, along with data cleaning, visualization, and interpretation of results."],
  ["Can you analyze questionnaire and survey data for my research?", "Yes. We clean and code survey responses, run reliability checks such as Cronbach's alpha where appropriate, and carry out the descriptive and inferential analysis your research questions require, with clear interpretation of every result."],
  ["Can you help with regression analysis and hypothesis testing?", "Yes. We run simple and multiple regression models, formulate and test hypotheses correctly, and explain the output in plain language so you can defend the results in your thesis, dissertation, or paper."],
  ["How many data rows can you analyze?", "It depends on the package: up to 500 rows in Basic, 2,000 rows in Standard, and 5,000 rows in Premium. If your dataset is larger, contact us with the details and we will arrange a suitable custom scope."],
];

export default function ResearchDataAnalysisGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/research-marketplace">Research Marketplace</Link><span>&#8250;</span><span>Data Analysis</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/research-gig-image-23.png" alt="Research data analysis using SPSS, Excel, Python and R service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will analyze research data using SPSS, Excel, Python or R</h1><ShareButtons /></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p><strong>PROFESSIONAL RESEARCH DATA ANALYSIS USING SPSS, EXCEL, PYTHON &amp; R!</strong></p>
          <p>Are you a student, PhD researcher, academic professional, or business owner struggling with statistical data analysis, research interpretation, or data visualization?</p>
          <p>I provide accurate, professional, and well-structured <strong>research data analysis using SPSS, Microsoft Excel, Python, and R</strong> to help you understand your data and make evidence-based decisions.</p>
          <h3>MY SERVICES INCLUDE:</h3>
          <ul className="research-gig-bullet-list"><li>SPSS statistical data analysis.</li><li>Excel data analysis and dashboards.</li><li>Python and R statistical programming.</li><li>Descriptive and inferential statistics.</li><li>Regression and correlation analysis.</li><li>ANOVA, T-tests, and Chi-square tests.</li><li>Hypothesis testing.</li><li>Survey and questionnaire analysis.</li><li>Data cleaning and preparation.</li><li>Charts, graphs, and data visualization.</li><li>Statistical results interpretation.</li><li>Research methodology support.</li></ul>
          <h3>WHY CHOOSE ME?</h3>
          <ul className="research-gig-bullet-list"><li>Accurate and reproducible analysis.</li><li>Clear statistical reports.</li><li>Professional visualizations.</li><li>Confidential data handling.</li><li>Timely delivery.</li></ul>
          <p><Link href="/contact?project=Research%20data%20analysis%20support"><strong>CONTACT ME NOW</strong></Link> to discuss your dataset, research objectives, and analysis requirements!</p>
        </section>
        <section className="research-gig-content-section" aria-labelledby="data-analysis-packages-title"><h2 id="data-analysis-packages-title">Compare packages</h2><div className="research-compare-scroll"><table className="research-compare-table"><thead><tr><th>Feature</th>{packages.map((pkg) => <th key={pkg.name}>{pkg.name}<br /><strong>{pkg.price}</strong></th>)}</tr></thead><tbody><tr><th>Data type (survey, experiment, etc.)</th>{packages.map((pkg) => <td key={pkg.name}><strong>&#10003;</strong></td>)}</tr><tr><th>Software (SPSS, R, Python, etc.)</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.software === "check" ? <strong>&#10003;</strong> : "—"}</td>)}</tr><tr><th>Number of analyses/tests</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.rows}</td>)}</tr><tr><th>Visualizations and charts</th>{packages.map((pkg) => <td key={pkg.name}>YES</td>)}</tr><tr><th>Interpretation of results</th>{packages.map((pkg) => <td key={pkg.name}><strong>&#10003;</strong></td>)}</tr><tr><th>Final report (Word/PDF)</th>{packages.map((pkg) => <td key={pkg.name}><strong>&#10003;</strong></td>)}</tr><tr><th>Delivery time</th>{packages.map((pkg) => <td key={pkg.name}>{pkg.delivery}</td>)}</tr></tbody></table></div></section>
        <section className="research-gig-content-section research-faq" aria-labelledby="data-analysis-faq-title"><div className="research-faq-heading"><h2 id="data-analysis-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <DataAnalysisPackageSelector />
    </div>
  </main>;
}

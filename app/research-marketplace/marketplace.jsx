"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import "./research-marketplace.css";
import { CardShareButtons } from "./share-buttons";


const SHOWCASE_SLIDES = [
  { pill: "WILLIBABS / 01", top: "Great ideas", accent: "deserve great work.", caption: "Discuss the brief. Agree on the scope. Bring your project to life." },
  { pill: "WILLIBABS / 02", top: "Expert support", accent: "at every step.", caption: "Clear communication from the first message to the final delivery." },
  { pill: "WILLIBABS / 03", top: "Confidential. Professional.", accent: "On time.", caption: "Your documents and data handled with care, delivered when promised." },
];
const SHOWCASE_STEPS = ["Discuss", "Order", "Review"];

function ShowcaseBanner() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => setSlide((current) => (current + 1) % SHOWCASE_SLIDES.length), 4000);
    return () => clearInterval(timer);
  }, [paused]);
  const active = SHOWCASE_SLIDES[slide];
  return (
    <section className="research-showcase" aria-label="Willibabs showcase">
      <div className="research-showcase-intro">
        <p className="research-showcase-eyebrow">Experience Willibabs</p>
        <h2>Your next <span>opportunity</span> starts here.</h2>
        <p>Share your project brief. Work with experienced research and writing professionals. Connect with opportunity around the world.</p>
        <div className="research-showcase-actions"><a href="#gigs">Explore Services <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></a><Link href="/contact">Send a project request</Link></div>
      </div>
      <div className="research-showcase-stage">
        <div className="research-showcase-card">
          <span className="research-showcase-pill">{active.pill}</span>
          <div className="research-showcase-card-grid">
            <div>
              <h3>{active.top} <span>{active.accent}</span></h3>
              <p>{active.caption}</p>
            </div>
            <div className="research-showcase-steps" aria-hidden="true">
              {SHOWCASE_STEPS.map((step, index) => (
                <div key={step} className={`research-showcase-step${index === slide ? " active" : ""}${index < SHOWCASE_STEPS.length - 1 ? " linked" : ""}`}>
                  <span className="research-showcase-step-dot"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" fill="currentColor"/></svg></span>
                  <span className="research-showcase-step-label">{step}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="research-showcase-dots" role="tablist" aria-label="Showcase slides">
            {SHOWCASE_SLIDES.map((item, index) => <button key={item.pill} role="tab" aria-selected={slide === index} aria-label={`Show slide ${index + 1}`} onClick={() => setSlide(index)} />)}
          </div>
        </div>
        <div className="research-showcase-controls">
          <span>Willibabs in motion · 12 second showcase</span>
          <div>
            <button type="button" onClick={() => setPaused((value) => !value)}>{paused ? <>&#9654; Play</> : <>&#10073;&#10073; Pause</>}</button>
            <button type="button" onClick={() => { setSlide(0); setPaused(false); }}>&#8635; Replay</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function MarketplaceClient() {
  const FILTERS = [
    ["all", "All Categories"],
    ["research", "Research & Academic Writing"],
    ["writing", "Writing & Translation"],
    ["editing", "Editing & Proofreading"],
    ["citations", "Citations & Formatting"],
    ["journal", "Journal Submission Support"],
    ["data", "Data Analysis"],
    ["books", "Book Editing"],
    ["manuscript", "Manuscript Publishing"],
    ["resume", "Resume Writing"]
  ];
  const [filter, setFilter] = useState("all");
  const filterRef = useRef(null);

  useEffect(() => {
    const cat = new URLSearchParams(window.location.search).get("cat");
    if (cat && FILTERS.some(([key]) => key === cat)) setFilter(cat);
    if (window.location.hash === "#gigs") {
      if (!cat) setFilter("all");
      document.getElementById("gigs")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);
  const matches = (...cats) => filter === "all" || cats.includes(filter);
  const activeLabel = FILTERS.find(([key]) => key === filter)?.[1] || "All Categories";
  return (
    <main className="research-marketplace">
      <section className="research-marketplace-hero">
        <div>
          <p className="eyebrow">Research Services Marketplace</p>
          <h1>Professional research and writing you can trust.</h1>
          <p className="lead">Get thoughtful writing, editing, and document support for academic and professional work, with clear communication at every step.</p>
          <form className="research-marketplace-search" action="/contact">
            <label className="sr-only" htmlFor="research-service-search">Search research services</label>
            <input id="research-service-search" name="project" placeholder="What research or writing support do you need?" />
            <button type="submit" aria-label="Start a research service request">Search</button>
          </form>
          <nav className="research-marketplace-quick-links" aria-label="Popular research services">
            <a href="#research-writing">Academic writing</a><a href="#editing">Editing</a><a href="#citations">Citations</a><a href="#journal-support">Journal support</a>
          </nav>
          <div className="research-payments-card" aria-label="Accepted payment methods">
            <span className="research-payments-title">Payment methods</span>
            <div className="research-payments-options">
              <span className="research-payment-option"><img className="research-payoneer-logo" src="/payoneer-logo.png" alt="Payoneer" /> Payoneer</span>
              <span className="research-payments-divider" aria-hidden="true"></span>
              <span className="research-payment-option"><svg className="research-bank-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 9h20L12 3Zm-8 8h16v8H4v-8Zm2 2v4h3v-4H6Zm5.5 0v4h3v-4h-3Zm5.5 0v4h3v-4h-3Zm5.5 0v4h3v-4h-3Z" fill="currentColor"/></svg> Bank Transfer</span>
            </div>
            <span className="research-payments-note">International and local payment options</span>
          </div>
        </div>
        <aside className="research-marketplace-promise">
          <h2>Support you can work with</h2>
          <ul><li>Clear scope and communication</li><li>Careful, human-led review</li><li>Confidential project handling</li><li>Timelines agreed in advance</li><li>International client collaboration</li></ul>
        </aside>
      </section>
      <nav className="research-marketplace-category-nav" aria-label="Research service categories">
        <a href="#editing">Writing &amp; Translation</a>
        <a href="#research-writing">Research &amp; Academic Services</a>
        <a href="/services">Business &amp; Consulting Services</a>
        <a href="/services">AI &amp; Data Services</a>
      </nav>
      <section id="research-marketplace-categories" className="research-marketplace-categories" aria-labelledby="research-categories-title">
        <h2 id="research-categories-title">Explore research services</h2>
        <div>{[
          ["Research writing","research-writing","#4f46e5",<svg viewBox="0 0 24 24"><path d="M4 20l1.2-4.2L16.6 4.4a2.2 2.2 0 0 1 3.1 3.1L8.3 18.9 4 20z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/></svg>],
          ["Editing & proofreading","editing","#059669",<svg viewBox="0 0 24 24"><path d="M4 12.5 9.5 18 20 6.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>],
          ["Citations & references","citations","#d97706",<svg viewBox="0 0 24 24"><path d="M8 6C5.8 7.2 4.5 9.6 4.5 12.5V18h5v-5H6.8c.2-1.9 1.4-3.4 3-4.2L8 6zm9.5 0c-2.2 1.2-3.5 3.6-3.5 6.5V18h5v-5h-2.7c.2-1.9 1.4-3.4 3-4.2L17.5 6z" fill="currentColor"/></svg>],
          ["Journal formatting","journal-support","#0d9488",<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="1.7"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>],
          ["Literature reviews","research-writing","#7c3aed",<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" strokeWidth="1.8"/><path d="M15 15l5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>],
          ["Reports & documents","research-writing","#2563eb",<svg viewBox="0 0 24 24"><path d="M7 3h7l4 4v14H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/><path d="M13.5 3v4.5H18M9 12h6M9 15.5h6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>],
          ["Submission checks","journal-support","#e11d48",<svg viewBox="0 0 24 24"><path d="M21 3 3 10.8l6.8 2.2m0 0L12 19.8 21 3zm-11.2 10L21 3" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>]
        ].map(([label,id,color,icon])=><a href={`#${id}`} key={label} style={{"--cat":color}}><span aria-hidden="true">{icon}</span><strong>{label}</strong></a>)}</div>
      </section>
      <section id="gigs" className="research-marketplace-featured" aria-labelledby="research-featured-title">
        <h2 id="research-featured-title">Best of Willibabs Digital Solutions</h2>
        <p>Discover trusted research and academic support from our experienced team.</p>
      </section>
      <section className="research-marketplace-filters" aria-label="Browse research service categories">
        <details className="research-category-filter" ref={filterRef}>
          <summary>{activeLabel} <svg className="research-filter-chevron" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6.2 8 10.2 12 6.2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></summary>
          <div>
            {FILTERS.map(([key, label]) => (
              <button key={key} type="button" className={key === filter ? "active" : ""} onClick={() => { setFilter(key); filterRef.current?.removeAttribute("open"); }}>{label}</button>
            ))}
          </div>
        </details>
      </section>
      <p className="research-swipe-hint" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none"><path d="M1.5 8h11M9 4.5 12.7 8 9 11.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.5 8h.01" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"/></svg>Swipe left to explore more gigs</p>
      <section className="research-gigs" hidden={!matches("journal","research","citations")} aria-label="Research service gig">
        <article className="research-gig-card" data-category="journal" hidden={!matches("journal")}>
          <Link className="research-gig-cover" href="/research-marketplace/gigs/article-submission-support" aria-label="View research article and journal submission support gig"><img src="/research-gig-image.png" alt="Research article and Google Scholar publication support gig artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Research &amp; Academic Services</span></div>
            <h3><Link href="/research-marketplace/gigs/article-submission-support">I will write and publish article in Google Scholar indexed journal</Link></h3>
            <CardShareButtons path="/research-marketplace/gigs/article-submission-support" title="I will write and publish article in Google Scholar indexed journal" />
            <p>Manuscript development, editing, journal research, formatting, and submission preparation based on your research.</p>
            <div className="research-gig-tags"><span>Research writing</span><span>Editing</span><span>Journal support</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$50</strong></span><Link href="/research-marketplace/gigs/article-submission-support">View gig <span aria-hidden="true">→</span></Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="journal" hidden={!matches("journal")}>
          <Link className="research-gig-cover" href="/research-marketplace/gigs/scopus-publication" aria-label="View Scopus and Web of Science publication gig"><img src="/research-gig-image-2.png" alt="Scopus, Web of Science, and academic publication service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Research &amp; Academic Services</span></div>
            <h3><Link href="/research-marketplace/gigs/scopus-publication">I will write and publish your article in Scopus or Web of Science journals</Link></h3>
            <CardShareButtons path="/research-marketplace/gigs/scopus-publication" title="I will write and publish your article in Scopus or Web of Science journals" />
            <p>Academic writing, article submission, and publication support across multiple research fields.</p>
            <div className="research-gig-tags"><span>Scopus</span><span>Web of Science</span><span>Academic writing</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$200</strong></span><Link href="/research-marketplace/gigs/scopus-publication">View gig →</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="research" hidden={!matches("research")}>
          <Link className="research-gig-cover" href="/research-marketplace/gigs/google-scholar-research-articles" aria-label="View Google Scholar research articles gig"><img src="/research-gig-image-3.png" alt="Google Scholar research article publication service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Research &amp; Academic Services</span></div>
            <h3><Link href="/research-marketplace/gigs/google-scholar-research-articles">I will write and publish research articles in Google Scholar Indexed Journals</Link></h3>
            <CardShareButtons path="/research-marketplace/gigs/google-scholar-research-articles" title="I will write and publish research articles in Google Scholar Indexed Journals" />
            <p>Research article writing, editing, journal selection, and publication support.</p>
            <div className="research-gig-tags"><span>Google Scholar</span><span>Research articles</span><span>Journal support</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$80</strong></span><Link href="/research-marketplace/gigs/google-scholar-research-articles">View gig →</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="citations" hidden={!matches("citations")}>
          <Link className="research-gig-cover" href="/research-marketplace/gigs/research-visibility" aria-label="View research visibility and citation readiness gig"><img src="/research-gig-image-4.png" alt="Research visibility and citation readiness service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Research &amp; Academic Services</span></div>
            <h3><Link href="/research-marketplace/gigs/research-visibility">I will improve your research visibility and citation readiness</Link></h3>
            <CardShareButtons path="/research-marketplace/gigs/research-visibility" title="I will improve your research visibility and citation readiness" />
            <p>Ethical support for discoverability, citation practices, profile readiness, and journal preparation.</p>
            <div className="research-gig-tags"><span>Research visibility</span><span>Citation readiness</span><span>Profile support</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$50</strong></span><Link href="/research-marketplace/gigs/research-visibility">View gig →</Link></div>
          </div>
        </article>
      </section>
      <section className="research-gigs research-gigs-following" hidden={!matches("research","editing","books","data")} aria-label="More research service gigs">
        <article className="research-gig-card" data-category="research" hidden={!matches("research")}>
          <Link className="research-gig-cover" href="/research-marketplace/gigs/peer-reviewed-research-articles" aria-label="View peer-reviewed research article writing and editing gig"><img src="/research-gig-image-5.png" alt="Professional research article writing and publication support artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Research &amp; Academic Services</span></div>
            <h3><Link href="/research-marketplace/gigs/peer-reviewed-research-articles">I will write and edit research articles for peer-reviewed journals</Link></h3>
            <CardShareButtons path="/research-marketplace/gigs/peer-reviewed-research-articles" title="I will write and edit research articles for peer-reviewed journals" />
            <p>Research writing, academic editing, journal selection, manuscript formatting, and submission support.</p>
            <div className="research-gig-tags"><span>Research writing</span><span>Academic editing</span><span>Journal support</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$100</strong></span><Link href="/research-marketplace/gigs/peer-reviewed-research-articles">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="research" hidden={!matches("research")}>
          <Link className="research-gig-cover" href="/research-marketplace/gigs/google-scholar-researchgate-profiles" aria-label="View Google Scholar and ResearchGate profile optimisation gig"><img src="/research-gig-image-6.jpeg" alt="Google Scholar and ResearchGate research visibility service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Research &amp; Academic Services</span></div>
            <h3><Link href="/research-marketplace/gigs/google-scholar-researchgate-profiles">I will optimize your Google Scholar and ResearchGate profiles for research visibility</Link></h3>
            <CardShareButtons path="/research-marketplace/gigs/google-scholar-researchgate-profiles" title="I will optimize your Google Scholar and ResearchGate profiles for research visibility" />
            <p>Ethical profile optimisation, publication organisation, metadata verification, and research visibility support.</p>
            <div className="research-gig-tags"><span>Google Scholar</span><span>ResearchGate</span><span>Profile support</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$50</strong></span><Link href="/research-marketplace/gigs/google-scholar-researchgate-profiles">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="editing" hidden={!matches("editing","books")}>
          <Link className="research-gig-cover" href="/research-marketplace/gigs/editing-proofreading" aria-label="View professional editing and proofreading gig"><img src="/research-gig-image-7.png" alt="Professional editing and proofreading service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Writing &amp; Translation</span></div>
            <h3><Link href="/research-marketplace/gigs/editing-proofreading">I will proofread and edit your documents for grammar and clarity</Link></h3>
            <CardShareButtons path="/research-marketplace/gigs/editing-proofreading" title="I will proofread and edit your documents for grammar and clarity" />
            <p>Careful editing and proofreading to improve clarity, readability, consistency, and professional presentation.</p>
            <div className="research-gig-tags"><span>Proofreading</span><span>Editing</span><span>Document review</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$20</strong></span><Link href="/research-marketplace/gigs/editing-proofreading">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="research" hidden={!matches("research","data")}>
          <Link className="research-gig-cover" href="/research-marketplace/gigs/academic-consulting" aria-label="View professional academic consulting gig"><img src="/research-gig-image-8.png" alt="Professional academic consulting service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Research &amp; Academic Services</span></div>
            <h3><Link href="/research-marketplace/gigs/academic-consulting">I will provide professional academic consulting research support services</Link></h3>
            <CardShareButtons path="/research-marketplace/gigs/academic-consulting" title="I will provide professional academic consulting research support services" />
            <p>Tailored support for research projects, proposals, literature reviews, methodology, and academic writing.</p>
            <div className="research-gig-tags"><span>Academic consulting</span><span>Research support</span><span>Methodology</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$25</strong></span><Link href="/research-marketplace/gigs/academic-consulting">View gig</Link></div>
          </div>
        </article>
      </section>
      <section className="research-gigs research-gigs-following" hidden={!matches("research","data","journal","citations","manuscript","books")} aria-label="Additional research service gigs">
        <article className="research-gig-card" data-category="research" hidden={!matches("research","manuscript")}>
          <Link className="research-gig-cover" href="/research-marketplace/gigs/thesis-research-support" aria-label="View professional thesis research support gig"><img src="/research-gig-image-9.png" alt="Professional thesis writing assistance and research support artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Research &amp; Academic Services</span></div>
            <h3><Link href="/research-marketplace/gigs/thesis-research-support">I will provide professional thesis writing assistance, editing and proofreading</Link></h3>
            <CardShareButtons path="/research-marketplace/gigs/thesis-research-support" title="I will provide professional thesis writing assistance, editing and proofreading" />
            <p>Ethical guidance for thesis structure, academic editing, research development, referencing, and formatting.</p>
            <div className="research-gig-tags"><span>Thesis support</span><span>Academic editing</span><span>Research guidance</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$30</strong></span><Link href="/research-marketplace/gigs/thesis-research-support">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="research" hidden={!matches("research","data")}>
          <Link className="research-gig-cover" href="/research-marketplace/gigs/scientific-research-paper" aria-label="View scientific research paper writing and editing gig"><img src="/research-gig-image-10.png" alt="Scientific research paper writing and editing service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Research &amp; Academic Services</span></div>
            <h3><Link href="/research-marketplace/gigs/scientific-research-paper">I will write and edit your scientific research paper</Link></h3>
            <CardShareButtons path="/research-marketplace/gigs/scientific-research-paper" title="I will write and edit your scientific research paper" />
            <p>Scientific manuscript development, academic editing, formatting, literature review support, and referencing.</p>
            <div className="research-gig-tags"><span>Scientific writing</span><span>Academic editing</span><span>Formatting</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$25</strong></span><Link href="/research-marketplace/gigs/scientific-research-paper">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="journal" hidden={!matches("journal","manuscript")}>
          <Link className="research-gig-cover" href="/research-marketplace/gigs/springer-nature-manuscript" aria-label="View Springer Nature manuscript support gig"><img src="/research-gig-image-11.png" alt="Springer Nature manuscript writing and formatting support artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Research &amp; Academic Services</span></div>
            <h3><Link href="/research-marketplace/gigs/springer-nature-manuscript">I will assist with Springer Nature manuscript writing</Link></h3>
            <CardShareButtons path="/research-marketplace/gigs/springer-nature-manuscript" title="I will assist with Springer Nature manuscript writing" />
            <p>Manuscript editing, journal selection research, formatting, and submission preparation for Springer Nature journals.</p>
            <div className="research-gig-tags"><span>Springer Nature</span><span>Manuscript editing</span><span>Journal support</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$70</strong></span><Link href="/research-marketplace/gigs/springer-nature-manuscript">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="citations" hidden={!matches("citations","manuscript","books")}>
          <Link className="research-gig-cover" href="/research-marketplace/gigs/academic-manuscript-formatting" aria-label="View academic manuscript writing and formatting gig"><img src="/research-gig-image-12.png" alt="Academic research manuscript writing and formatting service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Research &amp; Academic Services</span></div>
            <h3><Link href="/research-marketplace/gigs/academic-manuscript-formatting">I will write and format your academic research manuscript</Link></h3>
            <CardShareButtons path="/research-marketplace/gigs/academic-manuscript-formatting" title="I will write and format your academic research manuscript" />
            <p>Academic manuscript writing support, editing, literature review development, formatting, and referencing.</p>
            <div className="research-gig-tags"><span>Manuscript writing</span><span>Journal formatting</span><span>Referencing</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$40</strong></span><Link href="/research-marketplace/gigs/academic-manuscript-formatting">View gig</Link></div>
          </div>
        </article>
      </section>
      <section className="research-gigs research-gigs-following research-gigs-third-row" hidden={!matches("writing","citations","journal","manuscript","research","books")} aria-label="Additional research service gigs">
        <article className="research-gig-card" data-category="writing" hidden={!matches("writing")}>
          <Link className="research-gig-cover research-gig-cover-full" href="/research-marketplace/gigs/grant-writing" aria-label="View grant writing and grant proposal support gig"><img src="/research-gig-image-13.png" alt="Grant writing, grant research, and grant application service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Business &amp; Consulting Services</span></div>
            <h3><Link href="/research-marketplace/gigs/grant-writing">I will do grant writing, grant proposals, grant research, and grant application</Link></h3>
            <CardShareButtons path="/research-marketplace/gigs/grant-writing" title="I will do grant writing, grant proposals, grant research, and grant application" />
            <p>Tailored grant research, proposal development, application support, budget preparation, and funder-alignment guidance.</p>
            <div className="research-gig-tags"><span>Grant writing</span><span>Grant research</span><span>Funding support</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$30</strong></span><Link href="/research-marketplace/gigs/grant-writing">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="citations" hidden={!matches("citations")}>
          <Link className="research-gig-cover research-gig-cover-full" href="/research-marketplace/gigs/scholar-visibility-strategy" aria-label="View Google Scholar research visibility strategy gig"><img src="/research-gig-image-14.png" alt="Google Scholar research visibility and profile strategy service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Research &amp; Academic Services</span></div>
            <h3><Link href="/research-marketplace/gigs/scholar-visibility-strategy">I will improve your Google Scholar research visibility and profile readiness</Link></h3>
            <CardShareButtons path="/research-marketplace/gigs/scholar-visibility-strategy" title="I will improve your Google Scholar research visibility and profile readiness" />
            <p>Ethical support for profile accuracy, publication discoverability, research dissemination, and impact reporting.</p>
            <div className="research-gig-tags"><span>Google Scholar</span><span>Research visibility</span><span>Impact strategy</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$300</strong></span><Link href="/research-marketplace/gigs/scholar-visibility-strategy">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="journal" hidden={!matches("journal")}>
          <Link className="research-gig-cover research-gig-cover-full" href="/research-marketplace/gigs/journal-reviewer-applications" aria-label="View journal reviewer application support gig"><img src="/research-gig-image-15.png" alt="Journal reviewer profile and application support artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Research &amp; Academic Services</span></div>
            <h3><Link href="/research-marketplace/gigs/journal-reviewer-applications">I will prepare your academic reviewer profile and journal reviewer applications</Link></h3>
            <CardShareButtons path="/research-marketplace/gigs/journal-reviewer-applications" title="I will prepare your academic reviewer profile and journal reviewer applications" />
            <p>Reviewer profile optimisation, publisher-specific application guidance, and journal-matching research.</p>
            <div className="research-gig-tags"><span>Reviewer profile</span><span>Journal applications</span><span>Academic CV</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$150</strong></span><Link href="/research-marketplace/gigs/journal-reviewer-applications">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="journal" hidden={!matches("journal","manuscript")}>
          <Link className="research-gig-cover research-gig-cover-full" href="/research-marketplace/gigs/google-scholar-journal-support" aria-label="View Google Scholar journal publication support gig"><img src="/research-gig-image-16.png" alt="Google Scholar journal publication support service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Research &amp; Academic Services</span></div>
            <h3><Link href="/research-marketplace/gigs/google-scholar-journal-support">I will provide Google Scholar journal publication support</Link></h3>
            <CardShareButtons path="/research-marketplace/gigs/google-scholar-journal-support" title="I will provide Google Scholar journal publication support" />
            <p>Research paper editing, journal selection research, academic referencing, and submission preparation support.</p>
            <div className="research-gig-tags"><span>Google Scholar</span><span>Journal support</span><span>Manuscript preparation</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$100</strong></span><Link href="/research-marketplace/gigs/google-scholar-journal-support">View gig</Link></div>
          </div>
        </article>
</section>
      <section className="research-gigs research-gigs-following" hidden={!matches("citations","research","writing","books","resume")} aria-label="Additional research service gigs">
        <article className="research-gig-card" data-category="citations" hidden={!matches("citations")}>
          <Link className="research-gig-cover" href="/research-marketplace/gigs/apa7-citations-formatting" aria-label="View APA 7 citations, references, and formatting gig"><img src="/research-gig-image-17.jpg" alt="APA 7 citations, references, and formatting service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Research &amp; Academic Services</span></div>
            <h3><Link href="/research-marketplace/gigs/apa7-citations-formatting">I will fix APA 7 citations, references, and formatting</Link></h3>
            <CardShareButtons path="/research-marketplace/gigs/apa7-citations-formatting" title="I will fix APA 7 citations, references, and formatting" />
            <p>APA 7th Edition paper formatting, in-text citation correction, reference list formatting, and academic document presentation.</p>
            <div className="research-gig-tags"><span>APA 7 formatting</span><span>Citations</span><span>References</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$10</strong></span><Link href="/research-marketplace/gigs/apa7-citations-formatting">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="research" hidden={!matches("research")}>
          <Link className="research-gig-cover" href="/research-marketplace/gigs/medical-research-writing" aria-label="View medical articles, research papers, and nursing writing gig"><img src="/research-gig-image-19.png" alt="Medical articles, research papers, and nursing content writing service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Research &amp; Academic Services</span></div>
            <h3><Link href="/research-marketplace/gigs/medical-research-writing">I will write medical articles, research papers, reviews, scientific and nursing research papers</Link></h3>
            <CardShareButtons path="/research-marketplace/gigs/medical-research-writing" title="I will write medical articles, research papers, reviews, scientific and nursing research papers" />
            <p>Medical article writing, scientific research papers, review articles, and nursing research content — well-researched and properly referenced.</p>
            <div className="research-gig-tags"><span>Medical writing</span><span>Nursing research</span><span>Scientific papers</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$10</strong></span><Link href="/research-marketplace/gigs/medical-research-writing">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="writing" hidden={!matches("writing","books")}>
          <Link className="research-gig-cover" href="/research-marketplace/gigs/medical-writing-book-editing" aria-label="View medical writing, book editing, and ebook interior design gig"><img src="/research-gig-image-20.png" alt="Medical writing, book editing, and publishing services artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Research &amp; Academic Services</span></div>
            <h3><Link href="/research-marketplace/gigs/medical-writing-book-editing">I will write medical content, edit books, and design ebook interiors</Link></h3>
            <CardShareButtons path="/research-marketplace/gigs/medical-writing-book-editing" title="I will write medical content, edit books, and design ebook interiors" />
            <p>Medical and nursing content writing, book editing, proofreading, ebook writing, and professional book interior design and formatting.</p>
            <div className="research-gig-tags"><span>Medical writing</span><span>Book editing</span><span>Ebook interiors</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$20</strong></span><Link href="/research-marketplace/gigs/medical-writing-book-editing">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="resume" hidden={!matches("resume","writing")}>
          <Link className="research-gig-cover" href="/research-marketplace/gigs/resume-writing" aria-label="View professional resume writing, cover letter, and LinkedIn optimization gig"><img src="/research-gig-image-21.png" alt="Professional resume writing, cover letter, and LinkedIn optimization service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Career &amp; Professional Services</span></div>
            <h3><Link href="/research-marketplace/gigs/resume-writing">I will write professional resumes, cover letters and optimize LinkedIn</Link></h3>
            <CardShareButtons path="/research-marketplace/gigs/resume-writing" title="I will write professional resumes, cover letters and optimize LinkedIn" />
            <p>ATS-friendly resume and CV writing, customized cover letters, LinkedIn profile optimization, and career document formatting.</p>
            <div className="research-gig-tags"><span>Resume writing</span><span>Cover letters</span><span>LinkedIn</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$20</strong></span><Link href="/research-marketplace/gigs/resume-writing">View gig</Link></div>
          </div>
        </article>
      </section>
      <section className="research-gigs research-gigs-following" hidden={!matches("editing","books","data","journal","manuscript","research")} aria-label="Additional writing, editing, data analysis, and publication gigs">
        <article className="research-gig-card" data-category="research" hidden={!matches("research")}>
          <Link className="research-gig-cover" href="/research-marketplace/gigs/ieee-membership-application" aria-label="View IEEE senior membership application support gig"><img src="/research-gig-image-25.jpg" alt="IEEE membership and senior membership application support for EB1A and O1 service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Research &amp; Academic Services</span></div>
            <h3><Link href="/research-marketplace/gigs/ieee-membership-application">I will help you apply for IEEE senior membership for EB1A and O1</Link></h3>
            <CardShareButtons path="/research-marketplace/gigs/ieee-membership-application" title="I will help you apply for IEEE senior membership for EB1A and O1" />
            <p>IEEE membership application assistance, senior membership eligibility assessment, and documentation support.</p>
            <div className="research-gig-tags"><span>IEEE membership</span><span>EB1A</span><span>O1 support</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$50</strong></span><Link href="/research-marketplace/gigs/ieee-membership-application">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="journal" hidden={!matches("journal","manuscript")}>
          <Link className="research-gig-cover" href="/research-marketplace/gigs/ieee-research-article" aria-label="View IEEE research article writing, editing and publication support gig"><img src="/research-gig-image-24.jpg" alt="IEEE research article writing, editing and publication support service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Journal Submission Support</span></div>
            <h3><Link href="/research-marketplace/gigs/ieee-research-article">I will edit and publish, add you as authors in ieee published article</Link></h3>
            <CardShareButtons path="/research-marketplace/gigs/ieee-research-article" title="I will edit and publish, add you as authors in ieee published article" />
            <p>Professional IEEE manuscript development, editing, formatting, and publication support for journals and conferences.</p>
            <div className="research-gig-tags"><span>IEEE formatting</span><span>Publication support</span><span>Manuscript editing</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$100</strong></span><Link href="/research-marketplace/gigs/ieee-research-article">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="data" hidden={!matches("data")}>
          <Link className="research-gig-cover" href="/research-marketplace/gigs/research-data-analysis" aria-label="View research data analysis using SPSS, Excel, Python or R gig"><img src="/research-gig-image-23.png" alt="Research data analysis using SPSS, Excel, Python and R service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Data Analysis</span></div>
            <h3><Link href="/research-marketplace/gigs/research-data-analysis">I will analyze research data using SPSS, Excel, Python or R</Link></h3>
            <CardShareButtons path="/research-marketplace/gigs/research-data-analysis" title="I will analyze research data using SPSS, Excel, Python or R" />
            <p>Accurate statistical analysis, visualization, and interpretation of research data using SPSS, Excel, Python, and R.</p>
            <div className="research-gig-tags"><span>SPSS</span><span>Excel</span><span>Python &amp; R</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$50</strong></span><Link href="/research-marketplace/gigs/research-data-analysis">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="editing" hidden={!matches("editing","books")}>
          <Link className="research-gig-cover" href="/research-marketplace/gigs/christian-book-editing" aria-label="View Christian book editing and proofreading gig"><img src="/research-gig-image-22.png" alt="Christian book editing and proofreading service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Research &amp; Academic Services</span></div>
            <h3><Link href="/research-marketplace/gigs/christian-book-editing">I will edit and proofread your Christian book or manuscript</Link></h3>
            <CardShareButtons path="/research-marketplace/gigs/christian-book-editing" title="I will edit and proofread your Christian book or manuscript" />
            <p>Careful editing and proofreading for Christian books, devotionals, Bible studies, prayer journals, and faith-based manuscripts.</p>
            <div className="research-gig-tags"><span>Christian books</span><span>Proofreading</span><span>Copy editing</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$50</strong></span><Link href="/research-marketplace/gigs/christian-book-editing">View gig</Link></div>
          </div>
        </article>
      </section>
      <ShowcaseBanner />
      <section className="research-paths" aria-labelledby="research-paths-title">
        <p className="research-paths-eyebrow">Work with Willibabs</p>
        <h2 id="research-paths-title">Choose How to Work With Us</h2>
        <p className="research-paths-sub">Two options. Same trusted team. Your choice.</p>
        <div className="research-paths-grid">
          <article className="research-path-card">
            <span className="research-path-pill">Ready-made packages</span>
            <h3>Marketplace Gigs</h3>
            <p className="research-path-lead">Browse fixed-price service packages.</p>
            <ul><li>Clear fixed pricing</li><li>Defined delivery times</li><li>Order in minutes</li><li>Ideal for standard projects</li></ul>
            <a className="research-path-button outline" href="#gigs">Browse the marketplace</a>
          </article>
          <article className="research-path-card featured">
            <span className="research-path-pill accent">Custom projects</span>
            <h3>Custom Project Request</h3>
            <p className="research-path-lead">Work directly with the team on a tailored scope.</p>
            <ul><li>Tailored scope and quote</li><li>Direct communication with the team</li><li>Large and complex projects welcome</li><li>Ideal for theses, publications, important deadlines</li></ul>
            <Link className="research-path-button solid" href="/contact">Send a project request</Link>
          </article>
        </div>
      </section>

      <section className="research-hiring" aria-labelledby="research-hiring-title">
        <div className="research-hiring-copy">
          <span className="research-hiring-eyebrow">Custom projects</span>
          <h2 id="research-hiring-title">Project Hiring on <em>Willibabs</em></h2>
          <p className="research-hiring-lead">Share your project. Receive a tailored proposal. Hire with confidence.</p>
          <p className="research-hiring-sub">Describe your research or writing project once — the Willibabs team reviews your requirements, documents, and deadline, then replies with a clear scope, timeline, and quote.</p>
          <div className="research-hiring-actions">
            <Link className="research-hiring-button solid" href="/contact">Start a project request <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></Link>
            <a className="research-hiring-button outline" href="#gigs">Explore the marketplace</a>
          </div>
          <div className="research-hiring-features">
            <div><strong>Share easily</strong><span>Describe what you need, attach your documents, set your timeline.</span></div>
            <div><strong>Get a tailored proposal</strong><span>Receive a clear scope, quote, and delivery plan from the team.</span></div>
            <div><strong>Hire with confidence</strong><span>Review everything before work begins — no surprises.</span></div>
          </div>
        </div>
        <div className="research-hiring-visual" aria-hidden="true">
          <div className="research-hiring-mock request">
            <div className="research-hiring-mock-bar"><span className="research-hiring-mock-logo">W.</span><span>Project request</span><i /><i /><i /></div>
            <div className="research-hiring-mock-body">
              <div className="research-hiring-mock-row wide" />
              <div className="research-hiring-mock-row" />
              <div className="research-hiring-mock-row short" />
              <div className="research-hiring-mock-file"><svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" fill="none" stroke="currentColor" strokeWidth="1.6"/><path d="M14 3v5h5" fill="none" stroke="currentColor" strokeWidth="1.6"/></svg>chapter-one-draft.docx</div>
              <div className="research-hiring-mock-send">Send project request</div>
            </div>
          </div>
          <div className="research-hiring-mock proposal">
            <div className="research-hiring-mock-bar"><span className="research-hiring-mock-logo">W.</span><span>Your tailored proposal</span></div>
            <div className="research-hiring-mock-body">
              <div className="research-hiring-mock-price">$450 <span>· delivered in 10 days</span></div>
              <div className="research-hiring-mock-check">Full manuscript edit and formatting</div>
              <div className="research-hiring-mock-check">Journal-ready references and citations</div>
              <div className="research-hiring-mock-check">One revision round included</div>
              <div className="research-hiring-mock-accept">Accept proposal</div>
            </div>
          </div>
        </div>
      </section>

      <section className="research-final-cta" aria-labelledby="research-final-cta-title">
        <span className="research-final-cta-pill">Get started today</span>
        <h2 id="research-final-cta-title">Ready to move your <em>research</em> forward?</h2>
        <p>Tell us what you are working on — the Willibabs team will review your requirements and reply with a clear scope, timeline, and quote, usually within 24 hours.</p>
        <div className="research-final-cta-actions">
          <a className="research-final-cta-button solid" href="#gigs">Explore services <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></a>
          <Link className="research-final-cta-button ghost" href="/contact">Start a project request</Link>
        </div>
      </section>
    </main>
  );
}

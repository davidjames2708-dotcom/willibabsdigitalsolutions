"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import "../research-marketplace/research-marketplace.css";
import { CardShareButtons } from "../research-marketplace/share-buttons";
import "./tech-marketplace.css";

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
        <p>Share your project brief. Work with experienced developers and technology professionals. Connect with opportunity around the world.</p>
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
    ["websites", "Website Development"],
    ["webapps", "Web Apps & Dashboards"],
    ["software", "Custom Software"],
    ["fintech", "Fintech Solutions"],
    ["automation", "AI & Automation"],
    ["mobile", "Mobile App Development"],
    ["uiux", "UI/UX Design"]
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
          <p className="eyebrow">Programming &amp; Tech Marketplace</p>
          <h1>Websites, software, and automation built to professional standards.</h1>
          <p className="lead">Get conversion-focused websites, custom software, fintech solutions, and AI automation — with clear communication at every step.</p>
          <form className="research-marketplace-search" action="/contact">
            <label className="sr-only" htmlFor="tech-service-search">Search tech services</label>
            <input id="tech-service-search" name="project" placeholder="What do you want to build?" />
            <button type="submit" aria-label="Start a tech service request">Search</button>
          </form>
          <nav className="research-marketplace-quick-links" aria-label="Popular tech services">
            <a href="#gigs">Web development</a><a href="#gigs">Web apps</a><a href="#gigs">Fintech</a><a href="#gigs">AI automation</a>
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
      <nav className="research-marketplace-category-nav" aria-label="Tech service categories">
        <a href="#gigs">Website Development</a>
        <a href="#gigs">Web Apps &amp; Dashboards</a>
        <a href="#gigs">Fintech Solutions</a>
        <a href="#gigs">AI &amp; Automation</a>
      </nav>
      <section id="tech-marketplace-categories" className="research-marketplace-categories" aria-labelledby="tech-categories-title">
        <h2 id="tech-categories-title">Explore tech services</h2>
        <div>{[
          ["Business websites","gigs","#4f46e5",<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.7"/><path d="M8 21h8M12 18v3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>],
          ["Web apps & dashboards","gigs","#059669",<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.7"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.7"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.7"/><rect x="14" y="14" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.7"/></svg>],
          ["Custom software","gigs","#d97706",<svg viewBox="0 0 24 24"><path d="M8 6 3 12l5 6M16 6l5 6-5 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>],
          ["Fintech solutions","gigs","#0d9488",<svg viewBox="0 0 24 24"><path d="M12 3 2 9h20L12 3Zm-8 8h16v8H4v-8Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/></svg>],
          ["AI automation","gigs","#7c3aed",<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.7"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>],
          ["E-commerce stores","gigs","#2563eb",<svg viewBox="0 0 24 24"><path d="M4 5h2l2.4 11h9.2l2-8H7.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/><circle cx="10" cy="20" r="1.4" fill="currentColor"/><circle cx="17" cy="20" r="1.4" fill="currentColor"/></svg>],
          ["Maintenance & support","gigs","#e11d48",<svg viewBox="0 0 24 24"><path d="M14.5 6.5a4 4 0 0 0-5.6 5L4 16.4V20h3.6l4.9-4.9a4 4 0 0 0 5-5.6l-2.7 2.7-2.5-.7-.7-2.5z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/></svg>]
        ].map(([label,id,color,icon])=><a href={`#${id}`} key={label} style={{"--cat":color}}><span aria-hidden="true">{icon}</span><strong>{label}</strong></a>)}</div>
      </section>
      <section id="gigs" className="research-marketplace-featured" aria-labelledby="tech-featured-title">
        <h2 id="tech-featured-title">Programming &amp; tech gigs</h2>
        <p>Fixed-price service packages from the Willibabs development team.</p>
      </section>
      <section className="research-marketplace-filters" aria-label="Browse tech service categories">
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
      <section className="research-gigs" hidden={!matches("mobile","websites","uiux")} aria-label="Tech service gigs">
        <article className="research-gig-card" data-category="mobile" hidden={!matches("mobile")}>
          <Link className="research-gig-cover" href="/tech-marketplace/gigs/mobile-app-development" aria-label="View professional mobile app development gig"><img src="/tech-gig-image-1.png" alt="Professional mobile app development service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>App Development</span></div>
            <h3><Link href="/tech-marketplace/gigs/mobile-app-development">I will develop a professional mobile app for your business</Link></h3>
            <CardShareButtons path="/tech-marketplace/gigs/mobile-app-development" title="I will develop a professional mobile app for your business" />
            <p>Custom Android and iOS app development, cross-platform applications, UI/UX design, backend integration, and ongoing support.</p>
            <div className="research-gig-tags"><span>Android</span><span>iOS</span><span>Cross-platform</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$300</strong></span><Link href="/tech-marketplace/gigs/mobile-app-development">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="websites" hidden={!matches("websites")}>
          <Link className="research-gig-cover" href="/tech-marketplace/gigs/website-design-development" aria-label="View professional website design and development gig"><img src="/tech-gig-image-2.png" alt="Professional website design and development service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Website Development</span></div>
            <h3><Link href="/tech-marketplace/gigs/website-design-development">I will design and develop a professional website for your business</Link></h3>
            <CardShareButtons path="/tech-marketplace/gigs/website-design-development" title="I will design and develop a professional website for your business" />
            <p>Modern, responsive business websites, ecommerce stores, landing pages, and WordPress development tailored to your goals.</p>
            <div className="research-gig-tags"><span>WordPress</span><span>Ecommerce</span><span>Responsive</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$150</strong></span><Link href="/tech-marketplace/gigs/website-design-development">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="uiux" hidden={!matches("uiux")}>
          <Link className="research-gig-cover" href="/tech-marketplace/gigs/mobile-app-uiux-design" aria-label="View modern mobile app UI/UX design gig"><img src="/tech-gig-image-4.png" alt="Modern mobile app UI/UX design service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>UI/UX Design</span></div>
            <h3><Link href="/tech-marketplace/gigs/mobile-app-uiux-design">I will design a modern mobile app UI/UX in Figma</Link></h3>
            <CardShareButtons path="/tech-marketplace/gigs/mobile-app-uiux-design" title="I will design a modern mobile app UI/UX in Figma" />
            <p>Wireframes, high-fidelity screens, and clickable Figma prototypes — clean, modern, developer-ready app designs.</p>
            <div className="research-gig-tags"><span>Figma</span><span>Prototype</span><span>Wireframes</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$100</strong></span><Link href="/tech-marketplace/gigs/mobile-app-uiux-design">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="websites" hidden={!matches("websites")}>
          <Link className="research-gig-cover" href="/tech-marketplace/gigs/online-learning-lms-website" aria-label="View online learning and LMS website development gig"><img src="/tech-gig-image-5.png" alt="Online learning and LMS website development service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Website Development</span></div>
            <h3><Link href="/tech-marketplace/gigs/online-learning-lms-website">I will develop an online learning and LMS website</Link></h3>
            <CardShareButtons path="/tech-marketplace/gigs/online-learning-lms-website" title="I will develop an online learning and LMS website" />
            <p>Course platforms, student management, progress tracking, and certification features — scoped clearly, delivered responsively.</p>
            <div className="research-gig-tags"><span>LMS</span><span>E-Learning</span><span>Courses</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$3,000</strong></span><Link href="/tech-marketplace/gigs/online-learning-lms-website">View gig</Link></div>
          </div>
        </article>
      </section>
      <section className="research-gigs research-gigs-following" hidden={!matches("websites","software")} aria-label="More tech service gigs">
        <article className="research-gig-card" data-category="websites" hidden={!matches("websites")}>
          <Link className="research-gig-cover" href="/tech-marketplace/gigs/wix-website-redesign" aria-label="View Wix website redesign and customization gig"><img src="/tech-gig-image-6.png" alt="Wix website redesign and customization service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Website Development</span></div>
            <h3><Link href="/tech-marketplace/gigs/wix-website-redesign">I will redesign and customize your Wix website</Link></h3>
            <CardShareButtons path="/tech-marketplace/gigs/wix-website-redesign" title="I will redesign and customize your Wix website" />
            <p>Modern, responsive redesigns on the Wix platform — pages, navigation, forms, and launch readiness with a clear scope.</p>
            <div className="research-gig-tags"><span>Wix</span><span>Redesign</span><span>Responsive</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$500</strong></span><Link href="/tech-marketplace/gigs/wix-website-redesign">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="websites" hidden={!matches("websites")}>
          <Link className="research-gig-cover" href="/tech-marketplace/gigs/professional-wix-website-design" aria-label="View professional Wix website design gig"><img src="/tech-gig-image-7.png" alt="Professional Wix website design service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Website Development</span></div>
            <h3><Link href="/tech-marketplace/gigs/professional-wix-website-design">I will design a professional Wix website</Link></h3>
            <CardShareButtons path="/tech-marketplace/gigs/professional-wix-website-design" title="I will design a professional Wix website" />
            <p>Modern, responsive Wix websites — fast and reliable performance, SEO friendly, with ongoing support.</p>
            <div className="research-gig-tags"><span>Wix</span><span>SEO Friendly</span><span>Responsive</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$500</strong></span><Link href="/tech-marketplace/gigs/professional-wix-website-design">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="websites" hidden={!matches("websites")}>
          <Link className="research-gig-cover" href="/tech-marketplace/gigs/professional-business-website" aria-label="View professional business website design gig"><img src="/tech-gig-image-8.png" alt="Professional business website design service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Website Development</span></div>
            <h3><Link href="/tech-marketplace/gigs/professional-business-website">I will develop a professional business website design</Link></h3>
            <CardShareButtons path="/tech-marketplace/gigs/professional-business-website" title="I will develop a professional business website design" />
            <p>Modern, responsive business websites — fast loading speed, secure and reliable, with ongoing support.</p>
            <div className="research-gig-tags"><span>Business</span><span>Responsive</span><span>Fast Loading</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$1,000</strong></span><Link href="/tech-marketplace/gigs/professional-business-website">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="software" hidden={!matches("software")}>
          <Link className="research-gig-cover" href="/tech-marketplace/gigs/construction-management-app" aria-label="View custom construction and engineering management app gig"><img src="/tech-gig-image-3.png" alt="Custom construction and engineering management app development service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Custom Software</span></div>
            <h3><Link href="/tech-marketplace/gigs/construction-management-app">I will develop a custom construction and engineering management app</Link></h3>
            <CardShareButtons path="/tech-marketplace/gigs/construction-management-app" title="I will develop a custom construction and engineering management app" />
            <p>Project tracking, site management dashboards, workforce and material tracking, budget monitoring, and construction reports.</p>
            <div className="research-gig-tags"><span>Construction</span><span>Engineering</span><span>Dashboards</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$300</strong></span><Link href="/tech-marketplace/gigs/construction-management-app">View gig</Link></div>
          </div>
        </article>
      </section>
      <section className="research-gigs research-gigs-following" hidden={!matches("websites")} aria-label="Additional tech service gigs">
        <article className="research-gig-card" data-category="websites" hidden={!matches("websites")}>
          <Link className="research-gig-cover" href="/tech-marketplace/gigs/responsive-wordpress-website" aria-label="View responsive WordPress website design gig"><img src="/tech-gig-image-9.png" alt="Responsive WordPress website design service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Website Development</span></div>
            <h3><Link href="/tech-marketplace/gigs/responsive-wordpress-website">I will design a responsive WordPress website</Link></h3>
            <CardShareButtons path="/tech-marketplace/gigs/responsive-wordpress-website" title="I will design a responsive WordPress website" />
            <p>Mobile-friendly, fast loading, secure and easy-to-manage WordPress websites built to a clear, agreed scope.</p>
            <div className="research-gig-tags"><span>WordPress</span><span>Mobile Friendly</span><span>Fast Loading</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$750</strong></span><Link href="/tech-marketplace/gigs/responsive-wordpress-website">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="websites" hidden={!matches("websites")}>
          <Link className="research-gig-cover" href="/tech-marketplace/gigs/wordpress-website-redesign" aria-label="View WordPress website redesign gig"><img src="/tech-gig-image-10.png" alt="WordPress website redesign service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Website Development</span></div>
            <h3><Link href="/tech-marketplace/gigs/wordpress-website-redesign">I will redesign your existing WordPress website</Link></h3>
            <CardShareButtons path="/tech-marketplace/gigs/wordpress-website-redesign" title="I will redesign your existing WordPress website" />
            <p>Modern, responsive redesigns for existing WordPress websites — improved performance, SEO-friendly structure and user-friendly experience.</p>
            <div className="research-gig-tags"><span>WordPress</span><span>Redesign</span><span>SEO Optimized</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$750</strong></span><Link href="/tech-marketplace/gigs/wordpress-website-redesign">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="websites" hidden={!matches("websites")}>
          <Link className="research-gig-cover" href="/tech-marketplace/gigs/website-speed-optimization" aria-label="View website speed and responsiveness optimization gig"><img src="/tech-gig-image-11.png" alt="Website speed and responsiveness optimization service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Website Development</span></div>
            <h3><Link href="/tech-marketplace/gigs/website-speed-optimization">I will optimize your website speed and responsiveness</Link></h3>
            <CardShareButtons path="/tech-marketplace/gigs/website-speed-optimization" title="I will optimize your website speed and responsiveness" />
            <p>Faster loading speed, fully responsive design, better user experience and SEO-friendly performance for your existing website.</p>
            <div className="research-gig-tags"><span>Speed</span><span>Responsive</span><span>Performance</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$200</strong></span><Link href="/tech-marketplace/gigs/website-speed-optimization">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="websites" hidden={!matches("websites")}>
          <Link className="research-gig-cover" href="/tech-marketplace/gigs/business-portfolio-website" aria-label="View custom business portfolio website gig"><img src="/tech-gig-image-12.png" alt="Custom business portfolio website development service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Website Development</span></div>
            <h3><Link href="/tech-marketplace/gigs/business-portfolio-website">I will develop a custom business portfolio website</Link></h3>
            <CardShareButtons path="/tech-marketplace/gigs/business-portfolio-website" title="I will develop a custom business portfolio website" />
            <p>Showcase your work and build your brand — modern design, fast performance, secure, reliable and mobile responsive.</p>
            <div className="research-gig-tags"><span>Portfolio</span><span>Modern Design</span><span>Mobile Responsive</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$500</strong></span><Link href="/tech-marketplace/gigs/business-portfolio-website">View gig</Link></div>
          </div>
        </article>
      </section>
      <section className="research-gigs research-gigs-following" hidden={!matches("websites")} aria-label="More website service gigs">
        <article className="research-gig-card" data-category="websites" hidden={!matches("websites")}>
          <Link className="research-gig-cover" href="/tech-marketplace/gigs/freelance-marketplace-website" aria-label="View freelance marketplace website gig"><img src="/tech-gig-image-13.png" alt="Freelance marketplace website development service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Website Development</span></div>
            <h3><Link href="/tech-marketplace/gigs/freelance-marketplace-website">I will develop a freelance marketplace website</Link></h3>
            <CardShareButtons path="/tech-marketplace/gigs/freelance-marketplace-website" title="I will develop a freelance marketplace website" />
            <p>Your own service marketplace platform — user roles, core features, admin controls and tested payments or bookings.</p>
            <div className="research-gig-tags"><span>Marketplace</span><span>Platform</span><span>Payments</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$7,500</strong></span><Link href="/tech-marketplace/gigs/freelance-marketplace-website">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="websites" hidden={!matches("websites")}>
          <Link className="research-gig-cover" href="/tech-marketplace/gigs/website-bugs-performance-repair" aria-label="View website bugs and performance repair gig"><img src="/tech-gig-image-14.png" alt="Website bugs and performance issues repair service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Website Development</span></div>
            <h3><Link href="/tech-marketplace/gigs/website-bugs-performance-repair">I will fix website bugs and performance issues</Link></h3>
            <CardShareButtons path="/tech-marketplace/gigs/website-bugs-performance-repair" title="I will fix website bugs and performance issues" />
            <p>Fix bugs and errors, boost speed, improve SEO performance and user experience — with documented before/after results.</p>
            <div className="research-gig-tags"><span>Bug Fixing</span><span>Speed</span><span>SEO Performance</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$200</strong></span><Link href="/tech-marketplace/gigs/website-bugs-performance-repair">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="websites" hidden={!matches("websites")}>
          <Link className="research-gig-cover" href="/tech-marketplace/gigs/booking-appointment-website" aria-label="View booking and appointment website gig"><img src="/tech-gig-image-15.png" alt="Booking and appointment website development service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Website Development</span></div>
            <h3><Link href="/tech-marketplace/gigs/booking-appointment-website">I will develop a booking and appointment website</Link></h3>
            <CardShareButtons path="/tech-marketplace/gigs/booking-appointment-website" title="I will develop a booking and appointment website" />
            <p>Let your clients book easily, anytime, anywhere — real-time appointments, custom solutions, secure and reliable.</p>
            <div className="research-gig-tags"><span>Booking</span><span>Appointments</span><span>Real-Time</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$1,000</strong></span><Link href="/tech-marketplace/gigs/booking-appointment-website">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="websites" hidden={!matches("websites")}>
          <Link className="research-gig-cover" href="/tech-marketplace/gigs/modern-nextjs-website" aria-label="View modern Nextjs website gig"><img src="/tech-gig-image-16.png" alt="Modern Next.js website development service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Website Development</span></div>
            <h3><Link href="/tech-marketplace/gigs/modern-nextjs-website">I will develop a modern Nextjs website</Link></h3>
            <CardShareButtons path="/tech-marketplace/gigs/modern-nextjs-website" title="I will develop a modern Nextjs website" />
            <p>Build Fast. Scale Better. Grow Bigger.</p>
            <div className="research-gig-tags"><span>Nextjs</span><span>React</span><span>Responsive</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$1,500</strong></span><Link href="/tech-marketplace/gigs/modern-nextjs-website">View gig</Link></div>
          </div>
        </article>
      </section>
      <section className="research-gigs research-gigs-following" hidden={!matches("websites","fintech","webapps")} aria-label="More web development service gigs">
        <article className="research-gig-card" data-category="websites" hidden={!matches("websites")}>
          <Link className="research-gig-cover" href="/tech-marketplace/gigs/custom-react-website" aria-label="View custom React website gig"><img src="/tech-gig-image-17.jpg" alt="Custom React website development service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Website Development</span></div>
            <h3><Link href="/tech-marketplace/gigs/custom-react-website">I will develop a custom React website</Link></h3>
            <CardShareButtons path="/tech-marketplace/gigs/custom-react-website" title="I will develop a custom React website" />
            <p>Fast. Modern. Scalable.</p>
            <div className="research-gig-tags"><span>React</span><span>Responsive</span><span>SEO Friendly</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$1,500</strong></span><Link href="/tech-marketplace/gigs/custom-react-website">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="websites" hidden={!matches("websites")}>
          <Link className="research-gig-cover" href="/tech-marketplace/gigs/highconverting-landing-page" aria-label="View highconverting landing page design gig"><img src="/tech-gig-image-18.jpg" alt="High-converting landing page design service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Website Development</span></div>
            <h3><Link href="/tech-marketplace/gigs/highconverting-landing-page">I will design a highconverting landing page</Link></h3>
            <CardShareButtons path="/tech-marketplace/gigs/highconverting-landing-page" title="I will design a highconverting landing page" />
            <p>Turn Visitors into Customers.</p>
            <div className="research-gig-tags"><span>Landing Page</span><span>High Conversion</span><span>SEO Optimized</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$400</strong></span><Link href="/tech-marketplace/gigs/highconverting-landing-page">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="fintech" hidden={!matches("fintech")}>
          <Link className="research-gig-cover" href="/tech-marketplace/gigs/custom-payment-billing-system" aria-label="View custom payment and billing system gig"><img src="/tech-gig-image-19.png" alt="Custom payment and billing system development service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Fintech Solutions</span></div>
            <h3><Link href="/tech-marketplace/gigs/custom-payment-billing-system">I will develop a custom payment and billing system</Link></h3>
            <CardShareButtons path="/tech-marketplace/gigs/custom-payment-billing-system" title="I will develop a custom payment and billing system" />
            <p>Defined features, secure endpoints, scoped integrations and tested delivery.</p>
            <div className="research-gig-tags"><span>Fintech</span><span>Payments</span><span>Billing</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$2,000</strong></span><Link href="/tech-marketplace/gigs/custom-payment-billing-system">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="webapps" hidden={!matches("webapps")}>
          <Link className="research-gig-cover" href="/tech-marketplace/gigs/custom-fullstack-web-application" aria-label="View custom fullstack web application gig"><img src="/tech-gig-image-20.png" alt="Custom full-stack web application development service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Web Apps &amp; Dashboards</span></div>
            <h3><Link href="/tech-marketplace/gigs/custom-fullstack-web-application">I will develop a custom fullstack web application</Link></h3>
            <CardShareButtons path="/tech-marketplace/gigs/custom-fullstack-web-application" title="I will develop a custom fullstack web application" />
            <p>Build. Launch. Grow.</p>
            <div className="research-gig-tags"><span>Full-Stack</span><span>React</span><span>Node.js</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$5,000</strong></span><Link href="/tech-marketplace/gigs/custom-fullstack-web-application">View gig</Link></div>
          </div>
        </article>
      </section>
      <section className="research-gigs research-gigs-following" hidden={!matches("webapps","automation")} aria-label="More web application and automation gigs">
        <article className="research-gig-card" data-category="automation" hidden={!matches("automation")}>
          <Link className="research-gig-cover" href="/tech-marketplace/gigs/microsoft-power-apps-application" aria-label="View Microsoft Power Apps application gig"><img src="/tech-gig-image-21.png" alt="Microsoft Power Apps application development service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>AI &amp; Automation</span></div>
            <h3><Link href="/tech-marketplace/gigs/microsoft-power-apps-application">I will develop a Microsoft Power Apps application</Link></h3>
            <CardShareButtons path="/tech-marketplace/gigs/microsoft-power-apps-application" title="I will develop a Microsoft Power Apps application" />
            <p>Automate. Innovate. Grow.</p>
            <div className="research-gig-tags"><span>Power Apps</span><span>Automation</span><span>Integration</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$1,500</strong></span><Link href="/tech-marketplace/gigs/microsoft-power-apps-application">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="webapps" hidden={!matches("webapps")}>
          <Link className="research-gig-cover" href="/tech-marketplace/gigs/subscriptionbased-web-application" aria-label="View subscriptionbased web application gig"><img src="/tech-gig-image-22.png" alt="Subscription-based web application development service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Web Apps &amp; Dashboards</span></div>
            <h3><Link href="/tech-marketplace/gigs/subscriptionbased-web-application">I will develop a subscriptionbased web application</Link></h3>
            <CardShareButtons path="/tech-marketplace/gigs/subscriptionbased-web-application" title="I will develop a subscriptionbased web application" />
            <p>Build a Secure, Scalable Web App.</p>
            <div className="research-gig-tags"><span>Subscription</span><span>SaaS</span><span>Payments</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$5,000</strong></span><Link href="/tech-marketplace/gigs/subscriptionbased-web-application">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="webapps" hidden={!matches("webapps")}>
          <Link className="research-gig-cover" href="/tech-marketplace/gigs/school-management-system" aria-label="View school management system gig"><img src="/tech-gig-image-23.png" alt="School management system development service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Web Apps &amp; Dashboards</span></div>
            <h3><Link href="/tech-marketplace/gigs/school-management-system">I will develop a school management system</Link></h3>
            <CardShareButtons path="/tech-marketplace/gigs/school-management-system" title="I will develop a school management system" />
            <p>Smarter School. Better Management.</p>
            <div className="research-gig-tags"><span>School</span><span>Management</span><span>Dashboard</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$5,000</strong></span><Link href="/tech-marketplace/gigs/school-management-system">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="webapps" hidden={!matches("webapps")}>
          <Link className="research-gig-cover" href="/tech-marketplace/gigs/real-estate-management-platform" aria-label="View real estate management platform gig"><img src="/tech-gig-image-24.png" alt="Real estate management platform development service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Web Apps &amp; Dashboards</span></div>
            <h3><Link href="/tech-marketplace/gigs/real-estate-management-platform">I will develop a real estate management platform</Link></h3>
            <CardShareButtons path="/tech-marketplace/gigs/real-estate-management-platform" title="I will develop a real estate management platform" />
            <p>Buy, Sell, Rent and Manage Properties with Ease.</p>
            <div className="research-gig-tags"><span>Real Estate</span><span>Properties</span><span>Platform</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$5,000</strong></span><Link href="/tech-marketplace/gigs/real-estate-management-platform">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="webapps" hidden={!matches("webapps")}>
          <Link className="research-gig-cover" href="/tech-marketplace/gigs/custom-erp-management-system" aria-label="View custom ERP management system gig"><img src="/tech-gig-image-25.png" alt="Custom ERP management system development service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Web Apps &amp; Dashboards</span></div>
            <h3><Link href="/tech-marketplace/gigs/custom-erp-management-system">I will develop a custom ERP management system</Link></h3>
            <CardShareButtons path="/tech-marketplace/gigs/custom-erp-management-system" title="I will develop a custom ERP management system" />
            <p>A smart, scalable and secure ERP solution to streamline your business operations and drive greater productivity.</p>
            <div className="research-gig-tags"><span>ERP</span><span>Management</span><span>Automation</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$10,000</strong></span><Link href="/tech-marketplace/gigs/custom-erp-management-system">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="webapps" hidden={!matches("webapps")}>
          <Link className="research-gig-cover" href="/tech-marketplace/gigs/business-management-software" aria-label="View business management software development gig"><img src="/tech-gig-image-26.png" alt="Business management software development service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Web Apps &amp; Dashboards</span></div>
            <h3><Link href="/tech-marketplace/gigs/business-management-software">I will develop and customize your business management software</Link></h3>
            <CardShareButtons path="/tech-marketplace/gigs/business-management-software" title="I will develop and customize your business management software" />
            <p>Streamline your business operations with smart ERP modules, clear specifications, tested permissions and documented delivery.</p>
            <div className="research-gig-tags"><span>Business Software</span><span>ERP</span><span>Dashboard</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$3,000</strong></span><Link href="/tech-marketplace/gigs/business-management-software">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="webapps" hidden={!matches("webapps")}>
          <Link className="research-gig-cover" href="/tech-marketplace/gigs/bubbleio-marketplace-application" aria-label="View Bubble.io marketplace application development gig"><img src="/tech-gig-image-27.png" alt="Bubble.io marketplace application development service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Web Apps &amp; Dashboards</span></div>
            <h3><Link href="/tech-marketplace/gigs/bubbleio-marketplace-application">I will develop a Bubbleio marketplace application</Link></h3>
            <CardShareButtons path="/tech-marketplace/gigs/bubbleio-marketplace-application" title="I will develop a Bubbleio marketplace application" />
            <p>Build, launch and scale your online marketplace with Bubble.io workflows, screens, integrations and handover.</p>
            <div className="research-gig-tags"><span>Bubble.io</span><span>Marketplace</span><span>No-Code</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$5,000</strong></span><Link href="/tech-marketplace/gigs/bubbleio-marketplace-application">View gig</Link></div>
          </div>
        </article>
        <article className="research-gig-card" data-category="webapps" hidden={!matches("webapps")}>
          <Link className="research-gig-cover" href="/tech-marketplace/gigs/custom-hr-management-application" aria-label="View custom HR management application development gig"><img src="/tech-gig-image-28.png" alt="Custom HR management application development service artwork" /></Link>
          <div className="research-gig-card-body">
            <div className="research-gig-meta"><span className="research-gig-team">Willibabs Team</span><span>Web Apps &amp; Dashboards</span></div>
            <h3><Link href="/tech-marketplace/gigs/custom-hr-management-application">I will develop a custom HR management application</Link></h3>
            <CardShareButtons path="/tech-marketplace/gigs/custom-hr-management-application" title="I will develop a custom HR management application" />
            <p>Streamline HR processes, automate HR tasks, track attendance and leave, manage employees and generate reports.</p>
            <div className="research-gig-tags"><span>HR</span><span>Management</span><span>Web App</span></div>
            <div className="research-gig-card-footer"><span>Starting at <strong>$5,000</strong></span><Link href="/tech-marketplace/gigs/custom-hr-management-application">View gig</Link></div>
          </div>
        </article>
      </section>
      <ShowcaseBanner />
      <section className="research-paths" aria-labelledby="tech-paths-title">
        <p className="research-paths-eyebrow">Work with Willibabs</p>
        <h2 id="tech-paths-title">Choose How to Work With Us</h2>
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
            <ul><li>Tailored scope and quote</li><li>Direct communication with the team</li><li>Large and complex projects welcome</li><li>Ideal for launches, platforms, important deadlines</li></ul>
            <Link className="research-path-button solid" href="/contact">Send a project request</Link>
          </article>
        </div>
      </section>
      <section className="research-hiring" aria-labelledby="tech-hiring-title">
        <div className="research-hiring-copy">
          <span className="research-hiring-eyebrow">Custom projects</span>
          <h2 id="tech-hiring-title">Project Hiring on <em>Willibabs</em></h2>
          <p className="research-hiring-lead">Share your project. Receive a tailored proposal. Hire with confidence.</p>
          <p className="research-hiring-sub">Describe your website, app, or automation project once — the Willibabs team reviews your requirements and deadline, then replies with a clear scope, timeline, and quote.</p>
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
              <div className="research-hiring-mock-file"><svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" fill="none" stroke="currentColor" strokeWidth="1.6"/><path d="M14 3v5h5" fill="none" stroke="currentColor" strokeWidth="1.6"/></svg>project-brief.pdf</div>
              <div className="research-hiring-mock-send">Send project request</div>
            </div>
          </div>
          <div className="research-hiring-mock proposal">
            <div className="research-hiring-mock-bar"><span className="research-hiring-mock-logo">W.</span><span>Your tailored proposal</span></div>
            <div className="research-hiring-mock-body">
              <div className="research-hiring-mock-price">$1,200 <span>· delivered in 3 weeks</span></div>
              <div className="research-hiring-mock-check">Complete build as scoped</div>
              <div className="research-hiring-mock-check">Testing and launch support</div>
              <div className="research-hiring-mock-check">One revision round included</div>
              <div className="research-hiring-mock-accept">Accept proposal</div>
            </div>
          </div>
        </div>
      </section>
      <section className="research-final-cta" aria-labelledby="tech-final-cta-title">
        <span className="research-final-cta-pill">Get started today</span>
        <h2 id="tech-final-cta-title">Ready to move your <em>project</em> forward?</h2>
        <p>Tell us what you want to build — the Willibabs team will review your requirements and reply with a clear scope, timeline, and quote, usually within 24 hours.</p>
        <div className="research-final-cta-actions">
          <a className="research-final-cta-button solid" href="#gigs">Explore services <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></a>
          <Link className="research-final-cta-button ghost" href="/contact">Start a project request</Link>
        </div>
      </section>
    </main>
  );
}

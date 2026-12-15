import Link from "next/link";

export const metadata = {
  title: "Willibabs Digital Solutions | Professional Digital Services",
};

export default function HomePage() {
  return (
    <div className="home-page">
      <main>
          <section className="hero image-hero" id="home">
            <div className="hero-overlay"></div>
            <div className="hero-content">
              <p className="hero-kicker">DIGITAL INNOVATION &middot; SOFTWARE &middot; RESEARCH</p>
              <h1>Let us build your digital solution professionally.</h1>
              <p className="lead">
                We help businesses, startups, researchers, and organizations launch client-ready websites, scalable apps, automation systems, and trusted digital workflows.
              </p>
      
              <div className="hero-actions">
                <Link className="button primary light" href="#contact" data-quote-link>Start a Project</Link>
                <Link className="button accent" href="/services">Explore Services</Link>
              </div>
            </div>
      
            <div className="hero-service-dock" aria-label="Interactive service preview">
              <button className="solution-card is-selected" type="button" data-solution="website">
                <svg className="solution-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
                <span>01</span>
                <strong>Web Design & Development</strong>
              </button>
              <button className="solution-card" type="button" data-solution="software">
                <svg className="solution-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
                <span>02</span>
                <strong>Software & App Development</strong>
              </button>
              <button className="solution-card" type="button" data-solution="fintech">
                <svg className="solution-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
                <span>03</span>
                <strong>Fintech Solutions</strong>
              </button>
              <button className="solution-card" type="button" data-solution="automation">
                <svg className="solution-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>
                <span>04</span>
                <strong>AI Automation</strong>
              </button>
              <button className="solution-card" type="button" data-solution="research">
                <svg className="solution-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
                <span>05</span>
                <strong>Research & Academic Writing</strong>
              </button>
            </div>
          </section>
      
          <section className="hero-live-panel" aria-live="polite">
            <div>
              <span data-solution-label>Website project</span>
              <h2 data-solution-title>Conversion-focused business website</h2>
              <p data-solution-copy>Professional pages, strong service presentation, responsive design, and contact flow built to win client confidence.</p>
            </div>
            <div className="panel-stat-grid">
              <div>
                <span>Estimated timeline</span>
                <strong data-solution-time>7&ndash;14 days</strong>
              </div>
              <div>
                <span>Best suited for</span>
                <strong data-solution-fit>Growing businesses</strong>
              </div>
            </div>
            <div className="progress-card">
              <span>What you get</span>
              <p data-solution-deliverables>Responsive pages &middot; Clear calls to action &middot; Contact flow</p>
            </div>
          </section>
      
          <section className="who-section" id="about">
            <div className="who-image">
              <img src="/assets/who-we-are.jpg" alt="Developer working on a software project" />
            </div>
            <div className="who-copy">
              <p className="who-label">Who We Help</p>
              <h2>Digital solutions for businesses, startups, and researchers.</h2>
              <p>
                From websites and custom software to AI automation and research support, we help teams present their work clearly and improve how they operate.
              </p>
              <p>Remote delivery for clients in the US, UK, Canada, Europe, and Africa.</p>
              <Link className="button primary" href="/about">Learn More</Link>
            </div>
          </section>
      
          <section className="section service-section" id="services">
            <div className="offer-heading-row">
              <div>
                <p className="pill-label">What We Offer</p>
                <h2>Delivering smart digital solutions for modern clients.</h2>
                <p>
                  We provide professional services that help businesses launch online, manage operations, build payment solutions, and prepare strong academic work.
                </p>
              </div>
              <Link className="button primary" href="#contact">Get Started</Link>
            </div>
      
            <div className="services-showcase no-image">
              <div className="service-grid offer-card-grid" aria-label="Our services, automatically scrolling">
                <article className="service-card dark">
                  <span>01</span>
                  <h3>Web Design & Development</h3>
                  <p>Frontend and backend development for business websites, online stores, portfolios, landing pages, and responsive redesigns.</p>
                  <Link className="service-card-link" href="/services#website-development">Explore Services →</Link>
                </article>
      
                <article className="service-card light">
                  <span>02</span>
                  <h3>Software Development</h3>
                  <p>Dashboards, admin panels, business systems, customer portals, automation tools, and internal workflow apps.</p>
                  <Link className="service-card-link" href="/services#software-development">Explore Services →</Link>
                </article>
      
                <article className="service-card dark">
                  <span>03</span>
                  <h3>Fintech App Development</h3>
                  <p>Wallet interfaces, bill payment apps, VTU systems, transaction dashboards, payment flows, and secure financial product screens.</p>
                  <Link className="service-card-link" href="/services#fintech-app-development">Explore Services →</Link>
                </article>
      
                <article className="service-card light">
                  <span>04</span>
                  <h3>AI Automation Services</h3>
                  <p>AI chatbots, lead capture, customer support automation, document processing, smart replies, and productivity systems.</p>
                  <Link className="service-card-link" href="/services#ai-automation">Explore Services →</Link>
                </article>
      
                <article className="service-card dark">
                  <span>05</span>
                  <h3>Research and Academic Writing</h3>
                  <p>Academic writing support, proofreading, editing, citation formatting, literature review support, journal formatting, and publication preparation.</p>
                  <Link className="service-card-link" href="/services#research-writing">Explore Services →</Link>
                </article>
              </div>
            </div>
          </section>
      
          <section className="section showcase-section" id="portfolio">
            <div className="portfolio-heading-row">
              <div className="section-heading">
                <p className="eyebrow">Featured Portfolio</p>
                <h2>Selected work and practical digital builds.</h2>
                <p>
                  Explore live client projects, demos, and writing samples.
                </p>
              </div>
              <Link className="button primary" href="/portfolio">See Full Portfolio</Link>
            </div>
      
            <div className="portfolio-tabs" aria-label="Portfolio categories">
              <button className="is-active" type="button" aria-pressed="true" data-portfolio-tab="all">All</button>
              <button type="button" aria-pressed="false" data-portfolio-tab="fintech">Fintech</button>
              <button type="button" aria-pressed="false" data-portfolio-tab="website">Websites</button>
              <button type="button" aria-pressed="false" data-portfolio-tab="system">Systems</button>
              <button type="button" aria-pressed="false" data-portfolio-tab="automation">Automation</button>
              <button type="button" aria-pressed="false" data-portfolio-tab="article">Writing</button>
            </div>
      
            <div className="portfolio-feature-grid">
              <article className="portfolio-feature-card" data-portfolio-item data-category="fintech">
                <div className="portfolio-image-frame bundlegram-project" aria-hidden="true">
                  <span>Live Project</span>
                </div>
                <div>
                  <p className="portfolio-kicker">Fintech Platform</p>
                  <h3>Bundlegram bill payment and digital service platform.</h3>
                  <p>A live VTU and payments website for airtime, data, electricity, TV subscriptions, exam pins, wallet activity, and customer account flows.</p>
                  <a className="portfolio-project-link" href="https://bundlegram.com/" target="_blank" rel="noreferrer">Visit live site</a>
                </div>
              </article>

              <article className="portfolio-feature-card" data-portfolio-item data-category="fintech">
                <div className="portfolio-image-frame willibabs-topup-project" aria-hidden="true">
                  <span>Live Project</span>
                </div>
                <div>
                  <p className="portfolio-kicker">Virtual Top-Up Platform</p>
                  <h3>Willibabs Topup VTU website for airtime, data, and bill payments.</h3>
                  <p>A live virtual top-up platform built for mobile data, airtime recharge, utility payments, TV subscriptions, and smooth customer self-service transactions.</p>
                  <a className="portfolio-project-link" href="https://www.willibabstopup.com.ng/" target="_blank" rel="noreferrer">Visit live site</a>
                </div>
              </article>

              <article className="portfolio-feature-card" data-portfolio-item data-category="website">
                <div className="portfolio-image-frame asiusdeloy-project" aria-hidden="true">
                  <span>Live Project</span>
                </div>
                <div>
                  <p className="portfolio-kicker">Company Website</p>
                  <h3>Asiusdeloy Ltd corporate website for multi-service business visibility.</h3>
                  <p>A professional company website that presents services clearly, builds trust with visitors, and gives clients a direct path to understand and contact the business.</p>
                  <a className="portfolio-project-link" href="https://www.asiusdeloyltd.co.uk/" target="_blank" rel="noreferrer">Visit live site</a>
                </div>
              </article>

              <article className="portfolio-feature-card" data-portfolio-item data-category="website">
                <div className="portfolio-image-frame willthrive-project" aria-hidden="true">
                  <span>Live Project</span>
                </div>
                <div>
                  <p className="portfolio-kicker">E-commerce Website</p>
                  <h3>Will Thrive Store online shopping experience for a growing fashion brand.</h3>
                  <p>A live commerce website shaped around product discovery, brand presentation, mobile shopping, and a clean path from browsing to purchase interest.</p>
                  <a className="portfolio-project-link" href="https://www.willthrivestore.com/" target="_blank" rel="noreferrer">Visit live site</a>
                </div>
              </article>

              <article className="portfolio-feature-card" data-portfolio-item data-category="article">
                <div className="portfolio-image-frame research-writing-project" aria-hidden="true">
                  <span>Writing Sample</span>
                </div>
                <div>
                  <p className="portfolio-kicker">Research &amp; Article Writing</p>
                  <h3>Research articles and publication support.</h3>
                  <p>Explore writing samples covering technical debt, test automation, AI compliance, ethical insurance CRM, and biologics methods.</p>
                  <Link className="portfolio-project-link" href="/writing-samples">View writing samples</Link>
                </div>
              </article>

            </div>
          </section>
      
          <section className="section process-section" aria-labelledby="process-title">
            <div className="section-heading process-heading">
              <p className="eyebrow">How We Work</p>
              <h2 id="process-title">A clear path from your idea to launch.</h2>
              <p>
                Four practical steps keep your project clear, collaborative, and moving forward.
              </p>
            </div>
      
            <div className="process-timeline" aria-label="Project process">
              <article className="process-card">
                <div className="process-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="4" width="14" height="17" rx="2" />
                    <path d="M9 4.5V3h6v1.5M9 10h6M9 14h6M9 18h3" />
                  </svg>
                </div>
                <div className="process-copy">
                  <span className="process-step">Step 01</span>
                  <h3>Plan &amp; Discover</h3>
                  <p>We agree on your goals, audience, project scope, priorities, and timeline.</p>
                </div>
              </article>
      
              <article className="process-card">
                <div className="process-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m14.5 5.5 4 4M4 20l4.3-1 10.2-10.2a2.12 2.12 0 0 0-3-3L5.3 16 4 20Z" />
                    <path d="M4 20h16" />
                  </svg>
                </div>
                <div className="process-copy">
                  <span className="process-step">Step 02</span>
                  <h3>Design &amp; Shape</h3>
                  <p>We map the pages, features, or workflow and align on the direction before building.</p>
                </div>
              </article>
      
              <article className="process-card">
                <div className="process-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" />
                  </svg>
                </div>
                <div className="process-copy">
                  <span className="process-step">Step 03</span>
                  <h3>Build &amp; Review</h3>
                  <p>We build the agreed solution, share progress, and refine it with your feedback.</p>
                </div>
              </article>
      
              <article className="process-card">
                <div className="process-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17 17 7M7 7h10v10" />
                    <path d="M5 4h6M4 5v6M20 13v6h-6" />
                  </svg>
                </div>
                <div className="process-copy">
                  <span className="process-step">Step 04</span>
                  <h3>Launch &amp; Support</h3>
                  <p>We prepare the handover, launch your project, and help with future improvements.</p>
                </div>
              </article>
            </div>
      
            <div className="process-cta">
              <div>
                <span>Have a project in mind?</span>
                <strong>Tell us what you need and we’ll map out the next steps.</strong>
              </div>
              <Link className="button primary" href="#contact">Start a Project</Link>
            </div>
          </section>
      
          <section className="section faq-section" aria-labelledby="faq-title">
            <div className="section-heading faq-heading">
              <p className="eyebrow">Questions clients ask</p>
              <h2 id="faq-title">Answers before you get started.</h2>
              <p>Quick answers about our services, project process, and ongoing support.</p>
            </div>
      
            <div className="faq-list">
              <details open>
                <summary>Can you design or redesign a professional website?</summary>
                <p>Yes. We build new websites and redesign existing ones with better layout, clearer messaging, mobile responsiveness, service presentation, speed, and contact flow.</p>
              </details>
              <details>
                <summary>Can you build custom software for my business?</summary>
                <p>Yes. We build dashboards, portals, admin panels, booking systems, record systems, and other tools that help businesses manage daily operations more easily.</p>
              </details>
              <details>
                <summary>Do you develop fintech apps and payment platforms?</summary>
                <p>Yes. We can design and build fintech interfaces such as wallet screens, bill payment dashboards, VTU systems, transaction pages, user accounts, and payment workflows.</p>
              </details>
              <details>
                <summary>Can you help with research and academic writing?</summary>
                <p>Yes. We support academic writing, proofreading, editing, literature review structure, citation formatting, journal formatting, and publication-ready document cleanup.</p>
              </details>
              <details>
                <summary>Do you offer resume writing services?</summary>
                <p>Yes. We help prepare clean, professional resumes and CVs that present your skills, experience, education, and achievements clearly for job or academic applications.</p>
              </details>
              <details>
                <summary>Can you automate business tasks with AI?</summary>
                <p>Yes. We create AI automation for customer replies, lead capture, document processing, follow-up reminders, data organization, and simple support workflows.</p>
              </details>
              <details>
                <summary>Do you support clients after launch or delivery?</summary>
                <p>Yes. Support can include updates, maintenance, training, content changes, automation improvements, writing revisions, and technical fixes depending on the project.</p>
              </details>
            </div>
          </section>
      
          <section className="section contact-section" id="contact">
            <div className="contact-copy">
              <p className="eyebrow">Contact</p>
              <h2>Tell us what you want to build.</h2>
              <p>
                Share your idea, deadline, and the service you need. We will review the details and reply with clear next steps, practical advice, and a realistic project estimate.
              </p>
              <div className="contact-details">
                <span>Response within 24 hours</span>
                <span>Clear scope before work begins</span>
                <span>Website, software, automation, fintech, and research support</span>
                <span>Email us directly: <a href="mailto:info@willibabsdigitalsolutions.com">info@willibabsdigitalsolutions.com</a></span>
              </div>
            </div>
      
            <form className="contact-form" data-contact-form>
              <div className="form-heading">
                <span>Project Request Form</span>
                <strong>Get a clear reply from Willibabs Digital Solutions.</strong>
              </div>
              <label>
                Full name
                <input type="text" name="name" placeholder="Enter your full name" required data-first-field />
              </label>
              <label>
                Email address
                <input type="email" name="email" placeholder="name@example.com" required />
              </label>
              <label>
                Service needed
                <select name="service" required>
                  <option>Website development</option>
                  <option>Software or app development</option>
                  <option>Fintech app development</option>
                  <option>AI automation</option>
                  <option>Research and academic writing</option>
                  <option>Resume writing services</option>
                </select>
              </label>
              <label>
                Budget range
                <select name="budget" required>
                  <option value="">Select a budget range</option>
                  <option>Under $500</option>
                  <option>$500 - $1,500</option>
                  <option>$1,500 - $5,000</option>
                  <option>$5,000+</option>
                  <option>Not sure yet</option>
                </select>
              </label>
              <label>
                Preferred timeline
                <select name="timeline" required>
                  <option value="">Select a timeline</option>
                  <option>As soon as possible</option>
                  <option>Within 2 weeks</option>
                  <option>Within 1 month</option>
                  <option>1-3 months</option>
                  <option>Flexible</option>
                </select>
              </label>
              <label>
                Preferred contact method
                <select name="contact_method" required>
                  <option>Email</option>
                  <option>WhatsApp</option>
                  <option>Video call</option>
                </select>
              </label>
              <label>
                Project details
                <textarea name="message" rows="5" placeholder="Tell us what you want to build, your deadline, and any important features" required></textarea>
              </label>
              <button className="button primary" type="submit">Send Project Request</button>
              <p className="form-status" data-form-status role="status" aria-live="polite"></p>
            </form>
          </section>
      
        </main>
    </div>
  );
}

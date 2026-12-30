"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Footer() {
  const pathname = usePathname();
  const [orderContext, setOrderContext] = useState({ image: "", marketplace: "" });
  useEffect(() => {
    if (pathname?.startsWith("/order")) {
      const query = new URLSearchParams(window.location.search);
      setOrderContext({
        image: query.get("image") || "",
        marketplace: query.get("marketplace") || "",
      });
    } else {
      setOrderContext({ image: "", marketplace: "" });
    }
  }, [pathname]);
  const isResearchMarketplace = pathname?.startsWith("/research-marketplace") || orderContext.marketplace === "research" || orderContext.image.includes("research-gig-image");
  const isTechMarketplace = pathname?.startsWith("/tech-marketplace") || orderContext.marketplace === "tech" || orderContext.image.includes("tech-gig-image");
  return (
    <footer className="footer">
      <div className="footer-shell">
        {isResearchMarketplace ? <>
        <div className="footer-main">
          <div className="footer-brand">
            <Link className="footer-logo" href="/research-marketplace" aria-label="Willibabs Research Marketplace home">
              <span><img src="/wd-mark.png" alt="" width="38" height="20" /></span>
              <strong>Research<br />Marketplace</strong>
            </Link>
            <p>Professional academic, writing, and career services for clients worldwide.</p>
            <p className="footer-marketplace-payments"><strong>Payments:</strong> Payoneer&nbsp;|&nbsp;Bank Transfer</p>
            <div className="footer-marketplace-trust" role="group" aria-label="Service promises">
              <span>100% original work</span>
              <span>Worldwide clients</span>
              <span>Replies within 24 hours</span>
            </div>
          </div>

          <nav className="footer-links" aria-label="Marketplace categories">
            <h2>Categories</h2>
            <Link href="/research-marketplace?cat=research">Research &amp; Academic Writing</Link>
            <Link href="/research-marketplace?cat=writing">Writing &amp; Translation</Link>
            <Link href="/research-marketplace?cat=editing">Editing &amp; Proofreading</Link>
            <Link href="/research-marketplace?cat=citations">Citations &amp; Formatting</Link>
            <Link href="/research-marketplace?cat=journal">Journal Submission Support</Link>
            <Link href="/research-marketplace?cat=data">Data Analysis</Link>
            <Link href="/research-marketplace?cat=books">Book Editing</Link>
            <Link href="/research-marketplace?cat=manuscript">Manuscript Publishing</Link>
            <Link href="/research-marketplace?cat=resume">Resume Writing</Link>
          </nav>

          <nav className="footer-links" aria-label="Popular gigs">
            <h2>Popular Gigs</h2>
            <Link href="/research-marketplace/gigs/thesis-research-support">Thesis &amp; Dissertation Support</Link>
            <Link href="/research-marketplace/gigs/springer-nature-manuscript">Springer Nature Manuscript</Link>
            <Link href="/research-marketplace/gigs/scopus-publication">Scopus Publication Support</Link>
            <Link href="/research-marketplace/gigs/article-submission-support">Journal Article Submission</Link>
            <Link href="/research-marketplace/gigs/grant-writing">Grant Writing &amp; Applications</Link>
            <Link href="/research-marketplace/gigs/research-visibility">Google Scholar &amp; Citation Visibility</Link>
            <Link href="/research-marketplace/gigs/google-scholar-journal-support">Journal Publication Support</Link>
            <Link href="/research-marketplace/gigs/peer-reviewed-research-articles">Peer-Reviewed Research Articles</Link>
            <Link href="/research-marketplace/gigs/academic-consulting">Academic Consulting &amp; Research</Link>
          </nav>

          <div className="footer-contact">
            <h2>Order Support</h2>
            <Link href="/research-marketplace#gigs">Browse all gigs</Link>
            <Link href="/contact?project=Research%20marketplace%20order">Contact before ordering</Link>
            <a className="footer-email" href="mailto:info@willibabsdigitalsolutions.com">
              info@willibabsdigitalsolutions.com
            </a>
            <a className="footer-whatsapp" href="https://wa.me/2348154438704?text=Hello%20Willibabs%2C%20I%20need%20help%20with%20a%20project%20from%20the%20research%20marketplace." target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2a9.8 9.8 0 0 0-8.42 14.82L2.3 22l5.3-1.39A9.8 9.8 0 1 0 12.04 2Zm0 17.8a8 8 0 0 1-4.08-1.12l-.3-.18-3.15.83.84-3.07-.2-.31a8 8 0 1 1 6.9 3.85Zm4.39-5.98c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.18-.71-.63-1.19-1.42-1.33-1.66-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.47-.39-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.31.98 2.47c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.1.16 1.51.1.46-.07 1.43-.58 1.63-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" /></svg>
              Chat on WhatsApp
            </a>
            <p>Share your requirements and deadline — we confirm scope before you pay.</p>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-info">
            <p>&copy; 2026 Willibabs Digital Solutions. All rights reserved.</p>
            <nav className="footer-legal-links" aria-label="Legal information">
              <Link href="/privacy-policy">Privacy Policy</Link>
              <Link href="/terms-of-service">Terms of Service</Link>
            </nav>
          </div>
          <div className="footer-bottom-actions">
            <span>Research Marketplace by Willibabs</span>
            <Link className="button primary" href="/research-marketplace#gigs">Browse Gigs</Link>
          </div>
        </div>
        </> : isTechMarketplace ? <>
        <div className="footer-main">
          <div className="footer-brand">
            <Link className="footer-logo" href="/tech-marketplace" aria-label="Willibabs Programming and Tech Marketplace home">
              <span><img src="/wd-mark.png" alt="" width="38" height="20" /></span>
              <strong>Programming &amp; Tech<br />Marketplace</strong>
            </Link>
            <p>Websites, web apps, custom software, fintech solutions, and automation for clients worldwide.</p>
            <p className="footer-marketplace-payments"><strong>Payments:</strong> Payoneer&nbsp;|&nbsp;Paystack</p>
            <div className="footer-marketplace-trust" role="group" aria-label="Service promises">
              <span>Clear project scope</span>
              <span>Worldwide clients</span>
              <span>Replies within 24 hours</span>
            </div>
          </div>

          <nav className="footer-links" aria-label="Tech marketplace categories">
            <h2>Categories</h2>
            <Link href="/tech-marketplace?cat=websites">Website Development</Link>
            <Link href="/tech-marketplace?cat=webapps">Web Apps &amp; Dashboards</Link>
            <Link href="/tech-marketplace?cat=software">Custom Software</Link>
            <Link href="/tech-marketplace?cat=fintech">Fintech Solutions</Link>
            <Link href="/tech-marketplace?cat=automation">AI &amp; Automation</Link>
            <Link href="/tech-marketplace?cat=mobile">Mobile App Development</Link>
            <Link href="/tech-marketplace?cat=uiux">UI/UX Design</Link>
          </nav>

          <nav className="footer-links" aria-label="Popular tech gigs">
            <h2>Popular Gigs</h2>
            <Link href="/tech-marketplace/gigs/website-design-development">Website Design &amp; Development</Link>
            <Link href="/tech-marketplace/gigs/mobile-app-development">Mobile App Development</Link>
            <Link href="/tech-marketplace/gigs/mobile-app-uiux-design">Mobile App UI/UX Design</Link>
            <Link href="/tech-marketplace/gigs/custom-fullstack-web-application">Custom Full-Stack Web Application</Link>
            <Link href="/tech-marketplace/gigs/custom-erp-management-system">Custom ERP Management System</Link>
            <Link href="/tech-marketplace/gigs/business-management-software">Business Management Software</Link>
            <Link href="/tech-marketplace/gigs/bubbleio-marketplace-application">Bubble.io Marketplace Application</Link>
            <Link href="/tech-marketplace/gigs/custom-hr-management-application">Custom HR Management Application</Link>
            <Link href="/tech-marketplace/gigs/custom-payment-billing-system">Payment &amp; Billing System</Link>
            <Link href="/tech-marketplace/gigs/microsoft-power-apps-application">Microsoft Power Apps Application</Link>
          </nav>

          <div className="footer-contact">
            <h2>Order Support</h2>
            <Link href="/tech-marketplace#gigs">Browse all gigs</Link>
            <Link href="/contact?project=Programming%20and%20tech%20marketplace%20order">Contact before ordering</Link>
            <a className="footer-email" href="mailto:info@willibabsdigitalsolutions.com">
              info@willibabsdigitalsolutions.com
            </a>
            <a className="footer-whatsapp" href="https://wa.me/2348154438704?text=Hello%20Willibabs%2C%20I%20need%20help%20with%20a%20project%20from%20the%20programming%20and%20tech%20marketplace." target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2a9.8 9.8 0 0 0-8.42 14.82L2.3 22l5.3-1.39A9.8 9.8 0 1 0 12.04 2Zm0 17.8a8 8 0 0 1-4.08-1.12l-.3-.18-3.15.83.84-3.07-.2-.31a8 8 0 1 1 6.9 3.85Zm4.39-5.98c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.18-.71-.63-1.19-1.42-1.33-1.66-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.47-.39-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.31.98 2.47c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.1.16 1.51.1.46-.07 1.43-.58 1.63-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" /></svg>
              Chat on WhatsApp
            </a>
            <p>Share your requirements and deadline — we confirm scope before you pay.</p>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-info">
            <p>&copy; 2026 Willibabs Digital Solutions. All rights reserved.</p>
            <nav className="footer-legal-links" aria-label="Legal information">
              <Link href="/privacy-policy">Privacy Policy</Link>
              <Link href="/terms-of-service">Terms of Service</Link>
            </nav>
          </div>
          <div className="footer-bottom-actions">
            <span>Programming &amp; Tech Marketplace by Willibabs</span>
            <Link className="button primary" href="/tech-marketplace#gigs">Browse Gigs</Link>
          </div>
        </div>
        </> : <>
        <div className="footer-main">
          <div className="footer-brand">
            <Link className="footer-logo" href="/" aria-label="Willibabs Digital Solutions home">
              <span><img src="/wd-mark.png" alt="" width="38" height="20" /></span>
              <strong>Willibabs Digital<br />Solutions</strong>
            </Link>
            <p>Digital solutions for businesses, startups, and researchers.</p>
            <div className="footer-social" role="group" aria-label="Social media platforms">
              <span className="footer-social-icon facebook" role="img" aria-label="Facebook">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.2 21v-8.2H16l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.8-.1-1.7-.2-2.6-.2-2.6 0-4.4 1.6-4.4 4.5v2.2H6.7v3.2h2.8V21h3.7Z" /></svg>
              </span>
              <span className="footer-social-icon whatsapp" role="img" aria-label="WhatsApp">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2a9.8 9.8 0 0 0-8.42 14.82L2.3 22l5.3-1.39A9.8 9.8 0 1 0 12.04 2Zm0 17.8a8 8 0 0 1-4.08-1.12l-.3-.18-3.15.83.84-3.07-.2-.31a8 8 0 1 1 6.9 3.85Zm4.39-5.98c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.18-.71-.63-1.19-1.42-1.33-1.66-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.47-.39-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.31.98 2.47c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.1.16 1.51.1.46-.07 1.43-.58 1.63-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" /></svg>
              </span>
              <span className="footer-social-icon linkedin" role="img" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.2 7.9H2.1V22h3.1V7.9ZM3.65 2A1.82 1.82 0 1 0 3.7 5.64 1.82 1.82 0 0 0 3.65 2ZM22 13.92c0-4.25-2.27-6.23-5.3-6.23a4.57 4.57 0 0 0-4.1 2.26V7.9H9.5V22h3.1v-7c0-1.85.35-3.64 2.65-3.64 2.27 0 2.3 2.11 2.3 3.76V22H22v-8.08Z" /></svg>
              </span>
              <span className="footer-social-icon tiktok" role="img" aria-label="TikTok">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.6 6.2a5.2 5.2 0 0 1-3.2-4.7h-3.5v14.1a2.95 2.95 0 1 1-2.95-2.95c.38 0 .75.07 1.08.2V9.27a6.5 6.5 0 1 0 5.37 6.4V8.5a8.65 8.65 0 0 0 5.05 1.62V6.65c-.63 0-1.25-.15-1.85-.45Z" /></svg>
              </span>
              <span className="footer-social-icon instagram" role="img" aria-label="Instagram">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-3.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" /></svg>
              </span>
            </div>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            <h2>Explore</h2>
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/portfolio">Portfolio</Link>
            <Link href="/contact">Contact</Link>
          </nav>

          <nav className="footer-links" aria-label="Footer services">
            <h2>Services</h2>
            <Link href="/services">Web &amp; Software</Link>
            <Link href="/services">Fintech Solutions</Link>
            <Link href="/services">AI Automation</Link>
            <Link href="/writing-samples">Research Support</Link>
          </nav>

          <div className="footer-contact">
            <h2>Contact</h2>
            <a className="footer-email" href="mailto:info@willibabsdigitalsolutions.com">
              info@willibabsdigitalsolutions.com
            </a>
            <p>Based in Nigeria, we work remotely with clients worldwide.</p>
            <p>Replies within 24 hours.</p>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-info">
            <p>&copy; 2026 Willibabs Digital Solutions. All rights reserved.</p>
            <nav className="footer-legal-links" aria-label="Legal information">
              <Link href="/privacy-policy">Privacy Policy</Link>
              <Link href="/terms-of-service">Terms of Service</Link>
            </nav>
          </div>
          <div className="footer-bottom-actions">
            <span>Websites · Software · Automation · Research</span>
            <Link className="button primary" href="/contact">Start a Project</Link>
          </div>
        </div>
        </>}
      </div>
    </footer>
  );
}

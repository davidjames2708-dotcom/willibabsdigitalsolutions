"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/insights", label: "Blog / Insights" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <nav className="nav" aria-label="Primary navigation">
        <Link className="brand" href="/" aria-label="Willibabs Digital Solutions home">
          <img className="brand-logo" src="/willibabs-logo-white.png" alt="Willibabs Digital Solutions" />
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-label="Open navigation menu"
          aria-expanded="false"
          aria-controls="primary-menu"
          data-nav-toggle
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className="nav-links" id="primary-menu" data-nav-menu>
          {navItems.map((item) => (
            item.disabled ? (
              <span className="nav-links-static" aria-disabled="true" key={item.label}>
                <span>{item.label}</span>
                <small className="nav-coming-soon">Coming Soon</small>
              </span>
            ) : (
              <Link
                key={item.href}
                className={pathname === item.href ? "is-active" : undefined}
                href={item.href}
                data-nav-link
              >
                {item.label}
              </Link>
            )
          ))}
          <details className="nav-dropdown">
            <summary>Marketplaces</summary>
            <div className="nav-dropdown-menu">
              <Link href="/tech-marketplace">
                <span className="nav-drop-icon nav-drop-icon-web" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg></span>
                <span className="nav-drop-text"><strong><small className="nav-live">Live</small> Programming &amp; Tech Marketplace</strong><em>Websites, web apps, custom software &amp; automation</em></span>
                <span className="nav-drop-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg></span>
              </Link>
              <span className="nav-links-static" aria-disabled="true">
                <span className="nav-drop-icon nav-drop-icon-marketing" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></svg></span>
                <span className="nav-drop-text"><strong>Digital Marketing Marketplace</strong><em>SEO, social media, ads &amp; brand growth</em></span>
                <small className="nav-coming-soon">Coming Soon</small>
              </span>
              <span className="nav-links-static" aria-disabled="true">
                <span className="nav-drop-icon nav-drop-icon-video" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" /></svg></span>
                <span className="nav-drop-text"><strong>Video &amp; Content Creation Marketplace</strong><em>Video editing, animation, design &amp; content</em></span>
                <small className="nav-coming-soon">Coming Soon</small>
              </span>
              <Link href="/research-marketplace">
                <span className="nav-drop-icon nav-drop-icon-research" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.5" y2="16.5" /></svg></span>
                <span className="nav-drop-text"><strong><small className="nav-live">Live</small> Research Marketplace</strong><em>20+ academic &amp; professional gigs</em></span>
                <span className="nav-drop-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg></span>
              </Link>
            </div>
          </details>
          <Link
            className={pathname === "/contact" ? "is-active" : undefined}
            href="/contact"
            data-nav-link
          >
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}

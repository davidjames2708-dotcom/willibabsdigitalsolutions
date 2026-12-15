"use client";

import { useState } from "react";

export default function ShareButtons() {
  const [copied, setCopied] = useState(false);

  const open = (url) => {
    window.open(url, "_blank", "noopener,noreferrer,width=640,height=560");
  };

  const pageUrl = () => encodeURIComponent(window.location.href);
  const pageTitle = () => encodeURIComponent(document.title.replace(/ *\| *Willibabs.*$/, ""));

  const shareWhatsApp = () => open(`https://wa.me/?text=${pageTitle()}%20${pageUrl()}`);
  const shareFacebook = () => open(`https://www.facebook.com/sharer/sharer.php?u=${pageUrl()}`);
  const shareX = () => open(`https://twitter.com/intent/tweet?url=${pageUrl()}&text=${pageTitle()}`);
  const shareLinkedIn = () => open(`https://www.linkedin.com/sharing/share-offsite/?url=${pageUrl()}`);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      const input = document.createElement("input");
      input.value = window.location.href;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="research-share-buttons" aria-label="Share this gig">
      <span className="research-share-label">Share this gig</span>
      <button type="button" className="research-share-whatsapp" onClick={shareWhatsApp} aria-label="Share this gig on WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.5 14.2c-.2.7-1.3 1.3-1.9 1.4-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-2.9-1.3-4.8-4.2-5-4.4-.1-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5s.8 1.9.8 2c.1.1.1.3 0 .5-.3.6-.7.9-.5 1.2.7 1.2 1.6 2 2.8 2.6.3.2.5.1.7-.1l.9-1c.2-.3.4-.2.7-.1l2 .9c.3.2.5.2.6.4 0 .1 0 .8-.6 1.6z" fill="currentColor"/></svg>
        WhatsApp
      </button>
      <button type="button" className="research-share-facebook" onClick={shareFacebook} aria-label="Share this gig on Facebook">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.2-1.5 1.5-1.5h1.4V4.9c-.3 0-1.1-.1-2.1-.1-2.1 0-3.6 1.3-3.6 3.7V11H8.2v3h2.5v7h2.8z" fill="currentColor"/></svg>
        Facebook
      </button>
      <button type="button" className="research-share-x" onClick={shareX} aria-label="Share this gig on X">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.3 4h2.6l-5.7 6.6L21 20h-5.3l-4.1-5.4L6.8 20H4.2l6.1-7L3.6 4H9l3.7 4.9L17.3 4zm-.9 14.4h1.4L7.1 5.5H5.6l10.8 12.9z" fill="currentColor"/></svg>
        X
      </button>
      <button type="button" className="research-share-linkedin" onClick={shareLinkedIn} aria-label="Share this gig on LinkedIn">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 8.8v10.4H3.4V8.8h3.1zM4.9 3.5a1.8 1.8 0 1 1 0 3.7 1.8 1.8 0 0 1 0-3.7zM9.4 19.2h3.1v-5.6c0-1.3.5-2.2 1.7-2.2 1.1 0 1.6.8 1.6 2.2v5.6h3.1v-6c0-2.9-1.5-4.3-3.7-4.3-1.7 0-2.5 1-2.9 1.6V8.8H9.4v10.4z" fill="currentColor"/></svg>
        LinkedIn
      </button>
      <button type="button" className="research-share-copy" onClick={copyLink} aria-label="Copy the link to this gig">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        {copied ? "Link copied" : "Copy link"}
      </button>
    </div>
  );
}

export function CardShareButtons({ path, title }) {
  const [copied, setCopied] = useState(false);
  const abs = `https://willibabsdigitalsolutions.com${path}`;
  const enc = encodeURIComponent(abs);
  const text = encodeURIComponent(title);
  const open = (url) => window.open(url, "_blank", "noopener,noreferrer,width=640,height=560");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(abs);
    } catch {
      const input = document.createElement("input");
      input.value = abs;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="research-card-share" aria-label="Share this gig">
      <button type="button" className="research-share-whatsapp" title="Share on WhatsApp" aria-label="Share on WhatsApp" onClick={() => open(`https://wa.me/?text=${text}%20${enc}`)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.5 14.2c-.2.7-1.3 1.3-1.9 1.4-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-2.9-1.3-4.8-4.2-5-4.4-.1-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5s.8 1.9.8 2c.1.1.1.3 0 .5-.3.6-.7.9-.5 1.2.7 1.2 1.6 2 2.8 2.6.3.2.5.1.7-.1l.9-1c.2-.3.4-.2.7-.1l2 .9c.3.2.5.2.6.4 0 .1 0 .8-.6 1.6z" fill="currentColor"/></svg>
      </button>
      <button type="button" className="research-share-facebook" title="Share on Facebook" aria-label="Share on Facebook" onClick={() => open(`https://www.facebook.com/sharer/sharer.php?u=${enc}`)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.2-1.5 1.5-1.5h1.4V4.9c-.3 0-1.1-.1-2.1-.1-2.1 0-3.6 1.3-3.6 3.7V11H8.2v3h2.5v7h2.8z" fill="currentColor"/></svg>
      </button>
      <button type="button" className="research-share-x" title="Share on X" aria-label="Share on X" onClick={() => open(`https://twitter.com/intent/tweet?url=${enc}&text=${text}`)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.3 4h2.6l-5.7 6.6L21 20h-5.3l-4.1-5.4L6.8 20H4.2l6.1-7L3.6 4H9l3.7 4.9L17.3 4zm-.9 14.4h1.4L7.1 5.5H5.6l10.8 12.9z" fill="currentColor"/></svg>
      </button>
      <button type="button" className="research-share-linkedin" title="Share on LinkedIn" aria-label="Share on LinkedIn" onClick={() => open(`https://www.linkedin.com/sharing/share-offsite/?url=${enc}`)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 8.8v10.4H3.4V8.8h3.1zM4.9 3.5a1.8 1.8 0 1 1 0 3.7 1.8 1.8 0 0 1 0-3.7zM9.4 19.2h3.1v-5.6c0-1.3.5-2.2 1.7-2.2 1.1 0 1.6.8 1.6 2.2v5.6h3.1v-6c0-2.9-1.5-4.3-3.7-4.3-1.7 0-2.5 1-2.9 1.6V8.8H9.4v10.4z" fill="currentColor"/></svg>
      </button>
      <button type="button" className="research-share-copy research-card-copy-pill" title={copied ? "Link copied" : "Copy gig link"} aria-label="Copy gig link" onClick={copy}>
        {copied
          ? <><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5 9.5 18 20 6.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/></svg><span>Copied</span></>
          : <><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg><span>Copy link</span></>}
      </button>
    </div>
  );
}

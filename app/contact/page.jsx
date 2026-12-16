import Link from "next/link";
import ContactForm from "./contact-form";
import "./contact.css";

export const metadata = {
  title: "Contact | Willibabs Digital Solutions",
};

export default function ContactPage() {
  return (
    <div className="contact-page">
      <main>
          <section className="page-hero contact-page-hero">
            <p className="eyebrow">Contact</p>
            <h1>Tell us what you’re looking to build.</h1>
            <p className="lead">
              Share your idea, goals, and preferred timeline. We’ll review your message and get back to you with clear next steps.
            </p>
          </section>
      
          <section className="contact-page-form-section" id="contact">
            <div className="contact-page-copy">
              <p className="eyebrow">Contact</p>
              <h2>Tell us what you want to build.</h2>
              <p>
                Share your idea, deadline, and the service you need. We will review the details and reply with clear next steps, practical advice, and a realistic project estimate.
              </p>
              <div className="contact-details">
                <span>Response within 24 hours</span>
                <span>Clear scope before work begins</span>
                <span>Email-first follow-up for international clients</span>
                <span>Available for clients in the UK, US, Canada, Europe, Africa, and other international markets</span>
              </div>
              <div className="contact-proof" aria-label="Project confidence highlights">
                <div>
                  <strong>30+</strong>
                  <span>Projects handled</span>
                </div>
                <div>
                  <strong>6</strong>
                  <span>Service areas</span>
                </div>
                <div>
                  <strong>24h</strong>
                  <span>Fast response</span>
                </div>
              </div>
            </div>
      
            <ContactForm />
          </section>
        </main>
    </div>
  );
}

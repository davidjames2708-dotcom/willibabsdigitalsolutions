import Link from "next/link";
import BookingPackageSelector from "./booking-package-selector";
import "../../../research-marketplace/research-marketplace.css";
import ShareButtons from "../../../research-marketplace/share-buttons";

export const metadata = {
  title: "Booking and Appointment Website Development | Willibabs Digital Solutions",
  description: "Booking and appointment website development — easy booking, real-time appointments, custom solutions, secure and reliable, tested in a controlled staging environment.",
  openGraph: {
    title: "Booking and Appointment Website Development | Willibabs Digital Solutions",
    description: "Booking and appointment website development — easy booking, real-time appointments, custom solutions, secure and reliable, tested in a controlled staging environment.",
    url: "https://willibabsdigitalsolutions.com/tech-marketplace/gigs/booking-appointment-website",
    type: "website",
    siteName: "Willibabs Digital Solutions",
    images: [{ url: "/tech-gig-image-15.png", alt: "Booking and appointment website development service artwork" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Booking and Appointment Website Development | Willibabs Digital Solutions",
    description: "Booking and appointment website development — easy booking, real-time appointments, custom solutions, secure and reliable, tested in a controlled staging environment.",
    images: ["/tech-gig-image-15.png"],
  },
};

const faqs = [
  ["What is included in booking and appointment website development?", "Every package starts with defining user roles, workflows and acceptance criteria — who books, who approves, how slots and cancellations work. Standard adds development of the agreed core features and admin controls, and Premium adds testing of payments or bookings in a controlled staging environment so your system launches already proven."],
  ["What do you need from me before you start?", "A clear picture of how booking should work for your business — the services or slots clients can book, your availability rules, whether payment is taken at booking, and examples of booking sites you like. Message us before ordering and we will shape the exact scope together."],
  ["Will my site work on mobile devices?", "Yes. Responsive layouts are part of every package — most clients book from their phones, so your booking system will work properly on phones, tablets, and desktop computers from day one."],
  ["Can you adjust the package for a larger or more complex project?", "Yes. The packages are starting points, not cages. If your booking system needs more than ten pages or advanced scoped modules, multiple staff calendars, or custom integrations beyond the Premium scope, message us first — we will shape a custom scope, timeline, and quote around your exact requirements."],
  ["Are hosting, domains, and subscriptions included?", "Not unless agreed. Hosting, domains, paid themes, premium plugins, payment-gateway fees, SMS or email notification services, and external subscriptions are separate — as are any third-party fees, licensing costs, or advertising budgets. We will always tell you upfront what your project requires so there are no surprises."],
];

export default function BookingAppointmentWebsiteGig() {
  return <main className="research-marketplace research-gig-detail">
    <nav className="research-gig-breadcrumb"><Link href="/">Home</Link><span>&#8250;</span><Link href="/tech-marketplace">Tech Marketplace</Link><span>&#8250;</span><span>Website Development</span></nav>
    <div className="research-gig-detail-layout">
      <div className="research-gig-detail-main">
        <div className="research-gig-detail-cover"><img src="/tech-gig-image-15.png" alt="Booking and appointment website development service artwork" /></div>
        <div className="research-gig-detail-title"><h1>I will develop a booking and appointment website</h1><ShareButtons /></div>
        <section className="research-gig-content-section">
          <h2>About This Gig</h2>
          <p><strong>Your business deserves a fast, accessible site that serves real visitors.</strong> I offer scoped work on booking and appointment website development.</p>
          <h3>WHAT THIS SERVICE INCLUDES:</h3>
          <ul className="research-gig-bullet-list">
            <li>Define user roles, workflows and acceptance criteria.</li>
            <li>Develop the agreed core features and admin controls.</li>
            <li>Test payments or bookings in a controlled staging environment.</li>
            <li>Deliver the agreed files with a clear scope and completion checklist.</li>
          </ul>
          <p><strong>Deliverables:</strong> Responsive site pages, source/theme files and a launch checklist.</p>
          <p>Hosting, domains, paid themes and external subscriptions are not included unless agreed. Any third-party fees, official charges, advertising budgets, subscriptions or licensing costs must be agreed separately.</p>
          <p><Link href="/contact?project=Booking%20and%20appointment%20website"><strong>Please message me</strong></Link> with your materials and desired scope before placing an order.</p>
        </section>
        <section className="research-gig-content-section research-faq" aria-labelledby="booking-faq-title"><div className="research-faq-heading"><h2 id="booking-faq-title">Frequently Asked Questions</h2></div><div className="research-faq-grid">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      </div>
      <BookingPackageSelector />
    </div>
  </main>;
}

import LegalPageLayout from "../../components/LegalPageLayout";

export const metadata = {
  title: "Privacy Policy | Willibabs Digital Solutions",
  description:
    "Privacy Policy for Willibabs Digital Solutions' websites, marketplaces, digital services, project requests, and customer communications.",
};

const sections = [
  {
    title: "Introduction",
    content: (
      <>
        <p>Welcome to Willibabs Digital Solutions</p>
        <p>
          This Privacy Policy explains how we collect, use, store, protect and share personal information when you visit our website, use our Research Marketplace or Programming &amp; Tech Marketplace, submit a project request or communicate with us.
        </p>
        <p>
          Our marketplaces operate through a managed-service model. Customers submit project requests directly to Willibabs, and we coordinate the professionals required to execute approved projects.
        </p>
        <p>We respect your privacy and are committed to handling your information responsibly.</p>
      </>
    ),
  },
  {
    title: "Information We Collect",
    content: (
      <>
        <p>When you submit a project request or contact us, we may collect:</p>
        <ul>
          <li>Full name.</li>
          <li>Email address.</li>
          <li>Country of residence.</li>
          <li>Phone number, where provided.</li>
          <li>Project requirements and descriptions.</li>
          <li>Documents, files, research materials, technical specifications and other attachments you upload.</li>
          <li>Communications between you and Willibabs.</li>
          <li>Payment status and transaction references.</li>
        </ul>
        <p>
          We may also collect certain technical information when you visit our website, such as your IP address, browser type, device information and website usage data, depending on the technologies we use.
        </p>
      </>
    ),
  },
  {
    title: "How We Use Your Information",
    content: (
      <>
        <p>We use collected information to:</p>
        <ul>
          <li>Receive and review project requests.</li>
          <li>Understand your requirements and determine whether we can provide the requested service.</li>
          <li>Prepare quotations and invoices.</li>
          <li>Communicate with you about your project.</li>
          <li>Coordinate qualified professionals to execute approved projects.</li>
          <li>Monitor project progress and review deliverables.</li>
          <li>Deliver completed projects.</li>
          <li>Process and verify payments.</li>
          <li>Handle customer support, complaints, revisions and refund requests.</li>
          <li>Improve our website, services and customer experience.</li>
          <li>Comply with applicable legal and regulatory obligations.</li>
        </ul>
      </>
    ),
  },
  {
    title: "Sharing Your Information",
    content: (
      <>
        <p>Willibabs does not sell your personal information to third parties.</p>
        <p>However, we may share relevant information with trusted parties where necessary to operate our services.</p>
        <p>These may include:</p>
        <p>
          <strong>Assigned professionals:</strong> We may share relevant project requirements and files with qualified researchers, developers or other professionals engaged to execute your project. They are expected to handle the information confidentially and use it only for the assigned work.
        </p>
        <p>
          <strong>Payment providers:</strong> We may use third-party payment providers, including Payoneer or Paystack, to issue invoices, receive payments or process eligible refunds. Payment processing is subject to the relevant provider&apos;s terms and privacy policy.
        </p>
        <p>
          <strong>Technology providers:</strong> We may use website hosting providers, email services and other technical service providers to operate our website, receive project submissions and communicate with customers.
        </p>
        <p>We only intend to share information reasonably necessary for the relevant purpose.</p>
      </>
    ),
  },
  {
    title: "Confidentiality of Project Materials",
    content: (
      <>
        <p>
          We understand that customers may submit unpublished research, academic documents, business information, source code, software specifications and other confidential materials.
        </p>
        <p>
          We take reasonable steps to restrict access to project materials to authorised people who need the information to perform their responsibilities.
        </p>
        <p>
          Professionals engaged for projects are expected to maintain confidentiality and must not use customer materials for unrelated purposes or disclose them without authorisation, except where legally required.
        </p>
        <p>
          Customers should avoid uploading passwords, payment card details or other highly sensitive information unless specifically necessary and requested through an appropriate secure process.
        </p>
      </>
    ),
  },
  {
    title: "Payment Information",
    content: (
      <>
        <p>Payments may be processed through third-party payment providers.</p>
        <p>Willibabs may receive payment confirmations, transaction references, payment status and other relevant transaction information.</p>
        <p>
          Unless expressly stated otherwise, we do not collect or store your complete payment card details. Such information is handled by the payment provider under its own security and privacy arrangements.
        </p>
      </>
    ),
  },
  {
    title: "Data Storage and Security",
    content: (
      <>
        <p>
          We use reasonable technical and organisational measures intended to protect personal information and project materials against unauthorised access, loss, misuse, alteration or disclosure.
        </p>
        <p>Information may be stored or processed through our website hosting, business email and other service providers.</p>
        <p>
          No online transmission or storage system can be guaranteed to be completely secure. We therefore encourage customers to avoid submitting unnecessary sensitive information.
        </p>
      </>
    ),
  },
  {
    title: "International Data Processing",
    content: (
      <>
        <p>
          Because Willibabs serves customers in different countries and may engage professionals in different locations, relevant project information may be processed or accessed across national borders.
        </p>
        <p>
          Where this happens, we will take reasonable steps to ensure that appropriate safeguards are in place in accordance with applicable data protection requirements.
        </p>
      </>
    ),
  },
  {
    title: "How Long We Keep Your Information",
    content: (
      <>
        <p>
          We retain personal information and project materials only for as long as reasonably necessary for the purposes described in this policy, including project delivery, customer support, recordkeeping, dispute resolution and legal compliance.
        </p>
        <p>The retention period may depend on the type of information, the nature of the project and applicable legal requirements.</p>
        <p>
          Where information is no longer required, we will take reasonable steps to delete it or securely dispose of it, subject to lawful retention requirements and legitimate business needs.
        </p>
      </>
    ),
  },
  {
    title: "Your Privacy Rights",
    content: (
      <>
        <p>Subject to applicable law, you may have the right to:</p>
        <ul>
          <li>Request access to personal information we hold about you.</li>
          <li>Request correction of inaccurate information.</li>
          <li>Request deletion of personal information where legally applicable.</li>
          <li>Object to or request restriction of certain processing.</li>
          <li>Withdraw consent where processing is based on consent.</li>
          <li>Request information about how your personal data is used.</li>
        </ul>
        <p>To exercise these rights, contact us using the details below. We may need to verify your identity before responding.</p>
      </>
    ),
  },
  {
    title: "Cookies and Website Technologies",
    content: (
      <>
        <p>
          Our website may use cookies or similar technologies to support website functionality, improve performance, understand website usage and enhance user experience.
        </p>
        <p>You can manage cookies through your browser settings. Certain website features may not function properly if essential cookies are disabled.</p>
        <p>Where required, we will request consent for non-essential cookies.</p>
      </>
    ),
  },
  {
    title: "Third-Party Websites",
    content: (
      <>
        <p>
          Our website may contain links to external websites or services. We are not responsible for the privacy practices, content or security of third-party websites.
        </p>
        <p>We encourage you to review their privacy policies before sharing personal information with them.</p>
      </>
    ),
  },
  {
    title: "Changes to This Policy",
    content: (
      <>
        <p>
          We may update this Privacy Policy from time to time to reflect changes in our services, technology, business practices or legal obligations.
        </p>
        <p>Updated versions will be published on our website with a revised &quot;Last Updated&quot; date.</p>
      </>
    ),
  },
  {
    title: "Contact Us",
    content: (
      <>
        <p>For privacy-related questions, requests or complaints, please contact:</p>
        <p><strong>Willibabs Digital Solutions</strong></p>
        <p>
          Website: <a href="https://www.willibabsdigitalsolutions.com/" target="_blank" rel="noreferrer">https://www.willibabsdigitalsolutions.com/</a><br />
          Email: <a href="mailto:info@willibabsdigitalsolutions.com">info@willibabsdigitalsolutions.com</a><br />
          WhatsApp: 08067076406
        </p>
        <p>We will review and respond to privacy requests in accordance with applicable law.</p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      intro="Willibabs Digital Solutions operates a managed-service marketplace for research, programming, technology, and related digital services. This policy applies across our website, services, project requests, and customer communications."
      sections={sections}
      meta={["Effective January 3, 2027", "Last updated January 3, 2027", "Willibabs Digital Solutions · Nigeria"]}
      className="privacy-policy-page"
    />
  );
}

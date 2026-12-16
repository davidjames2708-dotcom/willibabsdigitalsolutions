"use client";

import { upload } from "@vercel/blob/client";
import { useState } from "react";
import "./contact-upload.css";

const MAX_FILES = 8;
const MAX_FILE_SIZE = 25 * 1024 * 1024;

function formatSize(bytes) {
  if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export default function ContactForm({ className = "contact-page-form contact-form" }) {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [files, setFiles] = useState([]);

  function addFiles(fileList) {
    const incoming = Array.from(fileList || []);
    setFiles((current) => {
      const next = [...current];
      for (const file of incoming) {
        if (file.size > MAX_FILE_SIZE) {
          setStatus(`"${file.name}" is larger than 25 MB and was not added.`);
          continue;
        }
        if (next.length >= MAX_FILES) {
          setStatus(`You can attach up to ${MAX_FILES} documents.`);
          break;
        }
        if (!next.some((item) => item.name === file.name && item.size === file.size)) {
          next.push(file);
        }
      }
      return next;
    });
  }

  async function submitRequest(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setSending(true);
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    try {
      if (files.length) {
        payload.attachments = [];
        for (let index = 0; index < files.length; index += 1) {
          setStatus(`Uploading document ${index + 1} of ${files.length}...`);
          const blob = await upload(files[index].name, files[index], {
            access: "public",
            handleUploadUrl: "/api/upload",
            onUploadProgress: (progress) => {
              const pct = Math.round(progress.percentage);
              setStatus(pct >= 98 ? `Uploading document ${index + 1} of ${files.length} — finishing up, please hold on...` : `Uploading document ${index + 1} of ${files.length} — ${pct}%`);
            }
          });
          payload.attachments.push({ url: blob.url, name: files[index].name, size: files[index].size });
        }
      }
      setStatus("Sending your project request...");
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || "Email could not be sent. Please try again.");
      form.reset();
      setFiles([]);
      setStatus(result.message || "Project request sent successfully.");
    } catch (error) {
      setStatus(error.message || "Email could not be sent. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form className={className} data-contact-form data-react-form onSubmit={submitRequest}>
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
        <select name="service" required defaultValue="Website development">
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
        <select name="budget" required defaultValue="">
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
        <select name="timeline" required defaultValue="">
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
        <select name="contact_method" required defaultValue="Email">
          <option>Email</option>
          <option>WhatsApp</option>
          <option>Video call</option>
        </select>
      </label>
      <label>
        Project details
        <textarea name="message" rows="5" placeholder="Tell us what you want to build, your deadline, and any important features" required></textarea>
      </label>
      <div className="order-upload">
        <span className="order-upload-label">Supporting documents <em>(optional)</em></span>
        <label
          className="order-upload-drop"
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => { event.preventDefault(); addFiles(event.dataTransfer.files); }}
        >
          <input
            type="file"
            multiple
            hidden
            onChange={(event) => { addFiles(event.target.files); event.target.value = ""; }}
          />
          <span>Click to upload or drag your files here — any document type, up to 25 MB each</span>
        </label>
        {files.length > 0 && (
          <ul className="order-upload-list">
            {files.map((file, index) => (
              <li key={`${file.name}-${index}`}>
                <span className="order-upload-name">{file.name}</span>
                <small>{formatSize(file.size)}</small>
                <button type="button" onClick={() => setFiles((current) => current.filter((_, item) => item !== index))} aria-label={`Remove ${file.name}`}>Remove</button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <button className="button primary" type="submit" disabled={sending}>{sending ? "Sending..." : "Send Project Request"}</button>
      <p className="form-status" data-form-status role="status" aria-live="polite">{status}</p>
    </form>
  );
}

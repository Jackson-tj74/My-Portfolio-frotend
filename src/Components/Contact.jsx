import { useState } from "react";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { APIsRequestService } from "../Services/APIsRequestService";
import { toast } from "react-toastify";

const initialForm = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 3) next.name = "Enter your name (at least 3 characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Enter a valid email address.";
    if (!form.subject.trim()) next.subject = "Add a subject for your message.";
    if (form.message.trim().length < 10) next.message = "Please write at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading || !validate()) return;
    setLoading(true);
    try {
      const subject = form.subject.trim();
      const response = await APIsRequestService.contactUsAPI({
        name: form.name.trim(),
        email: form.email.trim(),
        service: ["Web Development", "Cloud Solutions"].includes(subject) ? subject : "Other",
        message: `Subject: ${subject}\n\n${form.message.trim()}`,
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || payload.message || "Unable to send your message");
      if (payload.emailDelivered === false) {
        toast.info("Your message was received. The email notification is delayed.");
      } else {
        toast.success("Your message has been sent. Thank you for reaching out.");
      }
      setForm(initialForm);
    } catch (error) {
      toast.error(error.message || "Unable to send your message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const fieldClass = (field) => `contact-field${errors[field] ? " is-invalid" : ""}`;

  return (
    <section id="contact" className="content-section contact-section">
      <div className="page-width contact-layout">
        <div className="contact-copy">
          <p className="eyebrow">06 / Contact</p>
          <h2>Have a useful problem to solve?</h2>
          <p>Tell me a little about what you’re building, and I’ll get back to you.</p>
          <a className="contact-email" href="mailto:tuyikundejackson74@email.com"><Mail size={18} aria-hidden="true" /> tuyikundejackson74@email.com</a>
          <nav className="contact-socials" aria-label="Contact and social links">
            <a href="https://github.com/Jackson-tj74" target="_blank" rel="noreferrer"><Github size={18} aria-hidden="true" /> GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
            <a href="https://linkedin.com/in/tuyikunde-jackson" target="_blank" rel="noreferrer"><Linkedin size={18} aria-hidden="true" /> LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
          </nav>
        </div>

        <form onSubmit={handleSubmit} noValidate className="contact-form">
          <div className="contact-fields-row">
            <div className="contact-field-wrap">
              <label htmlFor="contact-name">Your name</label>
              <input id="contact-name" name="name" type="text" autoComplete="name" maxLength={50} value={form.name} onChange={update("name")} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined} className={fieldClass("name")} />
              {errors.name && <p id="contact-name-error" className="field-error">{errors.name}</p>}
            </div>
            <div className="contact-field-wrap">
              <label htmlFor="contact-email">Email address</label>
              <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={180} value={form.email} onChange={update("email")} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} className={fieldClass("email")} />
              {errors.email && <p id="contact-email-error" className="field-error">{errors.email}</p>}
            </div>
          </div>
          <div className="contact-field-wrap">
            <label htmlFor="contact-subject">Subject</label>
            <input id="contact-subject" name="subject" type="text" maxLength={80} value={form.subject} onChange={update("subject")} aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? "contact-subject-error" : undefined} className={fieldClass("subject")} />
            {errors.subject && <p id="contact-subject-error" className="field-error">{errors.subject}</p>}
          </div>
          <div className="contact-field-wrap">
            <label htmlFor="contact-message">How can I help?</label>
            <textarea id="contact-message" name="message" rows={5} maxLength={400} value={form.message} onChange={update("message")} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : "contact-message-count"} className={fieldClass("message")} />
            <div className="contact-field-meta">
              {errors.message ? <p id="contact-message-error" className="field-error">{errors.message}</p> : <span id="contact-message-count">{form.message.length}/400</span>}
            </div>
          </div>
          <button type="submit" disabled={loading} className="button button--dark contact-submit">
            {loading ? "Sending…" : "Send message"}<ArrowUpRight size={17} aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  );
}

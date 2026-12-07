import { useState } from "react";
import { Mail, MapPin } from "lucide-react";
import { APIsRequestService } from "../Services/APIsRequestService";
import { toast } from "react-toastify";

const initialForm = { name: "", email: "", service: "", message: "" };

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
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    if (!form.service) next.service = "Choose the service you are interested in.";
    if (form.message.trim().length < 10) next.message = "Please write at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const response = await APIsRequestService.contactUsAPI({
        name: form.name.trim(),
        email: form.email.trim(),
        service: form.service,
        message: form.message.trim(),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || data.message || "Failed to send message");
      toast.success("Message sent successfully. Jackson will get back to you soon.");
      setForm(initialForm);
    } catch (error) {
      toast.error(error.message || "Unable to send your message. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  const fieldClass = (field) =>
    `w-full rounded-2xl border bg-gray-50 p-4 text-gray-900 outline-none transition focus:bg-white focus:ring-2 ${errors[field]
      ? "border-red-400 focus:ring-red-200"
      : "border-gray-200 focus:ring-green-500 focus:ring-green-200"}`;

  return (
    <section className="min-h-screen px-6 py-16 md:px-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-start md:gap-16">
        <div className="space-y-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">Get in touch</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl">
            Let’s create{" "}
            <Link to="/login" className="text-green-600 hover:text-green-700">
              something amazing.
            </Link>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-gray-600">
            Have a project idea or looking to collaborate? Send a message and I’ll respond within 24 hours.
          </p>
        </div>
        <div className="space-y-4 text-sm text-gray-600">
          <a
            className="flex items-center gap-3 rounded-2xl border border-green-100 bg-green-50/60 p-4 transition hover:bg-green-50"
            href="mailto:tuyikundejackson74@email.com"
          >
            <Mail className="text-green-700" size={20} />
            <span>tuyikundejackson74@email.com</span>
          </a>
          <div className="flex items-center gap-3 rounded-2xl border border-green-100 bg-green-50/60 p-4">
            <MapPin className="text-green-700" size={20} />
            <span>Kigali, Rwanda · Available for remote collaboration</span>
          </div>
        </div>
        <div className="rounded-[32px] border border-green-100 bg-white p-6 shadow-xl sm:p-10">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-bold text-gray-700">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={update("name")}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  className={fieldClass("name")}
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-1 text-sm text-red-600">
                    {errors.name}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-bold text-gray-700">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={update("email")}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  className={fieldClass("email")}
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-1 text-sm text-red-600">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>
            <div>
              <label htmlFor="contact-service" className="mb-2 block text-sm font-bold text-gray-700">
                Service needed
              </label>
              <select
                id="contact-service"
                value={form.service}
                onChange={update("service")}
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? "contact-service-error" : undefined}
                className={fieldClass("service")}
              >
                <option value="">Select a service</option>
                <option value="Web Development">Sofware Development</option>
                <option value="Other">Other</option>
              </select>
              {errors.service && (
                <p id="contact-service-error" className="mt-1 text-sm text-red-600">
                  {errors.service}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="contact-message" className="mb-2 block text-sm font-bold text-gray-700">
                Tell me about your project
              </label>
              <textarea
                id="contact-message"
                rows="5"
                value={form.message}
                onChange={update("message")}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                className="w-full rounded-2xl border bg-gray-50 p-4 text-gray-900 outline-none focus:bg-white focus:ring-2 focus:ring-green-500/30 transition-all resize-y"
              />
              {errors.message && (
                <p id="contact-message-error" className="mt-1 text-sm text-red-600">
                  {errors.message}
                </p>
              )}
            </div>
            <p className="text-xs leading-relaxed text-gray-500">
              Your details are used only to respond to this inquiry.
            </p>
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-3 rounded-2xl bg-green-600 py-4 text-lg font-bold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Sending…
                </>
              ) : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, Code2, Layers3, ShieldCheck, X } from "lucide-react";
import { APIsRequestService } from "../Services/APIsRequestService";
import PublicDataNotice from "./PublicDataNotice";

// These offerings reflect the capabilities explicitly described for this portfolio.
const capabilityServices = [
  {
    title: "Full-stack web applications",
    excerpt: "Build complete web applications with responsive interfaces, backend services, APIs, and connected data.",
    data: { details: "From frontend workflows to server routes and database integration, I work across the application to connect the pieces into one useful product." },
  },
  {
    title: "REST APIs and authentication",
    excerpt: "Create API workflows with validation, authentication, and authorization for real application needs.",
    data: { details: "I build Node.js and Express endpoints, validate incoming data, and connect protected application features to their users and roles." },
  },
  {
    title: "React frontend development",
    excerpt: "Turn product needs into responsive, accessible interfaces that work well across screen sizes.",
    data: { details: "I build React interfaces with clear navigation, useful feedback states, and forms that connect to backend services." },
  },
];

const iconMap = { api: Code2, frontend: Code2, fullstack: Layers3, backend: Layers3, security: ShieldCheck };

export default function ServicesSection() {
  const [services, setServices] = useState(capabilityServices);
  const [selectedService, setSelectedService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [contentUnavailable, setContentUnavailable] = useState(false);

  useEffect(() => {
    let active = true;
    APIsRequestService.GetPublicContentAPI("services", { limit: 100 })
      .then(async (response) => {
        if (!response.ok) throw new Error("Services unavailable");
        return response.json();
      })
      .then((payload) => {
        if (active && payload.data?.items?.length) setServices(payload.data.items);
      })
      .catch(() => { if (active) setContentUnavailable(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const closeService = useCallback(() => setSelectedService(null), []);

  return (
    <section id="services" className="content-section services-section">
      <div className="page-width">
        <header className="section-heading section-heading--left">
          <p className="eyebrow">05 / Services</p>
          <h2>Build the pieces into a product.</h2>
          <p>Practical development support from the user interface through the API and data layer.</p>
        </header>

        {contentUnavailable && <PublicDataNotice message="Published service details could not be loaded. Showing the capabilities described in this portfolio." />}
        {loading ? (
          <p className="section-loading" role="status">Loading services…</p>
        ) : (
          <div className="services-list">
            {services.map((service, index) => (
              <article className="service-item" key={service._id || service.title}>
                <span className="service-index">0{index + 1}</span>
                <ServiceIcon service={service} />
                <div className="service-item__copy">
                  <h3>{service.title}</h3>
                  <p>{service.data?.shortDesc || service.data?.description || service.excerpt}</p>
                </div>
                <button type="button" className="service-details-button" onClick={() => setSelectedService(service)} aria-label={`More about ${service.title}`}>
                  Details <ArrowRight size={17} aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        )}
      </div>

      {selectedService && <ServiceDialog service={selectedService} onClose={closeService} />}
    </section>
  );
}

function ServiceIcon({ service }) {
  const data = service.data || {};
  const iconUrl = typeof data.icon === "string" && /^https?:\/\//.test(data.icon) ? data.icon : "";
  const Icon = iconMap[String(data.iconName || "").toLowerCase()] || Code2;
  return (
    <span className="service-item__icon" aria-hidden="true">
      {iconUrl ? <img src={iconUrl} alt="" loading="lazy" /> : <Icon size={22} />}
    </span>
  );
}

function ServiceDialog({ service, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const previous = document.activeElement;
    closeRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll("button, a[href], [tabindex]:not([tabindex='-1'])");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previous?.focus?.();
    };
  }, [onClose]);

  const data = service.data || {};
  const details = data.details || data.longDesc || data.longDescription || data.description || data.shortDesc || service.excerpt;

  return (
    <div className="service-dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="service-dialog-title" className="service-dialog">
        <button ref={closeRef} type="button" onClick={onClose} className="service-dialog__close" aria-label="Close service details"><X size={20} /></button>
        <p className="eyebrow">Service details</p>
        <h2 id="service-dialog-title">{service.title}</h2>
        <p>{details}</p>
        <a className="button button--dark" href="/#contact" onClick={onClose}>Discuss a project <ArrowRight size={17} aria-hidden="true" /></a>
      </section>
    </div>
  );
}

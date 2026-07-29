import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { APIsRequestService } from "../Services/APIsRequestService";

const renderableValue = (value, fallback = "") => (typeof value === "string" || typeof value === "number" ? value : fallback);
const settingValue = (settings, key, fallback) => renderableValue(settings[key] || settings[key.toLowerCase()], fallback);

export default function HomeCard() {
  const [settings, setSettings] = useState({});
  const [services, setServices] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  useEffect(() => {
    Promise.all([
      APIsRequestService.GetPortfolioSettingsAPI().then((response) => response.json()),
      APIsRequestService.GetPublicContentAPI("services", { limit: 3 }).then((response) => response.json()),
      APIsRequestService.GetPublicContentAPI("testimonials", { limit: 6 }).then((response) => response.json()),
    ]).then(([settingsPayload, servicesPayload, testimonialsPayload]) => {
      setSettings(settingsPayload.data || {});
      setServices(servicesPayload.data?.items || []);
      setTestimonials(testimonialsPayload.data?.items || []);
    }).catch(() => {});
  }, []);

  return <div className="font-sans text-gray-900">
    <section className="relative min-h-screen overflow-hidden px-6 md:px-16"><div className="mx-auto grid min-h-screen w-full max-w-7xl items-center gap-12 md:grid-cols-2"><div className="order-2 space-y-6 md:order-1"><h1 className="text-5xl font-extrabold leading-tight md:text-7xl">{settingValue(settings, "heroTitle", "Crafting Digital Stories")}</h1><p className="max-w-lg text-lg text-gray-600">{settingValue(settings, "heroDescription", "I’m a Full-Stack Developer delivering modern, responsive, and elegant web applications that elevate your brand online.")}</p><div className="flex flex-wrap gap-4"><Link to="/projects" className="rounded-full bg-green-500 px-8 py-4 font-bold text-white transition hover:shadow-xl">{settingValue(settings, "primaryCta", "View Projects")}</Link><Link to="/contact-me" className="rounded-full border-2 border-green-500 px-8 py-4 font-bold text-green-500 transition hover:bg-green-500 hover:text-white">{settingValue(settings, "secondaryCta", "Contact Me")}</Link></div></div><div className="order-1 flex items-center justify-center py-20 md:order-2 md:py-0"><div className="absolute h-64 w-64 animate-pulse rounded-full bg-green-400/20 blur-[80px] md:h-80 md:w-80" /><div className="group relative"><div className="relative h-64 w-64 overflow-hidden rounded-full border-[6px] border-white shadow-[0_20px_50px_rgba(0,0,0,.15)] ring-1 ring-gray-100 transition-all duration-700 group-hover:rotate-1 group-hover:scale-[1.02] sm:h-72 sm:w-72 md:h-[400px] md:w-[400px] lg:h-[450px] lg:w-[450px]"><img src={settingValue(settings, "heroImage", "/pic1.jpg")} alt={settingValue(settings, "profileName", "Portfolio profile")} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" /></div><div className="absolute -bottom-2 -right-2 animate-bounce rounded-2xl border border-gray-50 bg-white p-3 shadow-xl transition-transform group-hover:scale-110 md:bottom-4 md:right-4 md:p-4"><span className="select-none text-3xl md:text-5xl" role="img" aria-label="laptop">💻</span></div><div className="pointer-events-none absolute inset-0 -m-4 animate-[spin_20s_linear_infinite] rounded-full border-2 border-dashed border-green-500/30 md:-m-6" /></div></div></div></section>
    <section className="bg-[#F2F2F7] px-6 py-20 md:px-16"><div className="mx-auto mb-12 max-w-7xl text-center"><h2 className="text-3xl font-bold md:text-5xl">{settingValue(settings, "servicesTitle", "Services I Offer")}</h2><p className="mt-3 text-gray-500">{settingValue(settings, "servicesDescription", "Building modern solutions tailored to your needs")}</p></div>{services.length === 0 ? <p className="text-center text-gray-500">Services will appear here once published from the dashboard.</p> : <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">{services.map((service) => { const data = service.data || {}; const icon = renderableValue(data.icon, "✦"); const description = renderableValue(data.description, renderableValue(service.excerpt, "High-quality solutions using modern technologies tailored to your project.")); return <article key={service._id} className="transform rounded-3xl bg-white p-8 shadow-lg transition hover:-translate-y-2 hover:shadow-2xl"><div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-green-500 text-3xl text-white">{typeof icon === "string" && /^https?:\/\//.test(icon) ? <img src={icon} alt="" className="h-9 w-9" /> : icon}</div><h3 className="mb-3 text-2xl font-bold">{renderableValue(service.title, "Service")}</h3><p className="text-gray-500">{description}</p></article>; })}</div>}</section>
    <TestimonialSection settings={settings} testimonials={testimonials} />
  </div>;
}

function TestimonialSection({ settings, testimonials }) {
  const [current, setCurrent] = useState(0);
  useEffect(() => { if (!testimonials.length) return undefined; const interval = setInterval(() => setCurrent((value) => (value + 1) % testimonials.length), 6000); return () => clearInterval(interval); }, [testimonials.length]);
  if (!testimonials.length) return <section className="bg-white px-6 py-20"><h2 className="mb-10 text-center text-3xl font-bold md:text-5xl">{settingValue(settings, "testimonialsTitle", "What Clients Say")}</h2><p className="text-center text-gray-500">Testimonials will appear here once published from the dashboard.</p></section>;
  const item = testimonials[current]; const data = item.data || {}; const quote = renderableValue(data.quote || data.message || item.excerpt, "From start to finish, the experience was smooth and professional."); const name = renderableValue(data.name || item.title, "Client"); const contact = renderableValue(data.email || data.role || data.company, "Client"); const image = renderableValue(item.image || data.image, "/pic1.jpg");
  return <section className="bg-white px-6 py-20"><div className="mx-auto mb-10 max-w-7xl text-center"><h2 className="text-3xl font-bold md:text-5xl">{settingValue(settings, "testimonialsTitle", "What Clients Say")}</h2></div><div className="relative mx-auto max-w-6xl"><div className="flex flex-col items-center justify-center gap-8 md:flex-row md:gap-16"><div className="h-64 w-64 overflow-hidden rounded-2xl shadow-xl md:h-80 md:w-80"><img src={image} alt={name} className="h-full w-full object-cover" /></div><div className="relative flex-1 rounded-3xl bg-green-50 p-8 shadow-lg"><span className="absolute -left-1 -top-6 text-6xl text-green-500">“</span><p className="text-lg italic text-gray-700">{quote}</p><div className="mt-6 text-right"><p className="font-bold text-gray-900">{name}</p><p className="text-sm text-green-500">{contact}</p></div></div></div><div className="mt-8 flex justify-center gap-3">{testimonials.map((testimonial, index) => <button type="button" key={testimonial._id} onClick={() => setCurrent(index)} aria-label={`Show testimonial ${index + 1}`} className={`h-3 rounded-full transition-all ${index === current ? "w-10 bg-green-500" : "w-3 bg-gray-300"}`} />)}</div></div></section>;
}

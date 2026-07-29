import { useEffect, useState } from "react";
import { Code2, Monitor, BarChart3, ShieldCheck, ChevronRight, Layers, X } from "lucide-react";
import { APIsRequestService } from "../Services/APIsRequestService";

const iconMap = { backend: Code2, frontend: Monitor, design: BarChart3, security: ShieldCheck, fullstack: Layers };
const textValue = (value, fallback = "") => typeof value === "string" || typeof value === "number" ? value : fallback;

export default function ServicesSection() {
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    APIsRequestService.GetPublicContentAPI("services", { limit: 100 }).then((response) => response.json()).then((payload) => setServices(payload.data?.items || [])).catch(() => setServices([])).finally(() => setLoading(false));
  }, []);

  return <section id="services" className="relative bg-[#fcfcfc] px-6 py-24 font-sans md:px-16 md:py-50"><div className="mx-auto max-w-7xl"><div className="relative mb-20 text-center"><h2 className="absolute inset-0 -top-10 select-none text-5xl font-black uppercase tracking-widest text-gray-100 opacity-40 md:text-7xl">Services</h2><h3 className="relative z-10 text-2xl font-bold uppercase text-[#5e3bee] md:text-3xl">What I provide</h3></div>{loading ? <p className="text-center text-gray-500">Loading services…</p> : services.length === 0 ? <p className="text-center text-gray-500">Services will appear here once published from the dashboard.</p> : <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">{services.map((service) => <ServiceCard key={service._id} service={service} onSelect={setSelectedService} />)}</div>}</div>{selectedService && <ServiceModal service={selectedService} onClose={() => setSelectedService(null)} />}</section>;
}

function ServiceCard({ service, onSelect }) {
  const data = service.data || {};
  const Icon = iconMap[String(data.iconName || "").toLowerCase()] || Code2;
  const shortDescription = textValue(data.shortDesc || data.description || service.excerpt, "High-quality solutions using modern technologies tailored to your project.");
  return <article className="group rounded-xl border border-gray-100 bg-white p-8 shadow-sm transition-all hover:shadow-xl"><div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-[#5e3bee] shadow-lg shadow-purple-200">{typeof data.icon === "string" && /^https?:\/\//.test(data.icon) ? <img src={data.icon} alt="" className="h-7 w-7" /> : <Icon className="text-white" size={24} />}</div><h3 className="mb-3 text-lg font-bold">{textValue(service.title, "Service")}</h3><p className="mb-6 text-sm text-gray-500">{shortDescription}</p><button type="button" onClick={() => onSelect(service)} className="inline-flex items-center gap-2 text-sm font-bold text-[#5e3bee] hover:underline">Know More <ChevronRight size={16} /></button></article>;
}

function ServiceModal({ service, onClose }) {
  const data = service.data || {};
  const Icon = iconMap[String(data.iconName || "").toLowerCase()] || Code2;
  const longDescription = textValue(data.details || data.longDesc || data.longDescription || data.description || data.shortDesc || service.excerpt, "High-quality solutions using modern technologies tailored to your project.");
  return <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-6 backdrop-blur-sm"><div className="relative w-full max-w-md animate-in rounded-[2rem] bg-white p-8 shadow-2xl"><button type="button" onClick={onClose} className="absolute right-6 top-6 rounded-full p-2 transition-colors hover:bg-gray-100"><X size={20} /></button><div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#5e3bee]">{typeof data.icon === "string" && /^https?:\/\//.test(data.icon) ? <img src={data.icon} alt="" className="h-9 w-9" /> : <Icon className="text-white" size={32} />}</div><h3 className="mb-4 text-2xl font-black">{textValue(service.title, "Service")}</h3><p className="leading-relaxed text-gray-600 italic">“{longDescription}”</p><button type="button" onClick={onClose} className="mt-8 w-full rounded-xl bg-gray-900 py-4 font-bold text-white transition-colors hover:bg-[#5e3bee]">Close Details</button></div></div>;
}

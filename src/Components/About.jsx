import { useEffect, useState } from "react";
import { BookOpen, Code2, Award, Languages, ChevronRight } from "lucide-react";
import { APIsRequestService } from "../Services/APIsRequestService";

const fallbackSkills = ["React.js", "React Native", "Tailwind CSS", "Frontend Dev", "Backend Dev", "Figma Design", "JavaScript", "Node.js", "MongoDB", "GitHub", "Netlify", "Vercel", "TypeScript", "VS Code"];
const fallbackCertificates = [{ title: "High School Diploma", sub: "MCE, Rwanda" }, { title: "Full-Stack Development", sub: "Alight Coding School" }, { title: "Duolingo International", sub: "Duolingo Platform" }];
const fallbackLanguages = [{ name: "Kinyarwanda", flag: "🇷🇼" }, { name: "English", flag: "🇬🇧" }];
const fallbackIcons = [
  ["HTML", "https://skillicons.dev/icons?i=html"], ["CSS", "https://skillicons.dev/icons?i=css"], ["JavaScript", "https://skillicons.dev/icons?i=js"], ["React", "https://skillicons.dev/icons?i=react"], ["TypeScript", "https://skillicons.dev/icons?i=typescript"], ["Tailwind", "https://skillicons.dev/icons?i=tailwind"], ["Next.js", "https://skillicons.dev/icons?i=nextjs"], ["Node.js", "https://skillicons.dev/icons?i=nodejs"], ["Express", "https://skillicons.dev/icons?i=express"], ["MongoDB", "https://skillicons.dev/icons?i=mongodb"], ["Git", "https://skillicons.dev/icons?i=git"], ["GitHub", "https://skillicons.dev/icons?i=github"], ["Figma", "https://skillicons.dev/icons?i=figma"], ["VS Code", "https://skillicons.dev/icons?i=vscode"], ["Vercel", "https://skillicons.dev/icons?i=vercel"], ["Netlify", "https://skillicons.dev/icons?i=netlify"],
];

export function AboutMeCard() {
  const [content, setContent] = useState({ settings: {}, skills: [], certificates: [], languages: [], education: [] });
  useEffect(() => {
    Promise.all([
      APIsRequestService.GetPortfolioSettingsAPI().then((r) => r.json()),
      ...["skills", "certificates", "languages", "education"].map((kind) => APIsRequestService.GetPublicContentAPI(kind, { limit: 100 }).then((r) => r.json())),
    ]).then(([settings, skills, certificates, languages, education]) => setContent({ settings: settings.data || {}, skills: skills.data?.items || [], certificates: certificates.data?.items || [], languages: languages.data?.items || [], education: education.data?.items || [] })).catch(() => {});
  }, []);

  const { settings } = content;
  const setting = (name) => settings[name.toLowerCase()] || settings[name] || "";
  const skills = content.skills.length ? content.skills : fallbackSkills.map((title) => ({ title, data: {} }));
  const certificates = content.certificates.length ? content.certificates.map((item) => ({ title: item.title, sub: item.data?.institution || item.excerpt })) : fallbackCertificates;
  const languages = content.languages.length ? content.languages.map((item) => ({ name: item.title, flag: item.data?.flag || "🌐", level: item.data?.level })) : fallbackLanguages;
  const education = content.education[0]?.title ? `${content.education[0].title}${content.education[0].data?.institution ? ` — ${content.education[0].data.institution}` : ""}` : "Full-Stack Development — Alight Coding School";
  const icons = content.skills.map((item) => [item.title, item.data?.icon || item.data?.iconUrl || item.icon || item.image]).filter(([, icon]) => Boolean(icon));
  const groupedIcons = icons.length ? {
    frontend: icons.filter(([name]) => (content.skills.find((item) => item.title === name)?.data?.category || "frontend") === "frontend"),
    backend: icons.filter(([name]) => content.skills.find((item) => item.title === name)?.data?.category === "backend"),
    tools: icons.filter(([name]) => content.skills.find((item) => item.title === name)?.data?.category === "tools"),
  } : {
    frontend: fallbackIcons.slice(0, 7),
    backend: fallbackIcons.slice(7, 10),
    tools: fallbackIcons.slice(10),
  };
  const badges = content.skills.map((item) => item.data?.badge).filter(Boolean);
  const profileImage = setting("aboutImage") || "pic2.jpg";
  const defaultIntro = `Hi! I'm ${setting("aboutName") || "Tuyikunde Jackson"}, a ${setting("aboutRole") || "Full Stack Software Developer"} passionate about building clean, modern, and user-friendly websites from ${setting("aboutLocation") || "Rwanda 🇷🇼"}.`;
  const intro = setting("aboutIntro") || defaultIntro;
  const body = setting("aboutBody") || "I specialize in frontend development, turning creative designs into pixel-perfect, responsive applications using React, Tailwind CSS, and Node.js. I love solving real-world problems with elegant code.";
  const name = setting("aboutName") || "Tuyikunde Jackson";
  const role = setting("aboutRole") || "Full Stack Software Developer";

  return <>
    <section className="relative overflow-hidden bg-white px-6 py-24 font-sans text-gray-800 md:px-16">
      <div className="mb-20 text-center"><h2 className="text-5xl font-extrabold uppercase tracking-tight md:text-7xl">ABOUT <span className="text-green-500">ME</span></h2><p className="mt-3 text-sm font-bold uppercase tracking-widest text-gray-500">{setting("aboutTagline") || "Who I am & what I do"}</p></div>
      <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2"><div className="flex justify-center"><div className="group relative"><div className="absolute -inset-4 rounded-3xl bg-green-400/20 blur-xl transition-colors duration-500 group-hover:bg-green-400/30" /><div className="relative overflow-hidden rounded-3xl shadow-2xl transition-transform duration-500 group-hover:scale-105"><img src={profileImage} alt={name} className="w-full max-w-sm object-cover transition duration-700" /></div></div></div><div className="space-y-8"><div className="space-y-6 text-lg leading-relaxed text-gray-700"><p>{highlightIntro(intro, name, role)}</p><p>{highlightSkills(body, skills.map((skill) => skill.title))}</p></div><div><h3 className="mb-4 flex items-center gap-2 text-2xl font-black uppercase italic tracking-tight text-black"><Code2 className="h-6 w-6 text-green-500" />Skills & Expertise</h3><div className="flex flex-wrap gap-2.5">{skills.map((skill) => <span key={skill._id || skill.title} className="cursor-default rounded-xl bg-green-500 px-3.5 py-1.5 text-sm font-bold uppercase tracking-wide text-white transition-colors duration-200 hover:bg-green-600">{skill.title}</span>)}</div></div></div></div>
      <IconGroup title="Frontend" icons={groupedIcons.frontend} />
      <IconGroup title="Backend & Database" icons={groupedIcons.backend} />
      <IconGroup title="Tools & Platforms" icons={groupedIcons.tools} />
      {badges.length > 0 && <div className="mx-auto mt-12 flex max-w-6xl flex-wrap justify-center gap-2">{badges.map((url) => <img key={url} src={url} alt="technology badge" />)}</div>}
    </section>
    <section className="bg-gray-50 px-6 py-24 font-sans md:px-16"><div className="mx-auto max-w-5xl"><div className="mb-16 text-center"><h2 className="text-4xl font-extrabold uppercase tracking-tight text-gray-800 md:text-5xl">Credentials & <span className="text-green-500">Languages</span></h2><p className="mt-3 text-sm font-bold uppercase tracking-widest text-gray-500">Some of my certifications & spoken languages</p></div><div className="grid grid-cols-1 gap-8 md:grid-cols-2"><div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-lg transition-all duration-300 hover:border-green-200 hover:shadow-xl"><div className="mb-6 flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100"><Award className="h-5 w-5 text-green-600" /></div><h4 className="text-xl font-bold text-slate-800">Certificates & Award</h4></div><ul className="space-y-4">{certificates.map((cert, index) => <li key={`${cert.title}-${index}`} className="group flex items-start gap-3"><ChevronRight className="mt-1 h-4 w-4 shrink-0 text-green-500 transition-transform group-hover:translate-x-1" /><div><span className="font-semibold text-slate-800">{cert.title}</span><span className="block text-sm text-slate-500">— {cert.sub || ""}</span></div></li>)}</ul></div><div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-lg transition-all duration-300 hover:border-green-200 hover:shadow-xl"><div className="mb-6 flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100"><Languages className="h-5 w-5 text-blue-600" /></div><h4 className="text-xl font-bold text-slate-800">Languages</h4></div><div className="space-y-5">{languages.map((lang) => <div key={lang.name} className="flex items-center justify-between rounded-xl bg-gray-50 p-4"><div className="flex items-center gap-3"><span className="text-2xl">{lang.flag}</span><span className="text-lg font-semibold text-slate-800">{lang.name}</span></div>{lang.level && <span className="text-xs text-gray-500">{lang.level}</span>}</div>)}</div><div className="mt-8 rounded-xl border border-green-100 bg-green-50 p-4"><div className="mb-1 flex items-center gap-2"><BookOpen className="h-4 w-4 text-green-600" /><span className="text-sm font-bold text-green-800">Education</span></div><p className="text-sm text-green-700">{education}</p></div></div></div></div></section>
  </>;
}

function IconGroup({ title, icons }) { return <div className="mx-auto mt-20 max-w-6xl"><h4 className="mb-5 text-center text-sm font-bold uppercase tracking-widest text-gray-400">{title}</h4><div className="flex flex-wrap justify-center gap-5">{icons.map(([name, src]) => <div key={`${name}-${src}`} title={name} className="flex h-14 w-14 items-center justify-center rounded-2xl border border-gray-100 bg-gray-50 transition-all duration-300 hover:scale-110 hover:border-green-300 hover:shadow-lg"><img src={src} alt={name} className="h-8 w-8" /></div>)}</div></div>; }

function highlightIntro(text, name, role) {
  const safeName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const safeRole = role.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const namePattern = name.split(/\s+/).length === 1 ? `(?:Tuyikunde\\s+)?${safeName}` : safeName;
  const parts = text.split(new RegExp(`(${namePattern}|${safeRole})`, "gi"));
  return parts.map((part, index) => part.toLowerCase().includes(name.toLowerCase())
    ? <span key={index} className="font-bold text-green-500">{part}</span>
    : part.toLowerCase() === role.toLowerCase()
      ? <span key={index} className="font-bold italic text-black">{part}</span>
      : part);
}

function highlightSkills(text, skills) {
  const terms = [...skills, "React", "Tailwind CSS", "Node.js"].filter(Boolean).sort((a, b) => b.length - a.length);
  if (!terms.length) return text;
  const pattern = terms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  return text.split(new RegExp(`(${pattern})`, "gi")).map((part, index) => terms.some((term) => part.toLowerCase() === term.toLowerCase()) ? <strong key={index} className="font-bold text-black">{part}</strong> : part);
}

export default AboutMeCard;

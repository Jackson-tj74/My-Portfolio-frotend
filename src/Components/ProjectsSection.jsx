import { useEffect, useState } from "react";
import { APIsRequestService } from "../Services/APIsRequestService";
import PublicDataNotice from "./PublicDataNotice";

const FALLBACK_PROJECTS = [
  { _id: "portfolio-site", title: "Portfolio Platform", excerpt: "A responsive personal portfolio with a content dashboard, contact workflow, and AI assistant.", data: { category: "Full-stack web application", tags: ["React", "Tailwind CSS", "Node.js"] } },
  { _id: "collaboration-project", title: "Collaborative Web Solutions", excerpt: "Selected web work focused on useful, accessible, and maintainable digital experiences.", data: { category: "Web development", tags: ["Responsive UI", "JavaScript", "API Integration"] } },
];

export default function ProjectsSection() {
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);
  const [contentUnavailable, setContentUnavailable] = useState(false);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const [projectsResponse, settingsResponse] = await Promise.all([APIsRequestService.GetPublicContentAPI("projects", { limit: 100 }), APIsRequestService.GetPortfolioSettingsAPI()]);
        if (!projectsResponse.ok || !settingsResponse.ok) throw new Error("Projects unavailable");
        const [projectsPayload, settingsPayload] = await Promise.all([projectsResponse.json(), settingsResponse.json()]);
        if (!active) return;
        setProjects(projectsPayload.data?.items?.length ? projectsPayload.data.items : FALLBACK_PROJECTS);
        setSettings(settingsPayload.data || {});
      } catch {
        if (active) setContentUnavailable(true);
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => { active = false; };
  }, []);

  return <section id="projects" className="bg-white px-6 py-16 text-gray-900 md:px-16"><div className="mx-auto max-w-6xl"><div className="mb-12 text-center md:mb-16"><h1 className="text-4xl font-extrabold tracking-tight md:text-6xl">Featured <span className="text-green-600">Projects</span></h1><p className="mt-4 font-medium text-gray-600">A selection of my recent work and experiments.</p><p className="mt-4 text-sm font-bold uppercase tracking-wide text-gray-700">Personal and collaborative projects</p></div>{contentUnavailable && <PublicDataNotice />}{loading ? <div className="py-10 text-center font-medium text-gray-500" role="status">Loading projects…</div> : <div className="grid gap-10 md:grid-cols-2">{projects.map((project) => { const data = project.data || {}; const image = project.image || data.image; const tags = Array.isArray(data.tags || data.technologies) ? (data.tags || data.technologies) : []; return <article key={project._id} className="overflow-hidden rounded-2xl border border-green-100 bg-green-50/40 shadow-md transition hover:-translate-y-1 hover:shadow-xl"><div className="h-64 bg-green-100/70">{image ? <img src={image} alt={project.title} className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center px-6 text-center text-sm font-semibold text-green-800">{project.title}</div>}</div><div className="p-6"><p className="mb-2 text-sm font-semibold text-green-700">{data.category || data.owner || "My project"}</p><h2 className="mb-3 text-2xl font-bold">{project.title}</h2><p className="mb-4 text-gray-600">{data.description || project.excerpt}</p>{tags.length > 0 && <div className="mb-5 flex flex-wrap gap-2">{tags.map((tag) => <span key={tag} className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">{tag}</span>)}</div>}<div className="flex flex-wrap gap-4">{data.github && <a href={data.github} target="_blank" rel="noreferrer" className="text-sm font-semibold text-green-800 underline-offset-4 hover:text-green-600 hover:underline">GitHub <span aria-hidden="true">→</span></a>}{data.demo && <a href={data.demo} target="_blank" rel="noreferrer" className="text-sm font-semibold text-green-800 underline-offset-4 hover:text-green-600 hover:underline">Live Demo <span aria-hidden="true">→</span></a>}</div></div></article>; })}</div>}<div className="mt-20 text-center"><p className="mb-6 font-medium text-gray-600">{settings.projectfootertext || "Want to see more of my work?"}</p><div className="flex flex-wrap justify-center gap-4"><a href={settings.projectgithub || "https://github.com/Jackson-tj74"} target="_blank" rel="noreferrer" className="rounded-lg bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-600">GitHub</a><a href={settings.projectlinkedin || "https://linkedin.com/in/tuyikunde-jackson"} target="_blank" rel="noreferrer" className="rounded-lg border border-green-700 px-6 py-3 font-semibold text-green-800 transition hover:bg-green-50">LinkedIn</a></div></div></div></section>;
}
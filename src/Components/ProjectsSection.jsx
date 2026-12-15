import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { APIsRequestService } from "../Services/APIsRequestService";
import PublicDataNotice from "./PublicDataNotice";

const portfolioImages = [
  [/core\s?chat|messaging|chat platform/i, "/Image3.png"],
  [/online\s?booking|community service/i, "/Image1.png"],
  [/booking/i, "/Image2.png"],
];

const projectImage = (project) => {
  const explicitImage = project.image || project.data?.image;
  if (explicitImage) return explicitImage;
  const identity = `${project.title || ""} ${project.slug || ""} ${project.excerpt || ""}`;
  return portfolioImages.find(([pattern]) => pattern.test(identity))?.[1] || "";
};

const displayFeatures = (value) => {
  if (Array.isArray(value)) return value.filter((item) => typeof item === "string" && item.trim());
  if (typeof value === "string" && value.trim()) return value.split(/\n|,(?=\s)/).map((item) => item.trim()).filter(Boolean);
  return [];
};

export default function ProjectsSection() {
  const [projects, setProjects] = useState([]);
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);
  const [contentUnavailable, setContentUnavailable] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All projects");

  useEffect(() => {
    let active = true;
    const load = async () => {
      const [projectsResult, settingsResult] = await Promise.allSettled([
        (async () => {
          const response = await APIsRequestService.GetPublicContentAPI("projects", { limit: 100 });
          if (!response.ok) throw new Error("Projects unavailable");
          return response.json();
        })(),
        (async () => {
          const response = await APIsRequestService.GetPortfolioSettingsAPI();
          if (!response.ok) throw new Error("Portfolio settings unavailable");
          return response.json();
        })(),
      ]);

      if (!active) return;
      if (projectsResult.status === "fulfilled") setProjects(projectsResult.value.data?.items || []);
      else setContentUnavailable(true);
      if (settingsResult.status === "fulfilled") setSettings(settingsResult.value.data || {});
      else setContentUnavailable(true);
      setLoading(false);
    };
    load();
    return () => { active = false; };
  }, []);

  const categories = useMemo(
    () => ["All projects", ...new Set(projects.map((project) => project.data?.category).filter(Boolean))],
    [projects],
  );
  const visibleProjects = activeCategory === "All projects"
    ? projects
    : projects.filter((project) => project.data?.category === activeCategory);
  const github = settings.projectgithub || settings.projectGitHub || "https://github.com/Jackson-tj74";
  const linkedin = settings.projectlinkedin || settings.projectLinkedIn || "https://linkedin.com/in/tuyikunde-jackson";

  return (
    <section id="projects" className="content-section projects-section">
      <div className="page-width">
        <header className="section-heading section-heading--left">
          <p className="eyebrow">04 / Selected work</p>
          <h2>Projects built to solve real needs.</h2>
          <p>Published work with its problem, contribution, features, and links where those details are available.</p>
        </header>

        {categories.length > 2 && (
          <div className="project-filters" role="group" aria-label="Filter projects by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {contentUnavailable && <PublicDataNotice message="Project content could not be loaded. Please try again later." />}

        {loading ? (
          <p className="section-loading" role="status">Loading published projects…</p>
        ) : visibleProjects.length > 0 ? (
          <div className="project-list">
            {visibleProjects.map((project, index) => {
              const data = project.data || {};
              const image = projectImage(project);
              const tags = Array.isArray(data.tags || data.technologies)
                ? (data.tags || data.technologies).filter((tag) => typeof tag === "string" && tag.trim())
                : typeof data.tags === "string" ? data.tags.split(",").map((tag) => tag.trim()).filter(Boolean) : [];
              const features = displayFeatures(data.features || data.mainFeatures);
              const description = data.description || project.excerpt;

              return (
                <article className="project-entry" key={project._id || project.slug || project.title}>
                  <div className="project-entry__visual">
                    {image ? (
                      <img src={image} alt={`${project.title} application screenshot`} loading="lazy" />
                    ) : (
                      <div className="project-entry__no-image" aria-label="No project screenshot provided">
                        <span>PROJECT {String(index + 1).padStart(2, "0")}</span>
                        <span>Screenshot not provided</span>
                      </div>
                    )}
                    {data.category && <span className="project-category">{data.category}</span>}
                  </div>

                  <div className="project-entry__content">
                    <div className="project-entry__heading">
                      <div>
                        <p className="eyebrow">Project {String(index + 1).padStart(2, "0")}</p>
                        <h3>{project.title}</h3>
                      </div>
                      <div className="project-entry__links">
                        {data.demo && <a href={data.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={16} aria-hidden="true" /></a>}
                        {data.github && <a href={data.github} target="_blank" rel="noreferrer"><Github size={16} aria-hidden="true" /> GitHub</a>}
                      </div>
                    </div>

                    {description && <p className="project-summary">{description}</p>}

                    {(data.problem || data.contribution || features.length > 0) && (
                      <dl className="project-details">
                        {data.problem && <div><dt>Problem</dt><dd>{data.problem}</dd></div>}
                        {features.length > 0 && <div><dt>Main features</dt><dd><ul>{features.map((feature) => <li key={feature}>{feature}</li>)}</ul></dd></div>}
                        {data.contribution && <div><dt>My contribution</dt><dd>{data.contribution}</dd></div>}
                      </dl>
                    )}

                    {tags.length > 0 && (
                      <ul className="project-tags" aria-label="Technologies used">
                        {tags.map((tag) => <li key={tag}>{tag}</li>)}
                      </ul>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="project-empty" role="status">
            <p className="eyebrow">Published work</p>
            <h3>Project details are being prepared.</h3>
            <p>Explore the repositories for current work and source code.</p>
            <a className="button button--outline" href={github} target="_blank" rel="noreferrer">Visit GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        )}

        <div className="project-more">
          <p>{settings.projectfootertext || "Interested in collaborating or learning more?"}</p>
          <div>
            <a href={github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

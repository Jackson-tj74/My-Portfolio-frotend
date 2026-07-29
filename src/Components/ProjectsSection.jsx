import { useEffect, useState } from "react";
import { APIsRequestService } from "../Services/APIsRequestService";

export default function ProjectsSection() {
  const [projects, setProjects] = useState([]);
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      APIsRequestService.GetPublicContentAPI("projects", { limit: 100 }).then((r) => r.json()),
      APIsRequestService.GetPortfolioSettingsAPI().then((r) => r.json()),
    ])
      .then(([projectsPayload, settingsPayload]) => {
        setProjects(projectsPayload.data?.items || []);
        setSettings(settingsPayload.data || {});
      })
      .catch(() => setProjects([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="projects" className="py-16 px-6 md:px-16 bg-white text-gray-900">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Featured <span className="text-green-500">Projects</span>
          </h2>
          <p className="mt-4 text-gray-500 font-medium">
            A selection of my recent work and experiments.
          </p>
          <p className="mt-4 font-bold uppercase">
            SOME OF MINE OR COLLABORATION HOSTED PROJECTS
          </p>
        </div>

        {/* Content Section */}
        {loading ? (
          <div className="text-center text-gray-500 py-10 font-medium">
            Loading projects…
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center text-gray-500 py-10 font-medium">
            Projects will appear here once published from the dashboard.
          </div>
        ) : (
          /* Projects Grid */
          <div className="grid md:grid-cols-2 gap-10">
            {projects.map((project) => {
              const data = project.data || {};
              const image = project.image || data.image;
              const tags = data.tags || data.technologies || [];

              return (
                <div
                  key={project._id}
                  className="rounded-2xl border border-gray-200 p-6 shadow-md hover:shadow-xl transition duration-300 bg-gray-50"
                >
                  {/* Image */}
                  <div className="mb-4 rounded-lg overflow-hidden bg-gray-100 h-70">
                    {image ? (
                      <img
                        src={image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-gray-400">
                        Project image
                      </div>
                    )}
                  </div>

                  {/* Category */}
                  <p className="text-sm font-semibold text-gray-500 mb-2">
                    {data.category || data.owner || "My project"}
                  </p>

                  {/* Title */}
                  <h3 className="text-2xl font-bold mb-3">{project.title}</h3>

                  {/* Description */}
                  <p className="text-gray-600 mb-4">
                    {data.description || project.excerpt}
                  </p>

                  {/* Tags */}
                  {tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="text-xs font-semibold bg-green-100 text-green-700 px-3 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Links */}
                  <div className="flex gap-4">
                    {data.github && (
                      <a
                        href={data.github}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-semibold text-gray-800 hover:text-green-500"
                      >
                        GitHub →
                      </a>
                    )}
                    {data.demo && (
                      <a
                        href={data.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-semibold text-gray-800 hover:text-green-500"
                      >
                        Live Demo →
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Footer CTA */}
        <div className="mt-20 text-center">
          <p className="text-gray-500 mb-6 font-medium">
            {settings.projectfootertext || "Want to see more of my work?"}
          </p>
          <div className="flex justify-center gap-6 flex-wrap">
            <a
              href={settings.projectgithub || "https://github.com/Jackson-tj74"}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 bg-black text-white rounded-lg font-semibold hover:bg-green-500 transition"
            >
              GitHub
            </a>
            <a
              href={
                settings.projectlinkedin ||
                "https://linkedin.com/in/tuyikunde-jackson"
              }
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 border border-black rounded-lg font-semibold hover:border-green-500 hover:text-green-500 transition"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
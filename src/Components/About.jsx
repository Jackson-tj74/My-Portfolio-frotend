import { useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { APIsRequestService } from "../Services/APIsRequestService";
import PublicDataNotice from "./PublicDataNotice";

const verifiedSkills = {
  frontend: ["JavaScript", "React", "Tailwind CSS"],
  backend: ["Node.js", "Express", "REST APIs", "Authentication and authorization"],
  databases: ["MongoDB", "Mongoose"],
  tools: ["Vite", "Git", "Socket.IO", "Cloudinary"],
};

const skillGroups = [
  ["frontend", "Frontend"],
  ["backend", "Backend"],
  ["databases", "Databases"],
  ["tools", "Tools and technologies"],
];

const readPublicList = async (kind) => {
  const response = await APIsRequestService.GetPublicContentAPI(kind, { limit: 100 });
  if (!response.ok) throw new Error(`Unable to load ${kind}`);
  const payload = await response.json();
  return payload.data?.items || [];
};

const settingValue = (settings, key, fallback) => {
  const value = settings[key] ?? settings[key.toLowerCase()];
  return typeof value === "string" && value.trim() ? value : fallback;
};

const categoryForSkill = (skill) => {
  const category = String(skill.data?.category || "").toLowerCase();
  const title = String(skill.title || "").toLowerCase();
  if (category.includes("database") || /mongo|mongoose|sql|redis|firebase|supabase/.test(title)) return "databases";
  if (category.includes("back")) return "backend";
  if (category.includes("tool")) return "tools";
  return "frontend";
};

export function AboutMeCard() {
  const [content, setContent] = useState({ settings: {}, skills: [], experience: [], education: [], certificates: [], testimonials: [] });
  const [contentUnavailable, setContentUnavailable] = useState(false);
  const [selectedTestimonial, setSelectedTestimonial] = useState(0);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const [settingsResponse, skills, experience, education, certificates, testimonials] = await Promise.all([
          APIsRequestService.GetPortfolioSettingsAPI(),
          readPublicList("skills"),
          readPublicList("experience"),
          readPublicList("education"),
          readPublicList("certificates"),
          readPublicList("testimonials"),
        ]);
        if (!settingsResponse.ok) throw new Error("Unable to load profile settings");
        const settingsPayload = await settingsResponse.json();
        if (!active) return;
        const publishedTestimonials = testimonials.filter((item) => {
          const quote = item.data?.quote || item.data?.message || item.excerpt;
          return typeof quote === "string" && quote.trim().length > 0;
        });
        setContent({
          settings: settingsPayload.data || {},
          skills,
          experience,
          education,
          certificates,
          testimonials: publishedTestimonials,
        });
      } catch {
        if (active) setContentUnavailable(true);
      }
    };
    load();
    return () => { active = false; };
  }, []);

  const groupedSkills = useMemo(() => {
    if (content.skills.length === 0) return verifiedSkills;
    return content.skills.reduce((groups, skill) => {
      groups[categoryForSkill(skill)].push(skill.title);
      return groups;
    }, { frontend: [], backend: [], databases: [], tools: [] });
  }, [content.skills]);

  const name = settingValue(content.settings, "aboutName", "Tuyikunde Jackson");
  const role = settingValue(content.settings, "aboutRole", "Full Stack Software Developer");
  const intro = settingValue(
    content.settings,
    "aboutIntro",
    `I’m ${name}, a ${role} focused on building complete, user-friendly web applications.`,
  );
  const body = settingValue(
    content.settings,
    "aboutBody",
    "My work connects React interfaces with Node.js and Express APIs, authentication, and database-backed features. I enjoy solving practical problems and writing software that is clear to use and maintain.",
  );
  const goal = "I’m interested in building useful software with teams and people who care about solving real problems through technology.";
  const currentTestimonial = content.testimonials[selectedTestimonial] || content.testimonials[0];

  return (
    <>
      <section id="about" className="content-section about-section">
        <div className="page-width">
          <header className="section-heading section-heading--left">
            <p className="eyebrow">01 / About</p>
            <h2>Software that works across the stack.</h2>
          </header>
          {contentUnavailable && <PublicDataNotice />}

          <div className="about-layout">
            <div className="about-lead">
              <p className="about-intro">{intro}</p>
              <p>{body}</p>
              <p>{goal}</p>
              <a className="text-link" href="/#experience">Explore experience and education <ArrowDown size={16} aria-hidden="true" /></a>
            </div>

            <aside className="about-focus" aria-label="Development focus">
              <p className="about-focus__label">Development focus</p>
              <ul>
                <li><span>01</span> Responsive React interfaces</li>
                <li><span>02</span> REST APIs and application logic</li>
                <li><span>03</span> Authentication and authorization</li>
                <li><span>04</span> Database-backed applications</li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section id="skills" className="content-section skills-section">
        <div className="page-width">
          <header className="section-heading">
            <p className="eyebrow">02 / Skills</p>
            <h2>Tools for building complete products.</h2>
            <p>Grouped by the part of an application they help me build.</p>
          </header>

          <div className="skills-groups">
            {skillGroups.map(([key, label]) => (
              <section className="skill-group" key={key} aria-labelledby={`skill-group-${key}`}>
                <h3 id={`skill-group-${key}`}>{label}</h3>
                <ul>
                  {groupedSkills[key].map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </section>
            ))}
          </div>
          {content.skills.length === 0 && <p className="content-footnote">Core skills shown here come from the stated development focus and the technologies used in this portfolio.</p>}
        </div>
      </section>

      {(content.experience.length > 0 || content.education.length > 0 || content.certificates.length > 0) && (
        <section id="experience" className="content-section experience-section">
          <div className="page-width">
            <header className="section-heading section-heading--left">
              <p className="eyebrow">03 / Background</p>
              <h2>Experience and education.</h2>
              <p>Published details from my professional and learning journey.</p>
            </header>

            <div className="background-grid">
              {content.experience.length > 0 && (
                <section aria-labelledby="experience-title">
                  <h3 id="experience-title" className="subsection-title">Experience</h3>
                  <div className="timeline-list">
                    {content.experience.map((item) => {
                      const data = item.data || {};
                      return (
                        <article className="timeline-item" key={item._id || item.title}>
                          <p className="timeline-date">{[data.start, data.end].filter(Boolean).join(" — ")}</p>
                          <h4>{data.role || item.title}</h4>
                          {data.company && <p className="timeline-place">{data.company}</p>}
                          {(data.description || item.excerpt) && <p>{data.description || item.excerpt}</p>}
                        </article>
                      );
                    })}
                  </div>
                </section>
              )}

              {(content.education.length > 0 || content.certificates.length > 0) && (
                <section aria-labelledby="education-title">
                  <h3 id="education-title" className="subsection-title">Education and certificates</h3>
                  <div className="timeline-list">
                    {content.education.map((item) => {
                      const data = item.data || {};
                      return (
                        <article className="timeline-item" key={item._id || item.title}>
                          <p className="timeline-date">{data.year || data.period || "Education"}</p>
                          <h4>{data.course || item.title}</h4>
                          {data.institution && <p className="timeline-place">{data.institution}</p>}
                          {item.excerpt && <p>{item.excerpt}</p>}
                        </article>
                      );
                    })}
                    {content.certificates.map((item) => {
                      const data = item.data || {};
                      return (
                        <article className="timeline-item" key={item._id || item.title}>
                          <p className="timeline-date">{data.date || "Certificate"}</p>
                          <h4>{item.title}</h4>
                          {data.institution && <p className="timeline-place">{data.institution}</p>}
                          {data.url && <a className="text-link" href={data.url} target="_blank" rel="noreferrer">View certificate <ArrowUpRight size={15} aria-hidden="true" /></a>}
                        </article>
                      );
                    })}
                  </div>
                </section>
              )}
            </div>
          </div>
        </section>
      )}

      {currentTestimonial && (
        <section className="content-section testimonial-section" aria-labelledby="testimonial-heading">
          <div className="page-width">
            <div className="testimonial-panel">
              <div>
                <p className="eyebrow">A note from a collaborator</p>
                <h2 id="testimonial-heading">“{currentTestimonial.data?.quote || currentTestimonial.data?.message || currentTestimonial.excerpt}”</h2>
                <p className="testimonial-credit">
                  {currentTestimonial.data?.name || currentTestimonial.title}
                  {currentTestimonial.data?.role && ` · ${currentTestimonial.data.role}`}
                </p>
              </div>
              {content.testimonials.length > 1 && (
                <div className="testimonial-controls" aria-label="Choose a testimonial">
                  {content.testimonials.map((item, index) => (
                    <button
                      key={item._id || index}
                      type="button"
                      aria-label={`Show testimonial ${index + 1}`}
                      aria-pressed={selectedTestimonial === index}
                      onClick={() => setSelectedTestimonial(index)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export default AboutMeCard;

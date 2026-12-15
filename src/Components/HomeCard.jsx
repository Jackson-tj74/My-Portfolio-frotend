import { useEffect, useState } from "react";
import { ArrowDownRight, Github, Linkedin, Mail } from "lucide-react";
import { APIsRequestService } from "../Services/APIsRequestService";
import PublicDataNotice from "./PublicDataNotice";

const readSetting = (settings, key, fallback) => {
  const value = settings[key] ?? settings[key.toLowerCase()];
  return typeof value === "string" && value.trim() ? value : fallback;
};

export default function HomeCard() {
  const [settings, setSettings] = useState({});
  const [contentUnavailable, setContentUnavailable] = useState(false);

  useEffect(() => {
    let active = true;
    APIsRequestService.GetPortfolioSettingsAPI()
      .then(async (response) => {
        if (!response.ok) throw new Error("Portfolio settings unavailable");
        return response.json();
      })
      .then((payload) => { if (active) setSettings(payload.data || {}); })
      .catch(() => { if (active) setContentUnavailable(true); });
    return () => { active = false; };
  }, []);

  const name = readSetting(settings, "profileName", "Tuyikunde Jackson");
  const role = readSetting(settings, "aboutRole", "Full Stack Software Developer");
  const tagline = readSetting(settings, "heroTitle", "Useful software, from interface to API.");
  const intro = readSetting(
    settings,
    "heroDescription",
    "I build complete web applications that connect clear, responsive interfaces with reliable APIs and data-driven features.",
  );
  const image = readSetting(settings, "heroImage", "/pic1.jpg");
  const cvLink = settings.cvUrl || settings.cvurl || settings.resumeUrl || settings.resumeurl || "";

  return (
    <section id="home" className="hero-section">
      <div className="hero-layout page-width">
        <div className="hero-copy">
          <p className="eyebrow">Full stack software development</p>
          <h1 className="hero-name">{name}</h1>
          <p className="hero-role">{role}</p>
          <p className="hero-tagline">{tagline}</p>
          <p className="hero-intro">{intro}</p>
          {contentUnavailable && <PublicDataNotice message="Profile settings are temporarily unavailable. Showing the portfolio introduction." />}

          <div className="hero-actions">
            <a href="/#projects" className="button button--dark">View projects <ArrowDownRight size={17} aria-hidden="true" /></a>
            <a href="/#contact" className="button button--outline">Contact me</a>
            {cvLink && <a href={cvLink} className="hero-cv-link" download>Download CV</a>}
          </div>

          <nav className="hero-socials" aria-label="Social profiles">
            <a href="https://github.com/Jackson-tj74" target="_blank" rel="noreferrer" aria-label="GitHub (opens in a new tab)"><Github size={18} aria-hidden="true" /></a>
            <a href="https://linkedin.com/in/tuyikunde-jackson" target="_blank" rel="noreferrer" aria-label="LinkedIn (opens in a new tab)"><Linkedin size={18} aria-hidden="true" /></a>
            <a href="mailto:tuyikundejackson74@email.com" aria-label="Email Tuyikunde Jackson"><Mail size={18} aria-hidden="true" /></a>
          </nav>
        </div>

        <figure className="hero-visual">
          <div className="hero-visual__grid" aria-hidden="true" />
          <img src={image} alt="Portrait of Tuyikunde Jackson" className="hero-portrait" fetchPriority="high" />
          <figcaption className="hero-caption"><span>Full stack development</span><span>Frontend · API · Data</span></figcaption>
        </figure>
      </div>
      <div className="hero-bottom page-width" aria-label="Development focus">
        <span>Interfaces that feel clear</span>
        <span>APIs built for real workflows</span>
        <span>Applications connected end to end</span>
      </div>
    </section>
  );
}

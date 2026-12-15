import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";

export default function ModernBentoFooter() {
  return (
    <footer className="site-footer">
      <div className="page-width site-footer__inner">
        <a href="/#home" className="footer-brand" aria-label="Back to Tuyikunde Jackson's home page">TJ</a>
        <nav className="footer-links" aria-label="Footer navigation">
          <a href="/#about">About</a>
          <a href="/#projects">Projects</a>
          <a href="/#services">Services</a>
          <a href="/#contact">Contact</a>
        </nav>
        <div className="footer-socials">
          <a href="https://github.com/Jackson-tj74" target="_blank" rel="noreferrer" aria-label="GitHub (opens in a new tab)"><Github size={18} aria-hidden="true" /></a>
          <a href="https://linkedin.com/in/tuyikunde-jackson" target="_blank" rel="noreferrer" aria-label="LinkedIn (opens in a new tab)"><Linkedin size={18} aria-hidden="true" /></a>
          <a href="mailto:tuyikundejackson74@email.com" aria-label="Email Tuyikunde Jackson"><Mail size={18} aria-hidden="true" /></a>
        </div>
        <div className="site-footer__bottom">
          <p>© {new Date().getFullYear()} Tuyikunde Jackson</p>
          <a href="/#home">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}

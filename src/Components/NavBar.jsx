import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["/#about", "About"],
  ["/#skills", "Skills"],
  ["/#experience", "Experience"],
  ["/#projects", "Projects"],
  ["/#services", "Services"],
];

export function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      <nav aria-label="Primary navigation" className="site-nav page-width">
        <a href="/#home" className="site-brand" aria-label="Tuyikunde Jackson, home">
          <span aria-hidden="true">TJ</span>
          <span className="site-brand__name">Tuyikunde Jackson</span>
        </a>

        <div className="site-links">
          {links.map(([href, label]) => <a key={label} href={href} className="site-link">{label}</a>)}
          <a href="/#contact" className="site-cta">Contact me</a>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="site-menu-button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
      </nav>

      {isOpen && (
        <div id="mobile-navigation" className="mobile-navigation">
          <nav aria-label="Mobile navigation" className="page-width">
            {links.map(([href, label]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
            <a href="/#contact" className="mobile-cta" onClick={closeMenu}>Contact me</a>
          </nav>
        </div>
      )}
    </header>
  );
}

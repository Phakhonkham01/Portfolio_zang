import { site } from "@/lib/site";

export default function Nav() {
  return (
    <header className="nav">
      <div className="nav-logo">
        <span>{site.name}</span>
      </div>
      <nav className="nav-links">
        <a href="#work" className="nav-link">
          Work
        </a>
        <a href="#about" className="nav-link">
          About
        </a>
        <a href="#contact" className="nav-cta">
          Contact
        </a>
      </nav>
    </header>
  );
}

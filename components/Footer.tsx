import { site, socials } from "@/lib/site";

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer-glow" />
      <div className="footer-inner">
        <div className="section-eyebrow footer-eyebrow">Get in touch</div>
        <h2 className="footer-title">Let&apos;s build something luminous.</h2>
        <div className="footer-socials">
          {socials.map((s) => (
            <a href={s.href} className="footer-social" key={s.label}>
              {s.label}
            </a>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© 2026 {site.name}. All rights reserved.</span>
          <span>Designed in the dark.</span>
        </div>
      </div>
    </footer>
  );
}

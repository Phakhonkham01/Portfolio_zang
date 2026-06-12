import { site } from "@/lib/site";

const stats = [
  { num: "10+", label: "Years designing" },
  { num: "60+", label: "Products shipped" },
  { num: "∞", label: "Pixels nudged" },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="about-grid">
        <div>
          <div className="section-eyebrow about-eyebrow">About</div>
          <h2 className="about-title">
            Designing at the edge of light and interface.
          </h2>
          <p className="about-p">
            I&apos;m a {site.role} who treats every screen as a surface for
            depth — glass, glow and motion used with restraint to make complex
            products feel effortless.
          </p>
          <p className="about-p about-p--last">
            Over the past decade I&apos;ve partnered with startups and studios
            to ship work that&apos;s as considered under the hood as it is on
            the surface. Currently exploring spatial UI and generative systems.
          </p>
          <div className="about-stats">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="stat-num">{s.num}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="headshot">
          <div className="headshot-glow" />
          <span className="headshot-label">headshot →</span>
        </div>
      </div>
    </section>
  );
}

import { site, skills } from "@/lib/site";

export default function Hero() {
  // duplicated once so the marquee loops seamlessly (-50% translate)
  const skillsLoop = [...skills, ...skills];

  return (
    <>
      <section className="hero">
        <div className="hero-pill">
          <span className="hero-pill-dot" />
          Available for new work
        </div>
        <h1 className="hero-name">{site.name}</h1>
        <p className="hero-sub">
          {site.role} crafting tactile, future-facing interfaces where motion,
          light and clarity do the heavy lifting.
        </p>
      </section>

      <div className="marquee">
        <div className="marquee-track">
          {skillsLoop.map((skill, i) => (
            <span className="marquee-item" key={i}>
              {skill}
              <span className="marquee-diamond">◆</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

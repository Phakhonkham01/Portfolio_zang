import { cards } from "@/lib/site";

export default function Work() {
  return (
    <section id="work" className="section">
      <div className="work-head">
        <div>
          <div className="section-eyebrow work-head-eyebrow">Selected Work</div>
          <h2 className="work-title">Things I&apos;ve shipped.</h2>
        </div>
        <p className="work-lead">
          A mix of product, brand and experimental work. Hover for the glow.
        </p>
      </div>

      <div className="bento">
        {cards.map((card) => (
          <a href="#" className={`card ${card.area}`} key={card.n}>
            <div className="card-shot">
              <span className="card-shot-label">{card.shot}</span>
              <span className="card-num">{card.n}</span>
            </div>
            <div className="card-body">
              <div>
                <div className="card-category">{card.category}</div>
                <div className="card-title">{card.title}</div>
              </div>
              <span className="card-arrow">↗</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

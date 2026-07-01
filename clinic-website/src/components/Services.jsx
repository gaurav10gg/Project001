import { PILLARS, DENTAL_CARDS, DENTAL_MORE } from "../data";
import { IconByName, ArrowRight, Tooth } from "./Icons";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section className="section section--sand" id="services">
      <div className="wrap">
        <Reveal className="section-head section-head--center">
          <p className="eyebrow">What we do</p>
          <h2 className="section-title">Complete care, thoughtfully combined</h2>
          <p className="section-sub">
            Three areas of expertise working together — so your smile, skin and wellbeing
            are looked after in one place.
          </p>
        </Reveal>

        <div className="pillars">
          {PILLARS.map((p, i) => {
            const Icon = IconByName[p.icon];
            return (
              <Reveal key={p.title} delay={i * 80}>
                <article className={`pillar pillar--${p.tone}`}>
                  <div className="pillar__icon">
                    <Icon />
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <ul className="pillar__list">
                    {p.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Dental treatment cards */}
        <Reveal className="section-head" style={{ marginTop: "4rem" }}>
          <p className="eyebrow">Dental care</p>
          <h2 className="section-title">Popular dental treatments</h2>
          <p className="section-sub">
            Everyday check-ups to full-mouth rehabilitation, always done gently.
          </p>
        </Reveal>

        <div className="cards">
          {DENTAL_CARDS.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 80}>
              <article className="card">
                <div className="card__media">
                  <img src={c.img} alt={c.title} loading="lazy" />
                  <span className="card__tag">{c.tag}</span>
                </div>
                <div className="card__body">
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Secondary dental list */}
        <Reveal style={{ marginTop: "3rem" }}>
          <div className="chips chips--teal">
            {DENTAL_MORE.map((d) => (
              <div className="chip" key={d}>
                <Tooth />
                {d}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

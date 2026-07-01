import { WHY } from "../data";
import Reveal from "./Reveal";

export default function Why() {
  return (
    <section className="section section--teal">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow eyebrow--light">Why patients choose us</p>
          <h2 className="section-title">The right choice for your smile &amp; skin</h2>
          <p className="section-sub">
            The things our patients tell us they value most, again and again.
          </p>
        </Reveal>

        <div className="why__grid">
          {WHY.map((w, i) => (
            <Reveal className="why__item" key={w.title} delay={i * 80}>
              <div className="rule-top" />
              <span className="why__num">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

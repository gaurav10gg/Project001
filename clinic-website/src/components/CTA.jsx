import { CLINIC } from "../data";
import { Phone, ArrowRight } from "./Icons";
import Reveal from "./Reveal";

export default function CTA() {
  return (
    <section className="section cta">
      <div className="wrap cta__inner">
        <Reveal>
          <h2 className="cta__title">
            Looking for expert <em>dental &amp; cosmetic</em> care?
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <div style={{ display: "flex", gap: "0.9rem", flexWrap: "wrap" }}>
            <a className="btn btn--light" href={CLINIC.phoneHref}>
              <Phone /> {CLINIC.phoneDisplay}
            </a>
            <a className="btn btn--coral" href="#contact">
              Book a visit <ArrowRight />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

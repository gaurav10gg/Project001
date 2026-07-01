import { COSMETIC, CLINIC } from "../data";
import { Sparkle, Droplet, Leaf, Phone } from "./Icons";
import Reveal from "./Reveal";

// Rotate a small icon set so the list feels hand-made, not uniform.
const icons = [Sparkle, Droplet, Leaf];

export default function Cosmetic() {
  return (
    <section className="section" id="cosmetic">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow eyebrow--coral">Cosmetic · Skin · Hair · Laser · Slimming</p>
          <h2 className="section-title">Cosmetic &amp; wellness treatments</h2>
          <p className="section-sub">
            Aesthetic care for skin, hair and body — led by an experienced cosmetologist,
            with visible, natural-looking results.
          </p>
        </Reveal>

        <Reveal>
          <div className="chips">
            {COSMETIC.map((c, i) => {
              const Icon = icons[i % icons.length];
              return (
                <div className="chip" key={c}>
                  <Icon />
                  {c}
                </div>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div
            style={{
              marginTop: "2rem",
              display: "flex",
              gap: "1rem",
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <a className="btn btn--coral" href={CLINIC.phoneHref}>
              <Phone /> Ask about a treatment
            </a>
            <span style={{ color: "var(--ink-soft)", fontSize: "0.95rem" }}>
              Not sure what you need? We&apos;ll guide you at your consultation.
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { useRef, useState, useCallback } from "react";
import { ArrowsLR, Phone } from "./Icons";
import Reveal from "./Reveal";
import { CLINIC } from "../data";
import beforeImg from "../assets/img/2-1-1.png";
import afterImg from "../assets/img/1-2.png";

export default function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const wrapRef = useRef(null);
  const dragging = useRef(false);

  const move = useCallback((clientX) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, pct)));
  }, []);

  const onDown = (e) => {
    dragging.current = true;
    move(e.clientX ?? e.touches?.[0]?.clientX);
  };
  const onMove = (e) => {
    if (!dragging.current) return;
    move(e.clientX ?? e.touches?.[0]?.clientX);
  };
  const onUp = () => {
    dragging.current = false;
  };

  return (
    <section className="section section--cream" id="results">
      <div className="wrap ba">
        <Reveal className="ba__copy">
          <p className="eyebrow">Real results</p>
          <h2 className="section-title">Before &amp; after smiles</h2>
          <p className="section-sub" style={{ marginBottom: "1.4rem" }}>
            Drag the slider to see the difference careful, considered treatment makes.
            Every transformation starts with a simple consultation.
          </p>
          <p style={{ color: "var(--ink-soft)" }}>
            From smile design and whitening to skin and hair treatments, our focus is on
            results that look natural and last.
          </p>
          <a className="btn btn--primary" href={CLINIC.phoneHref}>
            <Phone /> Start your consultation
          </a>
        </Reveal>

        <Reveal delay={80}>
          <div
            className="ba__slider"
            ref={wrapRef}
            onMouseDown={onDown}
            onMouseMove={onMove}
            onMouseUp={onUp}
            onMouseLeave={onUp}
            onTouchStart={onDown}
            onTouchMove={onMove}
            onTouchEnd={onUp}
            role="slider"
            aria-label="Before and after comparison"
            aria-valuenow={Math.round(pos)}
            aria-valuemin={0}
            aria-valuemax={100}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 4));
              if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 4));
            }}
          >
            <img className="ba__img" src={afterImg} alt="After treatment" draggable="false" />
            <span className="ba__label ba__label--after">After</span>
            <img
              className="ba__img"
              src={beforeImg}
              alt="Before treatment"
              draggable="false"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            />
            <span className="ba__label ba__label--before">Before</span>
            <div className="ba__handle" style={{ left: `${pos}%` }}>
              <span className="ba__grip">
                <ArrowsLR />
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

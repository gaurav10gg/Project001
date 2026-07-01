import { REVIEWS } from "../data";
import { Star } from "./Icons";
import Reveal from "./Reveal";

export default function Reviews() {
  return (
    <section className="section" id="reviews">
      <div className="wrap">
        <Reveal className="section-head section-head--center">
          <p className="eyebrow">Patient stories</p>
          <h2 className="section-title">Hear from our happy patients</h2>
          <p className="section-sub">
            A few words from people we&apos;ve recently cared for — dental and cosmetic alike.
          </p>
        </Reveal>

        <div className="reviews__grid">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name + r.treat} delay={(i % 2) * 80}>
              <figure className="review">
                <figcaption className="review__foot">
                  <span className="review__avatar">{r.name[0]}</span>
                  <span>
                    <span className="review__name">{r.name}</span>
                    <br />
                    <span className="review__treat">{r.treat}</span>
                  </span>
                </figcaption>
                <div className="review__content">
                  <div className="review__stars" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} />
                    ))}
                  </div>
                  <blockquote className="review__text">{r.text}</blockquote>
                </div>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

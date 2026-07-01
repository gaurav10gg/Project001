import { useState } from "react";
import { CLINIC } from "../data";
import { Pin, Phone, Clock, Mail, ArrowRight } from "./Icons";
import Reveal from "./Reveal";

const treatments = {
  Dental: [
    "Dental checkup & X-ray",
    "Scaling & polishing",
    "Root canal treatment",
    "Braces / Invisalign",
    "Crowns, bridges & dentures",
    "Teeth whitening",
    "Smile design",
  ],
  "Cosmetic & Wellness": [
    "PRP therapy",
    "Chemical peel",
    "Botox & fillers",
    "Laser hair removal",
    "Slimming",
    "Acne treatment",
  ],
};

export default function Contact() {
  const [status, setStatus] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = (data.get("name") || "").toString().trim();
    const phone = (data.get("phone") || "").toString().trim();
    if (!name || !phone) {
      setStatus("Please add your name and phone number.");
      return;
    }
    setStatus(`Thanks, ${name} — we'll call you back shortly to confirm a time.`);
    e.currentTarget.reset();
  };

  return (
    <section className="section section--sand" id="contact">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">Visit us</p>
          <h2 className="section-title">Plan your visit</h2>
          <p className="section-sub">
            Find us in Heritage Town, or send a request and we&apos;ll call you back.
          </p>
        </Reveal>

        <div className="contact__grid">
          <Reveal>
            <div className="info-block">
              <span className="info-block__icon">
                <Pin />
              </span>
              <div>
                <h4>Our location</h4>
                <p>{CLINIC.address}</p>
                <p>
                  <a href={CLINIC.mapsSearch} target="_blank" rel="noopener noreferrer">
                    Get directions <ArrowRight style={{ width: 16, height: 16, verticalAlign: "-3px" }} />
                  </a>
                </p>
              </div>
            </div>

            <div className="info-block">
              <span className="info-block__icon">
                <Phone />
              </span>
              <div>
                <h4>Call us</h4>
                <p>
                  <a href={CLINIC.phoneHref}>{CLINIC.phoneDisplay}</a>
                </p>
                <p>We&apos;ll help you book a convenient time.</p>
              </div>
            </div>

            <div className="info-block">
              <span className="info-block__icon">
                <Clock />
              </span>
              <div style={{ flex: 1 }}>
                <h4>Opening hours</h4>
                {CLINIC.hours.map((h) => (
                  <div className="hours-row" key={h.day}>
                    <span>{h.day}</span>
                    <span className={h.closed ? "closed" : ""}>{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="map">
              <iframe
                title="Map to Dr. Hema's Clinic"
                src={CLINIC.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          <Reveal delay={80}>
            <form className="form" onSubmit={onSubmit} noValidate>
              <div className="form__grid">
                <div className="field">
                  <label htmlFor="name">Name</label>
                  <input id="name" name="name" type="text" autoComplete="name" required />
                </div>
                <div className="field">
                  <label htmlFor="phone">Phone</label>
                  <input id="phone" name="phone" type="tel" autoComplete="tel" required />
                </div>
                <div className="field field--full">
                  <label htmlFor="treatment">Preferred treatment</label>
                  <select id="treatment" name="treatment" defaultValue="">
                    <option value="" disabled>
                      Select a treatment
                    </option>
                    {Object.entries(treatments).map(([group, list]) => (
                      <optgroup label={group} key={group}>
                        {list.map((t) => (
                          <option key={t}>{t}</option>
                        ))}
                      </optgroup>
                    ))}
                    <option>Something else</option>
                  </select>
                </div>
                <div className="field field--full">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows="4" />
                </div>
                <div className="field field--full" style={{ gap: "1rem" }}>
                  <button className="btn btn--primary" type="submit">
                    <Mail /> Send request
                  </button>
                  {status && (
                    <p className="form__status" role="status" aria-live="polite">
                      {status}
                    </p>
                  )}
                </div>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

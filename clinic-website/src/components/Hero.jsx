import { CLINIC, STATS } from "../data";
import { Phone, ArrowRight, Certificate } from "./Icons";
import Reveal from "./Reveal";
import clinicFront from "../assets/img/clinic-front.png";

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero__inner">
        <div className="hero__copy">
          <Reveal>
            <div className="hero__pills">
              <span className="pill">Dentistry</span>
              <span className="pill pill--coral">Cosmetic &amp; Skin</span>
              <span className="pill">Ayurveda &amp; Wellness</span>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <h1 className="hero__title">
              One clinic.<br />
              <em>Every kind of care.</em>
            </h1>
          </Reveal>

          <Reveal delay={120}>
            <p className="hero__lede">
              Dental, cosmetic, hair, laser and ayurveda wellness treatments — all in
              the heart of Heritage Town, Puducherry. Painless, hygienic and genuinely
              patient-first.
            </p>
          </Reveal>

          <Reveal delay={180}>
            <div className="hero__actions">
              <a className="btn btn--primary" href={CLINIC.phoneHref}>
                <Phone /> Book an Appointment
              </a>
              <a className="btn btn--ghost" href="#services">
                Explore Services <ArrowRight />
              </a>
            </div>
          </Reveal>

          <Reveal delay={240}>
            <div className="hero__meta">
              {STATS.map((s) => (
                <div className="hero__meta-item" key={s.label}>
                  <span className="hero__meta-num">{s.num}</span>
                  <span className="hero__meta-label">{s.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="hero__media" delay={120}>
          <span className="hero__frame" aria-hidden="true" />
          <img
            className="hero__photo"
            src={clinicFront}
            alt="Dr. Hema's Dental & Cosmetic Clinic in Heritage Town, Puducherry"
            width="1024"
            height="768"
          />
          <div className="hero__card">
            <Certificate />
            <div>
              <strong>{CLINIC.doctor}</strong>
              <span>Aesthetic Dental Surgeon &amp; Cosmetologist</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

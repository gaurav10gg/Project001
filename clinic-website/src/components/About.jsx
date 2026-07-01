import { CLINIC } from "../data";
import { Check } from "./Icons";
import Reveal from "./Reveal";
import aboutImg from "../assets/img/About-1-1.webp";

const points = [
  "One-stop dental & cosmetic care",
  "Sterile, hygienic clinic",
  "Comfortable for children",
  "Clear, honest guidance",
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="wrap about__grid">
        <Reveal className="about__media">
          <img src={aboutImg} alt="Inside Dr. Hema's clinic" />
          <div className="about__badge">
            <b>15+</b>
            <span>Years caring</span>
          </div>
        </Reveal>

        <Reveal className="about__text" delay={80}>
          <p className="eyebrow">About the clinic</p>
          <h2 className="section-title">
            One stop for all your dental &amp; cosmetic needs.
          </h2>
          <p className="lead">
            For years, families across Puducherry have trusted us for careful,
            unhurried treatment.
          </p>
          <p>
            We keep the clinic clean and well organised, explain every step before we
            begin, and take real time over patient comfort — so children and first-time
            visitors feel at ease from the moment they sit down. Dentistry, cosmetic and
            skin care, and ayurvedic wellness all sit under one trusted roof.
          </p>

          <ul className="checklist">
            {points.map((p) => (
              <li key={p}>
                <Check /> {p}
              </li>
            ))}
          </ul>

          <div className="about__sign">
            <div>
              <b>{CLINIC.doctor}</b>
              <br />
              <span>{CLINIC.creds}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { CLINIC, NAV } from "../data";
import { Pin, Phone, Clock, Tooth } from "./Icons";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div className="footer__col">
            <a className="brand" href="#top">
              <Tooth className="line-icon brand__mark" style={{ color: "var(--mustard)" }} />
              <span>
                <span className="brand__name">{CLINIC.name}</span>
                <span className="brand__tag">Dental &amp; Cosmetic · Ayurveda</span>
              </span>
            </a>
            <p className="footer__about">
              One clinic for dentistry, cosmetic &amp; skin, hair, laser, slimming and
              ayurvedic wellness — in the heart of Heritage Town, Puducherry.
            </p>
            <p style={{ fontSize: "0.85rem", color: "rgba(250,246,238,0.6)" }}>
              {CLINIC.doctor} · {CLINIC.creds}
            </p>
          </div>

          <div className="footer__col">
            <h4>Explore</h4>
            {NAV.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </div>

          <div className="footer__col">
            <h4>Treatments</h4>
            <a href="#services">Dentistry</a>
            <a href="#cosmetic">Cosmetic &amp; Skin</a>
            <a href="#cosmetic">Hair &amp; PRP</a>
            <a href="#cosmetic">Laser &amp; Slimming</a>
            <a href="#services">Ayurveda &amp; Wellness</a>
          </div>

          <div className="footer__col">
            <h4>Get in touch</h4>
            <ul className="footer__contact">
              <li>
                <Pin />
                <span>{CLINIC.address}</span>
              </li>
              <li>
                <Phone />
                <a href={CLINIC.phoneHref}>{CLINIC.phoneDisplay}</a>
              </li>
              <li>
                <Clock />
                <span>Open Mon–Sat, 10am – 8pm · Closed Sundays</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {year} {CLINIC.fullName}. All rights reserved.
          </p>
          <p>Heritage Town · Puducherry 605001</p>
        </div>
      </div>
    </footer>
  );
}

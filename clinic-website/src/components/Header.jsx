import { useState } from "react";
import { CLINIC, NAV } from "../data";
import { Phone, Clock, Tooth } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="topbar">
        <div className="wrap topbar__inner">
          <div className="topbar__group">
            <span className="topbar__item">
              <Clock />
              Open daily 10am – 8pm
            </span>
            <span className="topbar__item">
              <span className="topbar__badge">Closed Sundays</span>
            </span>
          </div>
          <div className="topbar__group">
            <span className="topbar__item">
              <Phone />
              <a href={CLINIC.phoneHref}>{CLINIC.phoneDisplay}</a>
            </span>
          </div>
        </div>
      </div>

      <header className="header" id="top">
        <div className="wrap header__inner">
          <a className="brand" href="#top" aria-label={`${CLINIC.fullName} — home`}>
            <Tooth className="line-icon brand__mark" />
            <span>
              <span className="brand__name">{CLINIC.name}</span>
              <span className="brand__tag">Dental &amp; Cosmetic · Ayurveda</span>
            </span>
          </a>

          <nav className={`nav ${open ? "is-open" : ""}`} aria-label="Primary">
            <div className="nav__links" onClick={() => setOpen(false)}>
              {NAV.map((n) => (
                <a key={n.href} href={n.href}>
                  {n.label}
                </a>
              ))}
            </div>
            <div className="nav__cta">
              <a className="btn btn--primary" href={CLINIC.phoneHref}>
                <Phone /> Book Appointment
              </a>
            </div>
            <button
              className="nav-toggle"
              aria-expanded={open}
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span />
            </button>
          </nav>
        </div>
      </header>
    </>
  );
}

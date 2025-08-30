import React from "react";
import { Link } from "react-router-dom";
import "./staff-option-page.css";

/**
 * Optional props you can pass:
 * - buildingImage: right panel background image URL
 * - universitySeal: left panel round seal image URL
 * - badges: array of { src, alt } for the bottom badges (left panel)
 */
export default function MFHISLanding({
  buildingImage = "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1400&auto=format&fit=crop", // placeholder
  universitySeal = "",
  badges = [
    {
      src: "https://dummyimage.com/100x36/ffffff/333333&text=ISO+9001",
      alt: "ISO 9001",
    },
    {
      src: "https://dummyimage.com/120x36/ffffff/333333&text=THE+2023",
      alt: "Times Higher Ed 2023",
    },
    {
      src: "https://dummyimage.com/120x36/ffffff/333333&text=Quality+Mgmt",
      alt: "Quality Management",
    },
  ],
}) {
  return (
    <main className="mfhis">
      {/* Left panel */}
      <section className="mfhis__left">
        <header className="mfhis__brand">
          <div className="mfhis__crest">
            {/* Small crest badge – replace with your actual logo if available */}
            <span className="crest__inner">BSU</span>
          </div>
          <div className="mfhis__brand-text">
            <p className="brand-line brand-line--top">
              Bulacan State University
            </p>
            <p className="brand-line brand-line--sub">
              University Health Services
            </p>
          </div>
        </header>

        <div className="mfhis__seal">
          {universitySeal ? (
            <img src={universitySeal} alt="University Health Services Seal" />
          ) : (
            <div className="seal__placeholder" aria-hidden="true">
              <div className="snake">⚕</div>
              <span>Bulacan State University</span>
              <span>Health Services</span>
            </div>
          )}
        </div>

        <h1 className="mfhis__title">
          Multi-Functional Health <br /> Information System
        </h1>

        <footer
          className="mfhis__badges"
          aria-label="certifications and rankings"
        >
          {badges.map((b, i) => (
            <img key={i} src={b.src} alt={b.alt} />
          ))}
        </footer>
      </section>

      {/* Right panel */}
      <section
        className="mfhis__right"
        style={{ "--bg-url": `url('${buildingImage}')` }}
      >
        <div className="mfhis__right-inner">
          <h2 className="mfhis__headline">
            Access Your Health <br />
            Information with <span className="accent">MFHIS</span>
          </h2>

          <div className="mfhis__cards" role="list">
            <Link to="/aims/">
              <Card
                icon={<DocIcon />}
                title="Automated Inventory"
                subtitle="Management System"
              />
            </Link>
            <Card
              icon={<UsersIcon />}
              title="Client Queuing"
              subtitle="Management System"
            />
            <Card
              icon={<StethIcon />}
              title="Assessment App for"
              subtitle="Diagnostic Purposes"
            />
          </div>

          <button
            className="mfhis__logout"
            type="button"
            onClick={() => alert("Logged out!")}
          >
            Logout
          </button>
        </div>
      </section>
    </main>
  );
}

/* ---------- Small presentational components ---------- */

function Card({ icon, title, subtitle }) {
  return (
    <article className="feature" role="listitem">
      <div className="feature__icon" aria-hidden="true">
        {icon}
      </div>
      <div className="feature__text">
        <p className="feature__title">{title}</p>
        <p className="feature__subtitle">{subtitle}</p>
      </div>
    </article>
  );
}

/* ---------- Inline SVG icons (no external assets needed) ---------- */

function DocIcon() {
  return (
    <svg viewBox="0 0 24 24" className="i">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M8 13h8M8 17h8M8 9h2" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg viewBox="0 0 24 24" className="i">
      <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function StethIcon() {
  return (
    <svg viewBox="0 0 24 24" className="i">
      <circle cx="19" cy="5" r="3" />
      <path d="M19 8v5a6 6 0 0 1-12 0V5" />
      <path d="M5 5h4" />
      <path d="M15 21h4a2 2 0 0 0 2-2v-1" />
    </svg>
  );
}

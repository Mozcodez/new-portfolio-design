import { useState } from "react";
import "./About.css";

const tabs = ["About", "Experience", "Education", "Skills"];

const info = [
  { key: "Name", val: "Elizabeth Ignatus " },
  { key: "Email", val: "elizabethmwakalile1999@gmail.com" },
  { key: "Nationality", val: "Tanzanian" },
  { key: "Phone", val: "+91 93199 83161" },
  { key: "Experience", val: "5+ Years" },
  { key: "Freelance", val: "Available", highlight: true },
  { key: "Language", val: "English, Kiswahili" },
  { key: "Location", val: "Dar es Salaam, TZ" },
];

const experience = [
  {
    date: "2023 – Present",
    role: "Chief Executive Officer",
    company: "EPIC Tanzania.ltd",
  },
  {
    date: "2023 – 2024",
    role: " Cardiovascular Technologist",
    company: "Tumbi Regional Refferal Hospital",
  },
  {
    date: "2022 – 2023",
    role: "Cardiovascular Technologist(Volunteer)",
    company: "Muhimbili(Mloganzila) National Hospital",
  },
  {
    date: "2022 – 2023",
    role: "Cardiovascular Technologist(Trainee)",
    company: "Japee Hospital, India",
  },
];

const education = [
  {
    date: "2018 – 2022",
    role: "Bsc. Cardiovascular Technology ",
    company: "Galgotias University - Uttar Pradesh, India",
  },
  {
    date: "2015 – 2017",
    role: "Advanced Certificate of Secondary Education(ACSEE)",
    company: "St. Anthony Secondary School",
  },
  {
    date: "2011 – 2014",
    role: "Certificate of Secondary Education(CSEE)",
    company: "Filbert Bayi Secondary School",
  },
];

const skills = [
  { name: "Communication", pct: 90 },
  { name: "Leadership", pct: 80 },
  { name: "Teamwork", pct: 75 },
  { name: "Clinical Skills", pct: 70 },
  { name: "Medical Knowledge", pct: 70 },
  { name: "Patient Care", pct: 70 },
];

export default function About() {
  const [active, setActive] = useState(0);

  return (
    <section className="about" id="about">
      <div className="sec-inner about-inner">
        {/* Left: photo */}
        <div className="about-photo-wrap">
          <img
            src="/assets/eliza-about.webp"
            alt="Elizabeth Ignatus"
            className="about-photo"
          />
          <div className="about-badge">
            5+
            <span>Yrs Exp.</span>
          </div>
        </div>

        {/* Right: bio + tabs */}
        <div className="about-info">
          <div className="sec-eyebrow">About Me</div>
          <p className="about-hello">Hello I'm</p>
          <h2 className="about-name">Elizabeth Ignatus</h2>
          <p className="about-sub">Director Epic · Based in Dar es Salaam</p>
          <p className="about-bio">
            A passionate advocate for global opportunity. As Director of EPIC
            Tanzania, I connect individuals across East Africa with world-class
            education, medical, and financial pathways turning ambitions into
            life-changing realities, one client at a time.
          </p>

          {/* Tabs */}
          <div className="about-tabs">
            {tabs.map((t, i) => (
              <button
                key={i}
                className={`tab-btn${active === i ? " active" : ""}`}
                onClick={() => setActive(i)}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Panel: About */}
          {active === 0 && (
            <div className="tab-panel">
              <div className="info-grid">
                {info.map((row, i) => (
                  <div className="info-row" key={i}>
                    <span className="info-key">{row.key}</span>
                    <span
                      className={`info-val${row.highlight ? " highlight" : ""}`}
                    >
                      {row.val}
                    </span>
                  </div>
                ))}
              </div>
              <a
                href="/assets/Eliza3.pdf"
                download="Elizabeth-Ignatus-Resume.pdf"
                className="download-btn"
              >
                ↓ Download Resume
              </a>
            </div>
          )}

          {/* Panel: Experience */}
          {active === 1 && (
            <div className="tab-panel">
              {experience.map((e, i) => (
                <div className="exp-item" key={i}>
                  <div className="exp-date">{e.date}</div>
                  <div>
                    <div className="exp-role">{e.role}</div>
                    <div className="exp-company">{e.company}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Panel: Education */}
          {active === 2 && (
            <div className="tab-panel">
              {education.map((e, i) => (
                <div className="exp-item" key={i}>
                  <div className="exp-date">{e.date}</div>
                  <div>
                    <div className="exp-role">{e.role}</div>
                    <div className="exp-company">{e.company}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Panel: Skills */}
          {active === 3 && (
            <div className="tab-panel">
              <div className="skill-grid">
                {skills.map((s, i) => (
                  <div className="skill-card" key={i}>
                    <div className="skill-header">
                      <span className="skill-name">{s.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

import "./Services.css";

const services = [
  {
    name: "Study Abroad Consulting",
    href: "https://www.epictz.com/study-abroad.html",
  },
  {
    name: "University Admissions Support",
    href: "https://www.epictz.com/study-abroad.html",
  },
  {
    name: "Medical Tourism",
    href: "https://www.epictz.com/medical-tourism.html",
  },
  { name: "Medical Imports", href: "https://www.epictz.com/imports.html" },
  {
    name: "Money Transfer Services",
    href: "https://www.epictz.com/money-transfer.html",
  },
  {
    name: "Education Career Guidance",
    href: "https://www.epictz.com/study-abroad.html",
  },
];

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="sec-inner services-inner">
        {/* Left */}
        <div className="services-intro">
          <div className="sec-eyebrow">Services</div>
          <h2 className="sec-title">
            My <em>specialties</em>
          </h2>
          <p>
            I help individuals across East Africa access world-class
            opportunities from securing university placements abroad to
            navigating medical and financial solutions overseas.
          </p>
          <a
            href="mailto:elizabethmwakalile1999@gmail.com"
            className="services-email"
          >
            <svg viewBox="0 0 24 24">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            elizabethmwakalile1999@gmail.com
          </a>
        </div>

        {/* Right */}
        <ul className="service-list">
          {services.map((service, i) => (
            <li key={i} className="service-item">
              <a href={service.href} target="_blank" rel="noreferrer">
                <span className="si-num">0{i + 1}</span>
                <span className="si-name">{service.name}</span>
                <span className="si-arrow">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

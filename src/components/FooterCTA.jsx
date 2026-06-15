import "./FooterCTA.css";
import {
  FaLinkedinIn,
  FaInstagram,
  FaThreads,
  FaWhatsapp,
  FaPhone,
  FaEnvelope,
  FaLocationPin,
} from "react-icons/fa6";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];
const socials = [
  {
    icon: <FaLinkedinIn />,
    name: "LinkedIn",
    href: "https://linkedin.com/in/elizabeth-mwakalile-94143a228/",
  },
  {
    icon: <FaInstagram />,
    name: "Instagram",
    href: "https://www.instagram.com/lizbeth_ignatus/",
  },
  {
    icon: <FaThreads />,
    name: "Threads",
    href: "https://threads.com/lizbeth_ignatus/",
  },
  {
    icon: <FaWhatsapp />,
    name: "WhatsApp",
    href: "https://wa.me/919319983161",
  },
];

export default function FooterCTA() {
  return (
    <footer className="footer" id="footer-cta">
      <div className="sec-inner">
        {/* Top row */}
        <div className="footer-top">
          {/* Brand col */}
          <div className="footer-brand">
            <div className="footer-logo">
              Elizabeth<span>.</span>
            </div>
            <p className="footer-tagline">
              Connecting East Africa to world-class education, medical, and
              financial opportunities — one client at a time.
            </p>
            <div className="footer-socials">
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.name}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav col */}
          <div className="footer-col">
            <div className="footer-col-title">Navigation</div>
            <ul>
              {navLinks.map((l, i) => (
                <li key={i}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services col */}
          <div className="footer-col">
            <div className="footer-col-title">Services</div>
            <ul>
              <li>
                <a href="https://www.epictz.com/study-abroad.html">
                  Study Abroad
                </a>
              </li>
              <li>
                <a href="https://www.epictz.com/medical-tourism.html">
                  Medical Tourism
                </a>
              </li>
              <li>
                <a href="https://www.epictz.com/imports.html">
                  Medical Imports
                </a>
              </li>
              <li>
                <a href="https://www.epictz.com/money-transfer.html">
                  Money Transfer
                </a>
              </li>
              <li>
                <a href="https://www.epictz.com/study-abroad.html">
                  Education Consulting
                </a>
              </li>
            </ul>
          </div>

          {/* Contact col */}
          <div className="footer-col">
            <div className="footer-col-title">Contact</div>
            <ul className="footer-contact-list">
              <li>
                <span className="fc-icon">
                  <FaEnvelope />
                </span>
                <a href="mailto:elizabethmwakalile1999@gmail.com">
                  elizabethmwakalile1999@gmail.com
                </a>
              </li>
              <li>
                <span className="fc-icon">
                  <FaPhone />
                </span>
                <a href="tel:+919319983161">+91 93199 83161</a>
              </li>
              <li>
                <span className="fc-icon">
                  <FaLocationPin />
                </span>
                Dar es Salaam, Tanzania
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider" />

        {/* Bottom row */}
        <div className="footer-bottom">
          <div className="footer-copy">
            © {new Date().getFullYear()} Elizabeth Ignatus · EPIC Tanzania. All
            Rights Reserved.
          </div>
          <a
            href="https://epictz.com"
            target="_blank"
            rel="noreferrer"
            className="footer-site"
          >
            epictz.com ↗
          </a>
        </div>
      </div>
    </footer>
  );
}

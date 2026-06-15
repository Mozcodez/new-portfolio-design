import { useState } from "react";
import "./Navbar.css";

const links = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Reviews", href: "#testimonials" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <div className="logo">
          Elizabeth<span>.</span>
        </div>

        {/* Desktop links */}
        <ul className="nav-links">
          {links.map((l, i) => (
            <li key={i}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
          <li>
            <a href="#contact" className="nav-cta">
              Let's Talk
            </a>
          </li>
        </ul>

        {/* Hamburger button */}
        <button
          className={`hamburger${open ? " open" : ""}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`mobile-menu${open ? " open" : ""}`}>
        <ul>
          {links.map((l, i) => (
            <li key={i}>
              <a href={l.href} onClick={close}>
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#contact" className="mobile-cta" onClick={close}>
              Let's Talk
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

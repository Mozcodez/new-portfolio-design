import { useState } from "react";
import "./Brands.css";
import {
  FaLinkedinIn,
  FaInstagram,
  FaThreads,
  FaWhatsapp,
} from "react-icons/fa6";

const socials = [
  {
    icon: <FaLinkedinIn />,
    name: "LinkedIn",
    label: "Elizabeth Ignatus",
    href: "https://linkedin.com/in/elizabeth-mwakalile-94143a228/",
  },
  {
    icon: <FaInstagram />,
    name: "Instagram",
    label: "@lizbeth_ignatus",
    href: "https://www.instagram.com/lizbeth_ignatus/",
  },
  {
    icon: <FaThreads />,
    name: "Threads",
    label: "@lizbeth_ignatus",
    href: "https://threads.com/lizbeth_ignatus/",
  },
  {
    icon: <FaWhatsapp />,
    name: "WhatsApp",
    label: "+91 93199 83161",
    href: "https://wa.me/919319983161",
  },
];

export default function Brands() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    const form = e.target;
    const data = new FormData(form);

    try {
      const res = await fetch("https://formspree.io/f/xrevoazj", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 5000);
      }
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section className="contact" id="contact">
      {/* Toast */}
      {status === "success" && (
        <div className="toast toast-success">
          ✓ Message sent! Elizabeth will get back to you soon.
        </div>
      )}
      {status === "error" && (
        <div className="toast toast-error">
          ✕ Something went wrong. Please try again.
        </div>
      )}

      <div className="sec-inner contact-inner">
        {/* Left — socials */}
        <div className="contact-left">
          <div className="sec-eyebrow">Get In Touch</div>
          <h2 className="sec-title">
            Let's <em>connect</em>
          </h2>
          <p className="contact-sub">
            Have a question or ready to start your journey? Reach out directly
            or find me on any of the platforms below.
          </p>
          <ul className="social-list">
            {socials.map((s, i) => (
              <li key={i}>
                <a href={s.href} target="_blank" rel="noreferrer">
                  <span className="social-icon">{s.icon}</span>
                  <div>
                    <div className="social-name">{s.name}</div>
                    <div className="social-handle">{s.label}</div>
                  </div>
                  <span className="social-arrow">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Right — contact form */}
        <div className="contact-right">
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your Name"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="youremail@example.com"
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="Inquiry"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Tell me how I can help you..."
                required
              />
            </div>
            <button
              type="submit"
              className="btn-primary form-submit"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending..." : "Send Message →"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

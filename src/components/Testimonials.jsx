import "./Testimonials.css";

const testimonials = [
  {
    quote:
      "I am using Epic for 2 years to receive money in India from Tanzania, best service, don't hesitate to use Epic.",
    name: "Kemmy Delosa",
    pos: "Money Transfer Client",
    initials: "KD",
  },
  {
    quote:
      "I was looking for a good University — EPIC made my dream come true. I am now pursuing B.Pharm at GITAM University.",
    name: "Richard Kamugisha",
    pos: "Study Abroad Client · Rwanda",
    initials: "RK",
  },
  {
    quote:
      "The quality of care I received was exceptional. The medical staff were highly professional and attentive, and the surgeons were very skilled.",
    name: "Rehema Kahwa",
    pos: "Medical Tourism Client",
    initials: "RK",
  },
  {
    quote:
      "The service offered great value for money. The treatment was much more affordable compared to my home country, best quality.",
    name: "James Chuwa",
    pos: "Medical Tourism Client",
    initials: "JC",
  },
];

function Stars() {
  return (
    <div className="testi-stars">
      {[...Array(5)].map((_, i) => (
        <div className="star" key={i} />
      ))}
    </div>
  );
}

function PersonIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  );
}

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="sec-inner">
        <div className="sec-eyebrow">Testimonials</div>
        <h2 className="sec-title">
          Client <em>feedback</em>
        </h2>
        <div className="testi-grid">
          {testimonials.map((t, i) => (
            <div className="testi-card" key={i}>
              <p className="testi-quote">"{t.quote}"</p>
              <div className="testi-author">
                <div className="testi-avatar">{t.initials}</div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-pos">{t.pos}</div>
                  <Stars />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

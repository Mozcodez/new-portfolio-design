import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="sec-inner hero-inner">
        {/* Left */}
        <div className="hero-left">
          <h1 className="hero-name">
            <span className="hero-first">Elizabeth</span>
            <span className="hero-last">
              Igna<span>tus</span>
            </span>
          </h1>

          <p className="hero-role">
            <strong>Director EPIC</strong> &amp; Education Consultant
            <br />
            Based in Dar es Salaam, Tanzania. I aid individuals with
            <br />
            pursuing their international education and medical opportunities
            overseas.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="btn-primary">
              Let's Talk
            </a>
            <a href="#about" className="btn-ghost">
              My Work
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <div className="stat-num">
                5<span>+</span>
              </div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat">
              <div className="stat-num">
                300<span>+</span>
              </div>
              <div className="stat-label">Satisfied Clients</div>
            </div>
            <div className="stat">
              <div className="stat-num">
                3.5<span>k</span>
              </div>
              <div className="stat-label">Services Offered</div>
            </div>
          </div>
        </div>

        {/* Right — image placeholder */}
        <div className="hero-img-wrap">
          <div className="hero-img-stack">
            <img
              src="/assets/eliza-hero.webp"
              alt="Elizabeth Ignatus"
              className="hero-photo hero-photo-bw"
            />
            <img
              src="/assets/eliza-hero-clr.webp"
              alt="Elizabeth Ignatus"
              className="hero-photo hero-photo-color"
            />
          </div>
          <div className="hero-badge">
            <div className="badge-num">08</div>
            <div className="badge-txt">Award Winner</div>
          </div>
        </div>
      </div>
    </section>
  );
}

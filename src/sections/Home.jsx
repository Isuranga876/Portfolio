import profile from "../assets/images/profile.jpg";
import SectionFX from "../components/SectionFX";

export default function Home() {
  return (
    <div className="hero glass hero-frame">
      <SectionFX variant="home" intensity={1.1} />

      <div className="hero-grid">
        {/* LEFT */}
        <div className="hero-left" data-reveal>
          <p className="muted">Hello, I’m</p>
          <h3 className="hero-name">Isuranga Bandara</h3>

          <h1 className="hero-title">
            <span className="accent">Aspiring Network Engineer</span> <br />
            & BICT Undergraduate
          </h1>

          <p className="hero-desc">
            I am a BICT undergraduate at Rajarata University of Sri Lanka, currently building my knowledge in computer networking. I also have experience in web and mobile application development using React, Flutter, and Dart. Beyond technology, I am passionate about leadership, teamwork, music, and creative design.
          </p>

          <div className="hero-actions" data-reveal>
            <a className="btn btn-primary hover-lift" href="#contact">
              Hire Me
            </a>
            <a className="btn btn-secondary hover-glow" href="/cv.pdf" download>
              Download CV
            </a>
          </div>

          <div className="hero-stats glass" data-reveal>
            <div className="stat">
              <div className="stat-num accent">Networking</div>
              <div className="stat-label muted">Current Focus</div>
            </div>
            <div className="stat">
              <div className="stat-num accent">Development</div>
              <div className="stat-label muted">Web & Mobile</div>
            </div>
            <div className="stat">
              <div className="stat-num accent">Leadership</div>
              <div className="stat-label muted">Teamwork & Management</div>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="hero-right" data-reveal>
          <div className="hero-photo-wrap">
            <div className="ring ring-1" />
            <div className="ring ring-2" />
            <img className="hero-photo hover-tilt" src={profile} alt="Isuranga Bandara" />
          </div>
        </div>
      </div>
    </div>
  );
}
import { Mail, ArrowDown } from "lucide-react";

function About() {
  return (
    <section id="home" className="hero section">
      <div className="hero-content">
        <p className="small-heading">HELLO, I'M</p>

        <h1>
          Aditi <span>Desai</span>
        </h1>

        <h2>Frontend Developer</h2>

        <p className="hero-description">
          I am a passionate Information Technology student
          interested in creating modern, responsive and
          user-friendly web applications.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn primary-btn">
            View My Work
          </a>

          <a href="#contact" className="btn outline-btn">
            Contact Me
          </a>
        </div>

       <div className="social-links">

  <a href="https://github.com/aditidesai2320-create" target="_blank" rel="noreferrer">
    GitHub
  </a>

  <a href="https://www.linkedin.com/in/aditi-desai-27b9a341a/" target="_blank" rel="noreferrer">
    LinkedIn
  </a>

  <a href="mailto:your-email@example.com">
    <Mail />
  </a>

</div>
      </div>

      <div className="hero-image">
        <div className="profile-circle">
          AD
        </div>
        <div className="floating-text">Creative Developer ✨</div>
      </div>

      <a href="#about" className="scroll-down">
        Explore More <ArrowDown size={17} />
      </a>
    </section>
  );
}

export default About;   
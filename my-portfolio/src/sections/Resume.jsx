import { Download, FileText, Eye } from "lucide-react";

function Resume() {
  return (
    <section id="resume" className="section">

      <div className="resume-card">

        <FileText size={45} />

        <p className="small-heading">MY RESUME</p>

        <h2>Want to know more about me?</h2>

        <p>
          Download my resume to explore my education,
          technical skills and projects.
        </p>

        <div className="resume-buttons">
<a
  href="/resume.pdf"
  target="_blank"
  rel="noreferrer"
  className="btn outline-btn"
>
  View Resume
</a>

<a
  href="/resume.pdf"
  download="Aditi_Desai_Resume.pdf"
  className="btn primary-btn"
>
  Download Resume
</a>
        </div>

      </div>

    </section>
  );
}

export default Resume;
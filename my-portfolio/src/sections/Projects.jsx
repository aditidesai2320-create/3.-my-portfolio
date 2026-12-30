import { ExternalLink } from "lucide-react";
const projects = [
  {
    title: "Decore",
    category: "E-Commerce Website",
    description:
      "A home decor shopping website with product browsing, wishlist and modern UI.",
    tech: "React, CSS, JavaScript"
  },
  {
    title: "BitBox",
    category: "Food Delivery Website",
    description:
      "A food delivery website with attractive design and user-friendly interface.",
    tech: "HTML, CSS, JavaScript, Bootstrap"
  },
  {
    title: "Shineora",
    category: "Jewellery Website",
    description:
      "A luxury jewellery website with an elegant and responsive design.",
    tech: "HTML, CSS, JavaScript"
  }
];

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section-heading">
        <p>MY WORK</p>
        <h2>Featured Projects</h2>
        <span>Some projects I have worked on.</span>
      </div>

      <div className="project-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={project.title}>
            <div className={`project-number number-${index + 1}`}>
              0{index + 1}
            </div>

            <p className="project-category">{project.category}</p>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="tech-list">{project.tech}</div>

           <div className="project-links">

  <a href="https://github.com/" target="_blank" rel="noreferrer">
    GitHub
  </a>

  <a href="#contact">
    <ExternalLink size={18} /> Details
  </a>

</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
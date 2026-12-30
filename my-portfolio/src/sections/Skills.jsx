const skills = [
  { name: "HTML", level: "Intermediate" },
  { name: "CSS", level: "Intermediate" },
  { name: "JavaScript", level: "Learning" },
  { name: "React JS", level: "Learning" },
  { name: "Bootstrap", level: "Intermediate" },
  { name: "Python", level: "Basic" },
  { name: "Java", level: "Basic" }
];

function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="section-heading">
        <p>WHAT I KNOW</p>
        <h2>My Technical Skills</h2>
        <span>Technologies and tools I work with.</span>
      </div>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <h3>{skill.name}</h3>
            <span>{skill.level}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
import "./styles/About.css";

// Figures taken from the resume.
const stats = [
  { value: "900+", label: "DSA problems solved", color: "var(--accentColor)" },
  { value: "2★", label: "CodeChef coder", color: "var(--accent3)" },
  { value: "92%", label: "ML model accuracy", color: "var(--accent2)" },
  { value: "5", label: "Client projects shipped", color: "var(--accent4)" },
];

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          I’m an engineering student passionate about <b>AI/ML and intelligent systems</b>, with a strong interest in building practical solutions using data and modern AI technologies. Alongside AI/ML, I work on <b>full-stack development</b>, building scalable and user-focused web applications. I enjoy learning new technologies, solving challenging problems, and turning ideas into real-world products.
        </p>
        <div className="about-stats">
          {stats.map((stat) => (
            <div
              className="about-stat"
              key={stat.label}
              style={{ "--stat": stat.color } as React.CSSProperties}
            >
              <span className="about-stat-value">{stat.value}</span>
              <span className="about-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;

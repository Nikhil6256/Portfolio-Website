import { IconType } from "react-icons";
import {
  FaBrain,
  FaCode,
  FaRobot,
  FaStar,
  FaTrophy,
  FaUsers,
} from "react-icons/fa6";
import "./styles/Achievements.css";

type Achievement = {
  title: string;
  detail: string;
  tag: string;
  icon: IconType;
  color: string;
};

// From the "Achievements & Certifications" section of the resume.
const achievements: Achievement[] = [
  {
    title: "Oracle Agentic AI Foundation Associate",
    detail: "Oracle University",
    tag: "Certification",
    icon: FaRobot,
    color: "var(--accentColor)",
  },
  {
    title: "Fundamentals of Deep Learning",
    detail: "NVIDIA Deep Learning Institute",
    tag: "Certification",
    icon: FaBrain,
    color: "var(--accent2)",
  },
  {
    title: "900+ problems solved",
    detail: "CodeChef · Codeforces · LeetCode",
    tag: "Competitive programming",
    icon: FaCode,
    color: "var(--accent4)",
  },
  {
    title: "2-Star Coder",
    detail: "CodeChef",
    tag: "Rating",
    icon: FaStar,
    color: "var(--accent3)",
  },
  {
    title: "Competition winner",
    detail: "Bureau of Indian Standards quiz · Inter-Zonal Badminton Championship",
    tag: "Award",
    icon: FaTrophy,
    color: "var(--accent3)",
  },
  {
    title: "Board Member",
    detail: "ACM Club",
    tag: "Leadership",
    icon: FaUsers,
    color: "var(--accentColor)",
  },
];

const Achievements = () => {
  return (
    <section className="achievements section-container" id="achievements">
      <p className="section-eyebrow">
        <b>04</b> Recognition
      </p>
      <h2>
        Achievements <span>&amp; certifications</span>
      </h2>
      <div className="achievements-grid">
        {achievements.map(({ title, detail, tag, icon: Icon, color }) => (
          <article
            className="achievement-card"
            key={title}
            style={{ "--ac": color } as React.CSSProperties}
          >
            <div className="achievement-icon">
              <Icon />
            </div>
            <div className="achievement-body">
              <span className="achievement-tag">{tag}</span>
              <h3>{title}</h3>
              <p>{detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Achievements;

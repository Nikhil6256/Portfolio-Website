import "./styles/Career.css";

type Role = {
  title: string;
  org: string;
  type: "Internship" | "Fellowship";
  start: string;
  range: string;
  summary: string;
  current?: boolean;
};

// Oldest first: the timeline grows downward to the glowing "now" dot.
const roles: Role[] = [
  {
    title: "Web Development Intern",
    org: "Innfokidaa Solutions Pvt. Ltd.",
    type: "Internship",
    start: "Jun '25",
    range: "June 2025",
    summary:
      "Learned web development fundamentals and worked on live mini-projects, gaining foundational experience in full-stack development workflows.",
  },
  {
    title: "Web Development Intern",
    org: "Cybronix Projects Pvt. Ltd.",
    type: "Internship",
    start: "Feb '26",
    range: "Feb 2026 – May 2026",
    summary:
      "Shipped secure REST APIs (JWT/OAuth, CRUD, validation middleware) for 5 client projects in Node.js and Express, and cut API response times by 25% with MongoDB query tuning and Redis caching.",
  },
  {
    title: "Automation Engineer Intern",
    org: "IIIT Bhagalpur",
    type: "Internship",
    start: "Jun '26",
    range: "June 2026 – July 2026",
    summary:
      "Raised ML prediction accuracy to 92% with XGBoost and Random Forest, and built a LangChain RAG pipeline over 5,000 documents that cut retrieval time by 35%.",
  },
  {
    title: "Young CXO Fellow",
    org: "Walchand College of Engineering",
    type: "Fellowship",
    start: "Jul '26",
    range: "July 2026 – Present",
    summary:
      "One of 30 students selected for a 9-month leadership fellowship with 1:1 mentorship from CXO-level alumni and leadership workshops.",
    current: true,
  },
];

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <p className="section-eyebrow">
          <b>02</b> Experience
        </p>
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {roles.map((role) => (
            <div className="career-info-box" key={role.org + role.start}>
              <div className="career-info-in">
                <div className="career-role">
                  <span
                    className={`chip career-badge ${
                      role.type === "Fellowship" ? "career-badge-fellow" : ""
                    }`}
                  >
                    {role.current && <i className="career-live" />}
                    {role.current ? "Current · " : ""}
                    {role.type}
                  </span>
                  <h4>{role.title}</h4>
                  <h5>{role.org}</h5>
                  <span className="career-range">{role.range}</span>
                </div>
                <h3>{role.start}</h3>
              </div>
              <p>{role.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;

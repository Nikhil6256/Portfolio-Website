import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Work = () => {
  useGSAP(() => {
    // Distance the cards must travel so the last one ends inside the viewport.
    // Computed lazily so it is re-measured on every ScrollTrigger refresh (resize).
    const getTranslateX = () => {
      const boxes = document.getElementsByClassName("work-box");
      const container = document.querySelector(".work-container");
      if (!boxes.length || !container) return 0;
      const rectLeft = container.getBoundingClientRect().left;
      const boxWidth = boxes[0].getBoundingClientRect().width;
      const parentWidth = boxes[0].parentElement!.getBoundingClientRect().width;
      const padding = parseInt(window.getComputedStyle(boxes[0]).padding) / 2;
      return Math.max(0, boxWidth * boxes.length - (rectLeft + parentWidth) + padding);
    };

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: () => `+=${getTranslateX()}`,
        scrub: true,
        pin: true,
        invalidateOnRefresh: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: () => -getTranslateX(),
      ease: "none",
    });

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  const projects = [
    {
      name: "Multi-Agent Research System",
      category: "Autonomous AI research pipeline",
      description:
        "Search → Reader → Writer → Critic agents that browse the live web and return a structured, self-scored research report.",
      tools: ["LangChain", "Gemini", "LCEL", "Tavily", "BeautifulSoup", "Streamlit"],
      image: "/images/multiagent-preview.webp",
      link: "https://github.com/Nikhil6256",
      color: "var(--accentColor)",
    },
    {
      name: "Insurance Premium Predictor",
      category: "Machine learning web app",
      description:
        "Random Forest model that sorts users into premium tiers with class probabilities, served through FastAPI and Streamlit.",
      tools: ["Scikit-learn", "Random Forest", "FastAPI", "Pydantic", "Streamlit"],
      image: "/images/insurance-preview.webp",
      link: "https://insurance-predictor-vnyn48uakqkpda9fxccm5z.streamlit.app/#insurance-premium-category-predictor",
      color: "var(--accent2)",
    },
    {
      name: "Chemical Products E-commerce",
      category: "E-commerce website",
      description:
        "Responsive storefront and product catalogue for a building-chemicals supplier.",
      tools: ["Web Development", "Responsive Design"],
      image: "/images/chemical-preview.webp",
      link: "https://vbjbuildingchemicals.com/",
      color: "var(--accent3)",
    },
    {
      name: "Social Media Agency Website",
      category: "Full-stack agency site",
      description:
        "Multi-service marketing site with an Express + MongoDB lead pipeline and real-time email alerts via Nodemailer.",
      tools: ["React", "Tailwind CSS", "Framer Motion", "Node.js", "MongoDB", "Nodemailer"],
      image: "/images/agency-preview.webp",
      link: "https://www.cybronixprojects.com/",
      color: "var(--accent4)",
    },
  ];

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <p className="section-eyebrow">
          <b>03</b> Selected projects
        </p>
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div
              className="work-box"
              key={project.name}
              style={{ "--pc": project.color } as React.CSSProperties}
            >
              <div className="work-info">
                <div className="work-title">
                  <h3>{String(index + 1).padStart(2, "0")}</h3>
                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <p className="work-desc">{project.description}</p>
                <div className="work-tools">
                  {project.tools.map((tool) => (
                    <span className="chip" key={tool}>
                      {tool}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="work-live-link"
                  data-cursor="disable"
                >
                  {project.link.includes("github.com") ? "View on GitHub ↗" : "View live site ↗"}
                </a>
              </div>
              <WorkImage image={project.image} alt={`${project.name} preview`} link={project.link} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;

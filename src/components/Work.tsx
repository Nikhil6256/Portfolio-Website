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
      category: "Autonomous AI Research Pipeline",
      tools: "LangChain, Gemini, Tavily, Streamlit, BeautifulSoup, Python, LCEL Chains, Multi-agent Architecture (Search → Reader → Writer → Critic)",
      image: "/images/multiagent-preview.webp",
      link: "https://github.com/Nikhil6256"
    },
    {
      name: "Insurance Cost Prediction System",
      category: "Machine Learning Web App",
      tools: "FastAPI, Streamlit, Scikit-learn, Python",
      image: "/images/insurance-preview.webp",
      link: "https://insurance-predictor-vnyn48uakqkpda9fxccm5z.streamlit.app/#insurance-premium-category-predictor"
    },
    {
      name: "Chemical Product E-commerce",
      category: "E-commerce Website",
      tools: "Web Development, Responsive Design",
      image: "/images/chemical-preview.webp",
      link: "https://vbjbuildingchemicals.com/"
    },
    {
      name: "Social Media Agency",
      category: "Agency Website",
      tools: "React, CSS Animations, GSAP, Responsive Design, Multi-page Layout, SEO Optimization, Contact Form Integration",
      image: "/images/agency-preview.webp",
      link: "https://www.cybronixprojects.com/"
    }
  ];

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{String(index + 1).padStart(2, "0")}</h3>
                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="work-live-link"
                  data-cursor="disable"
                >
                  {project.link.includes("github.com") ? "View on GitHub ↗" : "View Live Site ↗"}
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

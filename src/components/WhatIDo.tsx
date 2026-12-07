import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };
  useEffect(() => {
    if (!ScrollTrigger.isTouch) return;
    // Keep the exact handler references so cleanup really removes them.
    const cleanups = containerRef.current
      .filter((c): c is HTMLDivElement => !!c)
      .map((container) => {
        const onClick = () => handleClick(container);
        container.classList.remove("what-noTouch");
        container.addEventListener("click", onClick);
        return () => container.removeEventListener("click", onClick);
      });
    return () => cleanups.forEach((fn) => fn());
  }, []);
  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>{" "}
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 0)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>ENGINEER</h3>
              <h4>Machine Learning &amp; Data Science</h4>
              <p>
                Developing ML models, performing data analysis, and deploying
                intelligent solutions with explainable AI concepts.
              </p>
              <h5>Skillset &amp; tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">LangChain</div>
                <div className="what-tags">LangGraph</div>
                <div className="what-tags">RAG</div>
                <div className="what-tags">VectorDB</div>
                <div className="what-tags">Scikit-learn</div>
                <div className="what-tags">XGBoost</div>
                <div className="what-tags">Random Forest</div>
                <div className="what-tags">Deep Learning</div>
                <div className="what-tags">Sentence-BERT</div>
                <div className="what-tags">PCA</div>
                <div className="what-tags">OpenCV</div>
                <div className="what-tags">NumPy</div>
                <div className="what-tags">Pandas</div>
                <div className="what-tags">Matplotlib</div>
                <div className="what-tags">Seaborn</div>
                <div className="what-tags">Pydantic</div>
                <div className="what-tags">Hugging Face</div>
                <div className="what-tags">Supervised Learning</div>
                <div className="what-tags">DSA</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 1)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>DEVELOP</h3>
              <h4>Web Development</h4>
              <p>
                Building scalable web applications and APIs with modern frameworks,
                with a focus on performance and clean architecture.
              </p>
              <h5>Skillset &amp; tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">React</div>
                <div className="what-tags">Next.js</div>
                <div className="what-tags">Vite</div>
                <div className="what-tags">TypeScript</div>
                <div className="what-tags">JavaScript</div>
                <div className="what-tags">Node.js</div>
                <div className="what-tags">Express.js</div>
                <div className="what-tags">FastAPI</div>
                <div className="what-tags">Streamlit</div>
                <div className="what-tags">MongoDB</div>
                <div className="what-tags">Redis</div>
                <div className="what-tags">REST API</div>
                <div className="what-tags">SQL</div>
                <div className="what-tags">Tailwind CSS</div>
                <div className="what-tags">HTML/CSS</div>
                <div className="what-tags">Docker</div>
                <div className="what-tags">Linux</div>
                <div className="what-tags">Git</div>
                <div className="what-tags">GitHub</div>
                <div className="what-tags">C++</div>
                <div className="what-tags">Python</div>
                <div className="what-tags">OOP</div>
                <div className="what-tags">System Design</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);

    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}

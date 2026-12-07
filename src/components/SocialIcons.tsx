import {
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa6";
import "./styles/SocialIcons.css";
import { useEffect } from "react";

const SocialIcons = () => {
  useEffect(() => {
    const social = document.getElementById("social");
    if (!social) return;
    let rafId = 0;

    // Each icon gently follows the pointer while it hovers near it.
    const items = Array.from(
      social.querySelectorAll<HTMLElement>("span:not(.resume-span)")
    )
      .map((elem) => {
        const link = elem.querySelector<HTMLElement>("a");
        if (!link) return null;
        const state = { mouseX: 25, mouseY: 25, x: 25, y: 25 };
        return { elem, link, state };
      })
      .filter((i): i is NonNullable<typeof i> => i !== null);

    const onMouseMove = (e: MouseEvent) => {
      items.forEach(({ elem, state }) => {
        // Measure on every move: the icons are fixed, but the window may resize.
        const rect = elem.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const inside = x < 40 && x > 10 && y < 40 && y > 5;
        state.mouseX = inside ? x : rect.width / 2;
        state.mouseY = inside ? y : rect.height / 2;
      });
    };

    const tick = () => {
      items.forEach(({ link, state }) => {
        state.x += (state.mouseX - state.x) * 0.1;
        state.y += (state.mouseY - state.y) * 0.1;
        link.style.setProperty("--siLeft", `${state.x}px`);
        link.style.setProperty("--siTop", `${state.y}px`);
      });
      rafId = requestAnimationFrame(tick);
    };

    document.addEventListener("mousemove", onMouseMove);
    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        <span title="GitHub">
          <a aria-label="GitHub" href="https://www.github.com/Nikhil6256" target="_blank" rel="noopener noreferrer">
            <FaGithub />
          </a>
        </span>
        <span title="LinkedIn">
          <a aria-label="LinkedIn" href="https://www.linkedin.com/in/nikhil-choudhary-22g" target="_blank" rel="noopener noreferrer">
            <FaLinkedinIn />
          </a>
        </span>
        <span title="View Resume" className="resume-span">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="resume-link"
          >
            Resume
          </a>
        </span>
      </div>
    </div>
  );
};

export default SocialIcons;

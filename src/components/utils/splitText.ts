import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { split, SplitElement } from "./splitter";

gsap.registerPlugin(ScrollTrigger);

interface AnimElement extends SplitElement {
  anim?: { kill(): void; scrollTrigger?: { kill(): void } };
}

// Reveals `.para` (word by word) and `.title` (char by char) as they scroll into view.
// Safe to call again on resize: previous tweens and splits are reverted first.
export default function setSplitText() {
  ScrollTrigger.config({ ignoreMobileResize: true });

  const paras = document.querySelectorAll<AnimElement>(".para");
  const titles = document.querySelectorAll<AnimElement>(".title");

  // Revert any earlier split so small screens always get plain, visible text.
  [...paras, ...titles].forEach((el) => {
    if (el.anim) {
      el.anim.scrollTrigger?.kill();
      el.anim.kill();
      el.anim = undefined;
    }
    if (el._originalHTML !== undefined) {
      el.innerHTML = el._originalHTML;
      el._originalHTML = undefined;
    }
  });

  if (window.innerWidth < 900) return;

  const start = window.innerWidth <= 1024 ? "top 60%" : "20% 60%";
  const toggleActions = "play none none reverse";

  paras.forEach((para) => {
    const words = split(para, "words");
    para.anim = gsap.fromTo(
      words,
      { autoAlpha: 0, y: 80 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.02,
        scrollTrigger: {
          trigger: para.parentElement?.parentElement,
          toggleActions,
          start,
        },
      }
    );
  });

  titles.forEach((title) => {
    const chars = split(title, "chars");
    title.anim = gsap.fromTo(
      chars,
      { autoAlpha: 0, y: 80, rotate: 10 },
      {
        autoAlpha: 1,
        y: 0,
        rotate: 0,
        duration: 0.8,
        ease: "power2.inOut",
        stagger: 0.03,
        scrollTrigger: {
          trigger: title.parentElement?.parentElement,
          toggleActions,
          start,
        },
      }
    );
  });
}

import gsap from "gsap";
import { splitSelector } from "./splitter";

let started = false;

export function initialFX() {
  // Guard against double runs (React StrictMode / re-mounts).
  if (started) return;
  started = true;

  document.body.style.overflowY = "auto";
  document.getElementsByTagName("main")[0]?.classList.add("main-active");

  gsap.to("body", {
    backgroundColor: "#08080f",
    duration: 0.5,
    delay: 1,
  });

  // ── Landing intro chars ───────────────────────────────────────────────
  const landingChars = [
    ".landing-info h3",
    ".landing-intro h2",
    ".landing-intro h1",
  ].flatMap((s) => splitSelector(s, "chars"));

  gsap.fromTo(
    landingChars,
    { opacity: 0, y: 80, filter: "blur(5px)" },
    {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      duration: 1.2,
      ease: "power3.inOut",
      stagger: 0.025,
      delay: 0.3,
    }
  );

  // ── Rotating role text ────────────────────────────────────────────────
  // Each pair: [visible first, swaps in second]
  const pairs: [string, string][] = [
    [".landing-h2-info", ".landing-h2-info-1"],
    [".landing-h2-1", ".landing-h2-2"],
  ];

  pairs.forEach(([first, second]) => {
    const a = splitSelector(first, "chars");
    const b = splitSelector(second, "chars");
    gsap.set(b, { opacity: 0, y: 80 });
    gsap.fromTo(
      a,
      { opacity: 0, y: 80, filter: "blur(5px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1.2,
        ease: "power3.inOut",
        stagger: 0.025,
        delay: 0.3,
        onComplete: () => {
          loopText(a, b);
        },
      }
    );
  });

  gsap.fromTo(
    ".landing-info-h2",
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 1.2, ease: "power1.inOut", delay: 0.8 }
  );

  gsap.fromTo(
    [".header", ".icons-section", ".nav-fade", ".scroll-hint"],
    { opacity: 0 },
    { opacity: 1, duration: 1.2, ease: "power1.inOut", delay: 0.1 }
  );
}

/** Endlessly swaps two split texts: current one exits upward, the other rises in. */
function loopText(a: HTMLElement[], b: HTMLElement[]) {
  const hold = 3;
  const out = { y: -80, opacity: 0, duration: 0.8, ease: "power2.in", stagger: 0.04 };
  // immediateRender:false — otherwise a timeline fromTo applies its "from"
  // state as soon as it is created, hiding the text before its turn.
  const inn = {
    y: 0,
    opacity: 1,
    duration: 0.8,
    ease: "power2.out",
    stagger: 0.04,
    immediateRender: false,
  };

  const tl = gsap.timeline({ repeat: -1, delay: hold });
  tl.to(a, out)
    .fromTo(b, { y: 80, opacity: 0 }, inn, "<0.3")
    .to(b, { ...out, delay: hold })
    .fromTo(a, { y: 80, opacity: 0 }, { ...inn, delay: 0 }, "<0.3")
    .to({}, { duration: hold });
  return tl;
}

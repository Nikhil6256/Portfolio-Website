import * as THREE from "three";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import setSplitText from "../../utils/splitText";

let lastWidth = window.innerWidth;
let rebuildTimer: ReturnType<typeof setTimeout> | undefined;

export default function handleResize(
  renderer: THREE.WebGLRenderer,
  camera: THREE.PerspectiveCamera,
  canvasDiv: React.RefObject<HTMLDivElement>,
  character: THREE.Object3D
) {
  if (!canvasDiv.current) return;
  const { width, height } = canvasDiv.current.getBoundingClientRect();
  renderer.setSize(width, height);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  // Mobile browsers fire resize when the address bar shows/hides (height only).
  // Rebuilding every scroll animation then makes the page jump, so only
  // rebuild when the width really changed, and debounce it.
  if (window.innerWidth === lastWidth) return;
  lastWidth = window.innerWidth;

  clearTimeout(rebuildTimer);
  rebuildTimer = setTimeout(() => {
    const workTrigger = ScrollTrigger.getById("work");
    ScrollTrigger.getAll().forEach((trigger: { kill(): void }) => {
      if (trigger !== workTrigger) trigger.kill();
    });
    setCharTimeline(character, camera);
    setAllTimeline();
    setSplitText();
    ScrollTrigger.refresh();
  }, 250);
}

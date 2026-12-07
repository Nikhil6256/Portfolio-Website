import { useEffect, useRef } from "react";
import * as THREE from "three";
import setCharacter from "./utils/character";
import setLighting from "./utils/lighting";
import { useLoading } from "../../context/LoadingProvider";
import handleResize from "./utils/resizeUtils";
import {
  handleMouseMove,
  handleTouchEnd,
  handleHeadRotation,
  handleTouchMove,
} from "./utils/mouseUtils";
import setAnimations from "./utils/animationUtils";
import { setProgress } from "../Loading";

const Scene = () => {
  const canvasDiv = useRef<HTMLDivElement | null>(null);
  const hoverDivRef = useRef<HTMLDivElement>(null);
  const { setLoading } = useLoading();

  useEffect(() => {
    const container3d = canvasDiv.current;
    if (!container3d) return;
    let isMounted = true;
    const rect = container3d.getBoundingClientRect();
    const container = { width: rect.width, height: rect.height };
    const aspect = container.width / container.height;
    const scene = new THREE.Scene();

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
    });
    renderer.setSize(container.width, container.height);
    // Cap pixel ratio at 2 — prevents 3× rendering on high-DPI screens (major lag source)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    container3d.appendChild(renderer.domElement);

    const camera = new THREE.PerspectiveCamera(14.5, aspect, 0.1, 1000);
    camera.position.z = 10;
    camera.position.set(0.8, 13.1, 24.7);
    // Slightly smaller on desktop so the name and role text never sit under the head.
    camera.zoom = window.innerWidth > 1024 ? 0.95 : 1.1;
    camera.updateProjectionMatrix();

    let headBone: THREE.Object3D | null = null;
    let screenLight: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial> | null = null;
    let mixer: THREE.AnimationMixer;

    const clock = new THREE.Clock();

    const light = setLighting(scene);
    const progress = setProgress((value) => setLoading(value));
    const { loadCharacter } = setCharacter(renderer, scene, camera);

    let resizeListener: (() => void) | null = null;

    loadCharacter().then((gltf) => {
      if (!isMounted || !gltf) return;
      const animations = setAnimations(gltf);
      if (hoverDivRef.current) animations.hover(gltf, hoverDivRef.current);
      mixer = animations.mixer;
      const character = gltf.scene;
      scene.add(character);
      headBone = character.getObjectByName("spine006") || null;
      screenLight =
        (character.getObjectByName("screenlight") as typeof screenLight) || null;
      progress.loaded().then(() => {
        setTimeout(() => {
          if (!isMounted) return;
          light.turnOnLights();
          animations.startIntro();
        }, 2500);
      });
      resizeListener = () => handleResize(renderer, camera, canvasDiv, character);
      window.addEventListener("resize", resizeListener);
    }).catch((err) => {
      // Never leave visitors stuck on the loading screen if the model fails.
      console.error("Character failed to load:", err);
      if (isMounted) progress.clear();
    });

    let mouse = { x: 0, y: 0 },
      interpolation = { x: 0.1, y: 0.2 };

    const onMouseMove = (event: MouseEvent) => {
      handleMouseMove(event, (x, y) => (mouse = { x, y }));
    };
    // Track a finger on the landing area (after a short hold, so normal
    // swipe-scrolling is not hijacked). One listener, removed on cleanup.
    let touchTracking = false;
    let touchTimer: ReturnType<typeof setTimeout> | undefined;
    const onTouchStart = () => {
      clearTimeout(touchTimer);
      touchTimer = setTimeout(() => (touchTracking = true), 200);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (touchTracking) handleTouchMove(e, (x, y) => (mouse = { x, y }));
    };

    const onTouchEnd = () => {
      clearTimeout(touchTimer);
      touchTracking = false;
      handleTouchEnd((x, y, interpolationX, interpolationY) => {
        mouse = { x, y };
        interpolation = { x: interpolationX, y: interpolationY };
      });
    };

    document.addEventListener("mousemove", onMouseMove);
    const landingDiv = document.getElementById("landingDiv");
    if (landingDiv) {
      landingDiv.addEventListener("touchstart", onTouchStart, { passive: true });
      landingDiv.addEventListener("touchmove", onTouchMove, { passive: true });
      landingDiv.addEventListener("touchend", onTouchEnd);
    }
    // Skip the GPU render once the character is truly off-screen.
    // Desktop: it is fixed and leaves with the "What I do" section.
    // Mobile: it scrolls away with the landing section.
    const whatSection = document.querySelector(".whatIDO");
    const isOffscreen = () => {
      if (window.innerWidth > 1024) {
        return whatSection ? whatSection.getBoundingClientRect().bottom < 0 : false;
      }
      return (canvasDiv.current?.getBoundingClientRect().bottom ?? 1) < 0;
    };
    let rafId: number;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isMounted) return;
      if (isOffscreen()) {
        clock.getDelta(); // keep the clock in step so animations don't jump on return
        return;
      }
      if (headBone) {
        handleHeadRotation(
          headBone,
          mouse.x,
          mouse.y,
          interpolation.x,
          interpolation.y,
          THREE.MathUtils.lerp
        );
        if (screenLight) light.setPointLight(screenLight);
      }
      const delta = clock.getDelta();
      if (mixer) {
        mixer.update(delta);
      }
      renderer.render(scene, camera);
    };
    animate();
    return () => {
      isMounted = false;
      progress.stop();
      clearTimeout(touchTimer);
      cancelAnimationFrame(rafId);
      if (resizeListener) {
        window.removeEventListener("resize", resizeListener);
      }
      scene.clear();
      renderer.dispose();
      if (renderer.domElement.parentNode === container3d) {
        container3d.removeChild(renderer.domElement);
      }
      document.removeEventListener("mousemove", onMouseMove);
      if (landingDiv) {
        landingDiv.removeEventListener("touchstart", onTouchStart);
        landingDiv.removeEventListener("touchmove", onTouchMove);
        landingDiv.removeEventListener("touchend", onTouchEnd);
      }
    };
  }, []);

  return (
    <>
      <div className="character-container">
        <div className="character-model" ref={canvasDiv}>
          <div className="character-rim"></div>
          <div className="character-hover" ref={hoverDivRef}></div>
        </div>
      </div>
    </>
  );
};

export default Scene;

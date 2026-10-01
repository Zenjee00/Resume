import './Resume_CSS/App.css';

import React, {
  useMemo,
  useRef,
  useState,
} from 'react';
import { flushSync } from 'react-dom';

import gsap from 'gsap';

import previousArrow from './assets/arrow 1.png';
import nextArrow from './assets/arrow 2.png';
import Cloud1 from './assets/Cloud1.png';
import Cloud2 from './assets/Cloud2.png';
import Cloud3 from './assets/Cloud3.png';
import Cloud4 from './assets/Cloud4.png';
import stars from './assets/stars.png';
import About from './Resume_JSX/About.jsx';
import Contacts from './Resume_JSX/Contacts.jsx';
import Home from './Resume_JSX/Home.jsx';

const createParticles = () => {
  const lerpHex = (a, b, t) => {
    const parse = (hex) => parseInt(hex, 16);
    const ah = a.replace("#", "");
    const bh = b.replace("#", "");
    const ar = parse(ah.slice(0, 2));
    const ag = parse(ah.slice(2, 4));
    const ab = parse(ah.slice(4, 6));
    const br = parse(bh.slice(0, 2));
    const bg = parse(bh.slice(2, 4));
    const bb = parse(bh.slice(4, 6));
    const rr = Math.round(ar + (br - ar) * t).toString(16).padStart(2, "0");
    const rg = Math.round(ag + (bg - ag) * t).toString(16).padStart(2, "0");
    const rb = Math.round(ab + (bb - ab) * t).toString(16).padStart(2, "0");
    return `#${rr}${rg}${rb}`;
  };

  let seed = 392817;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  const particleColor = (xPercent) => {
    if (xPercent <= 12 || xPercent >= 88) return "#000000";
    if (xPercent <= 50) {
      const t = (xPercent - 12) / 38;
      return lerpHex("#5DC74A", "#9AE559", t);
    }
    const t = (xPercent - 50) / 38;
    return lerpHex("#9AE559", "#5DC74A", t);
  };

  return Array.from({ length: 420 }, (_, index) => {
    const x = Math.round(random() * 1000) / 10;
    const y = Math.round(random() * 1000) / 10;
    const size = 4 + Math.floor(random() * 4);
    return {
      id: `particle-${index}`,
      x,
      y,
      size,
      color: particleColor(x),
      driftX: 34 + random() * 86,
      driftY: -54 + random() * 108,
      rotation: -90 + random() * 180,
    };
  }).sort((a, b) => a.x - b.x);
};

const App = () => {
  const [page, setPage] = useState("home");
  const [cloudPage, setCloudPage] = useState("home");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const particleData = useMemo(() => createParticles(), []);
  const particleLayerRef = useRef(null);
  const cloudLayerRef = useRef(null);
  const pageStageRef = useRef(null);
  const pagePanelRef = useRef(null);
  const transitionRef = useRef(null);
  const pages = ["home", "about", "contacts"];
  const currentIndex = pages.indexOf(page);
  const canGoPrevious = currentIndex > 0;
  const canGoNext = currentIndex < pages.length - 1;
  const cloudDecorations = {
    home: [
      Cloud4,
      Cloud3,
      Cloud4,
      Cloud1,
      Cloud4,
      Cloud1,
      Cloud2,
      Cloud4,
      Cloud2,
      Cloud1,
    ],
    about: [Cloud1, Cloud4, Cloud2, Cloud3, Cloud1],
    contacts: [Cloud4, Cloud3, Cloud1, Cloud3, Cloud2],
  };

  const renderPage = () => {
    if (page === "home") return <Home />;
    if (page === "about") return <About />;
    if (page === "contacts") return <Contacts />;
    return <Home />;
  };

  const navigateToPage = (pageIndex, direction) => {
    if (isTransitioning) return;

    const nextPage = pages[pageIndex];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (transitionRef.current) {
      transitionRef.current.kill();
      transitionRef.current = null;
    }

    if (reducedMotion) {
      setPage(nextPage);
      setCloudPage(nextPage);
      return;
    }

    setIsTransitioning(true);
    const absorbedClip = direction === 1
      ? "inset(0 0 0 100%)"
      : "inset(0 100% 0 0)";
    const revealClip = direction === 1
      ? "inset(0 100% 0 0)"
      : "inset(0 0 0 100%)";
    const particleNodes = Array.from(
      particleLayerRef.current?.querySelectorAll(".page-particle") || [],
    );

    gsap.set(particleLayerRef.current, { autoAlpha: 1 });
    gsap.set(cloudLayerRef.current, { autoAlpha: 1, filter: "none" });
    gsap.set(pagePanelRef.current, {
      autoAlpha: 1,
      clipPath: "inset(0 0 0 0)",
      filter: "none",
      scale: 1,
      x: 0,
    });
    gsap.set(particleNodes, {
      autoAlpha: 0,
      x: (_, node) => {
        const particle = particleData[Number(node.dataset.particleIndex)];
        return -direction * particle.driftX * 0.35;
      },
      y: (_, node) => {
        const particle = particleData[Number(node.dataset.particleIndex)];
        return particle.driftY * 0.2;
      },
      rotation: 0,
      scale: 0.35,
    });

    const timeline = gsap.timeline({
      onComplete: () => {
        gsap.set(particleLayerRef.current, { autoAlpha: 0 });
        gsap.set(cloudLayerRef.current, { autoAlpha: 1, filter: "none" });
        gsap.set(pageStageRef.current, { opacity: 1, filter: "none" });
        gsap.set(pagePanelRef.current, {
          autoAlpha: 1,
          clipPath: "none",
          filter: "none",
          scale: 1,
          x: 0,
        });
        transitionRef.current = null;
        setIsTransitioning(false);
      },
    });

    timeline
      .to(
        particleNodes,
        {
          autoAlpha: 1,
          scale: 1,
          x: 0,
          y: 0,
          duration: 0.34,
          ease: "power2.out",
          stagger: {
            each: 0.00055,
            from: direction === 1 ? 0 : "end",
          },
        },
        0,
      )
      .to(
        pagePanelRef.current,
        {
          clipPath: absorbedClip,
          autoAlpha: 0.15,
          filter: "blur(4px)",
          scale: 0.94,
          x: direction * 18,
          duration: 0.36,
          ease: "power2.inOut",
        },
        0.04,
      )
      .to(
        pageStageRef.current,
        {
          opacity: 0.55,
          filter: "blur(2px)",
          x: -direction * 12,
          duration: 0.34,
          ease: "sine.inOut",
        },
        0.03,
      )
      .to(
        cloudLayerRef.current,
        {
          autoAlpha: 0,
          filter: "blur(1px)",
          duration: 0.28,
          ease: "power2.in",
        },
        0.02,
      )
      .call(() => {
        flushSync(() => {
          setCloudPage(null);
          setPage(nextPage);
        });
      }, null, 0.32)
      .set(pageStageRef.current, { x: direction * 12 }, 0.32)
      .set(
        pagePanelRef.current,
        {
          clipPath: revealClip,
          autoAlpha: 0.15,
          filter: "blur(4px)",
          scale: 1.04,
          x: -direction * 18,
        },
        0.32,
      )
      .call(() => {
        flushSync(() => setCloudPage(nextPage));
      }, null, 0.4)
      .set(cloudLayerRef.current, { autoAlpha: 0, filter: "none" }, 0.4)
      .to(
        particleNodes,
        {
          x: (_, node) => {
            const particle = particleData[Number(node.dataset.particleIndex)];
            return direction * particle.driftX;
          },
          y: (_, node) => {
            const particle = particleData[Number(node.dataset.particleIndex)];
            return particle.driftY;
          },
          rotation: (_, node) => {
            const particle = particleData[Number(node.dataset.particleIndex)];
            return particle.rotation;
          },
          autoAlpha: 0,
          scale: 0.45,
          duration: 0.52,
          ease: "power2.inOut",
          stagger: {
            each: 0.00065,
            from: direction === 1 ? 0 : "end",
          },
        },
        0.28,
      )
      .to(
        pagePanelRef.current,
        {
          clipPath: "inset(0 0 0 0)",
          autoAlpha: 1,
          filter: "none",
          scale: 1,
          x: 0,
          duration: 0.42,
          ease: "power2.out",
        },
        0.41,
      )
      .to(
        pageStageRef.current,
        {
          opacity: 1,
          filter: "none",
          x: 0,
          duration: 0.38,
          ease: "power2.out",
        },
        0.38,
      );

    timeline.to(
      cloudLayerRef.current,
      {
        autoAlpha: 1,
        filter: "none",
        duration: 0.34,
        ease: "sine.out",
      },
      0.46,
    );

    transitionRef.current = timeline;
  };

  const goToPreviousPage = () => {
    if (!canGoPrevious) return;
    const previousIndex = currentIndex - 1;
    navigateToPage(previousIndex, -1);
  };

  const goToNextPage = () => {
    if (!canGoNext) return;
    const nextIndex = currentIndex + 1;
    navigateToPage(nextIndex, 1);
  };

  return (
    <div 
      className="app-shell"
      data-page={page}
      style={{ '--stars-image': `url(${stars})` }}
    >
      <div ref={cloudLayerRef} className="cloud-layer" aria-hidden="true">
        {cloudPage && cloudDecorations[cloudPage].map((cloud, index) => (
          <img
            key={`${cloudPage}-cloud-${index}`}
            className={`sky-cloud sky-cloud-${cloudPage}-${index + 1}`}
            src={cloud}
            alt=""
          />
        ))}
      </div>
      <main className="main-content" ref={pageStageRef}>
        <div className="page-stage">
          {canGoPrevious ? (
            <button
              type="button"
              className="page-arrow page-arrow-previous"
              onClick={goToPreviousPage}
              disabled={isTransitioning}
              aria-label="Go to previous page"
            >
              <img src={previousArrow} alt="" aria-hidden="true" />
            </button>
          ) : (
            <span className="page-arrow-placeholder page-arrow-previous" aria-hidden="true" />
          )}
          <div
            ref={pagePanelRef}
            className={`page-panel-transition page-panel-transition-${page}`}
          >
            {renderPage()}
          </div>
          {canGoNext ? (
            <button
              type="button"
              className="page-arrow page-arrow-next"
              onClick={goToNextPage}
              disabled={isTransitioning}
              aria-label="Go to next page"
            >
              <img src={nextArrow} alt="" aria-hidden="true" />
            </button>
          ) : (
            <span className="page-arrow-placeholder page-arrow-next" aria-hidden="true" />
          )}
        </div>
      </main>
      <div ref={particleLayerRef} className="particle-overlay" aria-hidden="true">
        {particleData.map((particle, index) => (
          <span
            key={particle.id}
            className="page-particle"
            data-particle-index={index}
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              backgroundColor: particle.color,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default App;

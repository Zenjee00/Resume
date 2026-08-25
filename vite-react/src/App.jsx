import './Resume_CSS/App.css';

import React, {
  useMemo,
  useRef,
  useState,
} from 'react';

import gsap from 'gsap';

import previousArrow from './assets/arrow 1.png';
import nextArrow from './assets/arrow 2.png';
import green_sky from './assets/green_sky.png';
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
    };
  }).sort((a, b) => a.x - b.x);
};

const App = () => {
  const [page, setPage] = useState("home");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const particleData = useMemo(() => createParticles(), []);
  const particleLayerRef = useRef(null);
  const cloudLayerRef = useRef(null);
  const pageStageRef = useRef(null);
  const transitionRef = useRef(null);
  const pages = ["home", "about", "contacts"];
  const currentIndex = pages.indexOf(page);
  const canGoPrevious = currentIndex > 0;
  const canGoNext = currentIndex < pages.length - 1;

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
      return;
    }

    setIsTransitioning(true);
    const particleNodes = Array.from(
      particleLayerRef.current?.querySelectorAll(".page-particle") || [],
    );

    gsap.set(particleLayerRef.current, { autoAlpha: 1 });
    gsap.set(cloudLayerRef.current, { opacity: 0.9 });
    gsap.set(particleNodes, {
      autoAlpha: 0,
      x: 0,
      y: 0,
      scale: 0,
    });

    const timeline = gsap.timeline({
      onComplete: () => {
        gsap.set(particleLayerRef.current, { autoAlpha: 0 });
        gsap.set(pageStageRef.current, { opacity: 1, filter: "none" });
        setIsTransitioning(false);
      },
    });

    timeline
      .to(
        particleNodes,
        {
          autoAlpha: 1,
          scale: 1,
          duration: 0.2,
          ease: "steps(2)",
          stagger: {
            each: 0.0008,
            from: direction === 1 ? 0 : "end",
          },
        },
        0,
      )
      .to(
        pageStageRef.current,
        {
          opacity: 0,
          filter: "blur(1.5px)",
          duration: 0.24,
          ease: "power1.in",
        },
        0,
      )
      .to(
        cloudLayerRef.current,
        {
          opacity: 0,
          filter: "blur(2px)",
          duration: 0.3,
          ease: "power1.in",
        },
        0.02,
      )
      .to(
        particleNodes,
        {
          x: () => direction * (24 + Math.random() * 120),
          y: () => -70 + Math.random() * 140,
          autoAlpha: 0,
          scale: 0,
          duration: 0.42,
          ease: "power2.out",
          stagger: {
            each: 0.001,
            from: direction === 1 ? 0 : "end",
          },
        },
        0.16,
      )
      .call(() => setPage(nextPage), null, 0.28)
      .to(
        pageStageRef.current,
        {
          opacity: 1,
          filter: "none",
          duration: 0.24,
          ease: "power1.out",
        },
        0.34,
      );

    timeline.to(
      cloudLayerRef.current,
      {
        opacity: 0.9,
        filter: "none",
        duration: 0.24,
        ease: "power1.out",
      },
      0.34,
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
      style={{ '--sky-image': `url(${green_sky})` }}
    >
      <div ref={cloudLayerRef} className="cloud-layer" aria-hidden="true" />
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
          {renderPage()}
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
        {particleData.map((particle) => (
          <span
            key={particle.id}
            className="page-particle"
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
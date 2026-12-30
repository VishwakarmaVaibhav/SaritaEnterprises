import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const drawCover = (ctx, img, canvasW, canvasH) => {
  if (!img || !img.complete || !img.naturalWidth) return;
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = canvasW / canvasH;
  let drawW, drawH, offsetX, offsetY;

  if (canvasRatio > imgRatio) {
    drawW = canvasW;
    drawH = canvasW / imgRatio;
    offsetX = 0;
    offsetY = (canvasH - drawH) / 2;
  } else {
    drawH = canvasH;
    drawW = canvasH * imgRatio;
    offsetX = (canvasW - drawW) / 2;
    offsetY = 0;
  }
  ctx.clearRect(0, 0, canvasW, canvasH);
  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
};

const PaperToPerfection = () => {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const outerTitleRef = useRef(null);
  const innerTitleRef = useRef(null);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const outerTitle = outerTitleRef.current;
    const innerTitle = innerTitleRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext("2d");
    const folder = isMobile ? "mobile" : "desktop";
    const totalFrames = isMobile ? 75 : 90;
    const images = new Array(totalFrames);
    const state = { frame: 0 };

    const setCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const w = section.clientWidth || window.innerWidth;
      const h = section.clientHeight || window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      drawCover(ctx, images[Math.round(state.frame)], canvas.width, canvas.height);
    };
    setCanvasSize();

    const loadRemainingFrames = () => {
      for (let i = 1; i < totalFrames; i++) {
        if (images[i]) continue;
        const img = new Image();
        const num = String(i + 1).padStart(3, "0");
        img.src = `/frames/${folder}/frame_${num}.webp`;
        images[i] = img;
      }
    };

    const firstImg = new Image();
    firstImg.src = `/frames/${folder}/frame_001.webp`;
    firstImg.onload = () => {
      drawCover(ctx, firstImg, canvas.width, canvas.height);
    };
    images[0] = firstImg;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          loadRemainingFrames();
          io.disconnect();
        }
      },
      { rootMargin: "900px" }
    );
    io.observe(section);

    const idleTimer = setTimeout(loadRemainingFrames, 1200);

    // 1. Outer wrapper handles ONLY entrance from Hero bottom to center (no conflict with innerTitle)
    let enterTween;
    if (outerTitle) {
      enterTween = gsap.fromTo(
        outerTitle,
        { y: () => -window.innerHeight * 0.38, opacity: 0.9 },
        {
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 100%",
            end: "top 56px",
            scrub: true,
          },
        }
      );
    }

    // 2. Inner wrapper handles ONLY center -> bottom shrink during pinned playback
    const tween = gsap.to(state, {
      frame: totalFrames - 1,
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top 56px",
        end: isMobile ? "+=1500" : "+=2500",
        pin: true,
        pinSpacing: true,
        anticipatePin: 0.4,
        scrub: 1.2,
        onUpdate: (self) => {
          if (!innerTitle) return;
          const p = self.progress;
          const t = Math.min(1, p / 0.22);
          const eased = 1 - Math.pow(1 - t, 3);
          const moveDownY = eased * (window.innerHeight * 0.32);
          const shrink = 1 - eased * 0.48;
          innerTitle.style.transform = `translate3d(0, ${moveDownY}px, 0) scale(${shrink})`;
        },
      },
      onUpdate: () => {
        const idx = Math.min(totalFrames - 1, Math.max(0, Math.round(state.frame)));
        drawCover(ctx, images[idx], canvas.width, canvas.height);
      },
    });

    window.addEventListener("resize", setCanvasSize);

    return () => {
      io.disconnect();
      clearTimeout(idleTimer);
      enterTween?.scrollTrigger?.kill();
      enterTween?.kill();
      tween.scrollTrigger?.kill();
      tween.kill();
      window.removeEventListener("resize", setCanvasSize);
    };
  }, [isMobile]);

  return (
    <section
      id="craft-process"
      ref={sectionRef}
      className="relative w-full h-[100vh] overflow-hidden bg-black"
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

      {/* High-Contrast 3D Metallic Gold Title (split outer/inner wrappers = zero glitch) */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-4 text-center z-10">
        <div ref={outerTitleRef}>
          <div ref={innerTitleRef} className="select-none will-change-transform">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.34em] font-bold text-[#6E431B] mb-1 drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]">
              From
            </p>
            <h2
              className="text-[2.2rem] sm:text-5xl md:text-7xl font-bold tracking-normal sm:tracking-wide leading-none whitespace-nowrap"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                background:
                  "linear-gradient(145deg, #47260D 0%, #9E6930 28%, #E2B674 50%, #8A5724 72%, #3B1E08 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                filter:
                  "drop-shadow(0 2px 0 rgba(58, 30, 8, 0.7)) drop-shadow(0 8px 18px rgba(0, 0, 0, 0.28))",
              }}
            >
              Paper to Perfection
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaperToPerfection;

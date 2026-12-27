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
  const titleRef = useRef(null);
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
    const titleEl = titleRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext("2d");
    const folder = isMobile ? "mobile" : "desktop";
    const totalFrames = isMobile ? 75 : 90;
    const images = new Array(totalFrames);
    const state = { frame: 0 };

    const setCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = section.clientWidth || window.innerWidth;
      const h = section.clientHeight || window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      drawCover(ctx, images[Math.round(state.frame)], canvas.width, canvas.height);
    };
    setCanvasSize();

    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      const num = String(i + 1).padStart(3, "0");
      img.src = `/frames/${folder}/frame_${num}.webp`;
      if (i === 0) {
        img.onload = () => {
          drawCover(ctx, img, canvas.width, canvas.height);
        };
      }
      images[i] = img;
    }

    // 1. Big 3D gold title rises from below into the center as section enters
    let enterTween;
    if (titleEl) {
      enterTween = gsap.fromTo(
        titleEl,
        { y: 80, scale: 0.9, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 95%",
            end: "top top",
            scrub: true,
          },
        }
      );
    }

    // 2. Pinned frame-by-frame scrubbing; title moves down & shrinks to bottom then fades out
    const tween = gsap.to(state, {
      frame: totalFrames - 1,
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: isMobile ? "+=1500" : "+=2500",
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: 0.35,
        onUpdate: (self) => {
          if (!titleEl) return;
          const p = self.progress;
          if (p <= 0.16) {
            const t = p / 0.16;
            const moveDownY = t * (window.innerHeight * 0.35);
            const shrink = 1 - t * 0.55;
            titleEl.style.opacity = "1";
            titleEl.style.transform = `translateY(${moveDownY}px) scale(${shrink})`;
          } else {
            const fade = Math.max(0, 1 - (p - 0.16) / 0.1);
            const moveDownY = window.innerHeight * 0.35;
            titleEl.style.opacity = String(fade);
            titleEl.style.transform = `translateY(${moveDownY}px) scale(0.45)`;
          }
        },
      },
      onUpdate: () => {
        const idx = Math.min(totalFrames - 1, Math.max(0, Math.round(state.frame)));
        drawCover(ctx, images[idx], canvas.width, canvas.height);
      },
    });

    window.addEventListener("resize", setCanvasSize);

    return () => {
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
      className="relative w-full h-[100dvh] overflow-hidden bg-black"
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

      {/* 3D Metallic Gold Title — No Box Background */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 text-center z-10">
        <h2
          ref={titleRef}
          className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-wide leading-tight select-none"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            background:
              "linear-gradient(145deg, #7A4E24 0%, #DFB576 28%, #FFF4D6 50%, #C89B6E 72%, #6E431B 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter:
              "drop-shadow(0 3px 0 rgba(78, 45, 16, 0.55)) drop-shadow(0 12px 24px rgba(0, 0, 0, 0.25))",
          }}
        >
          From Paper to Perfection
        </h2>
      </div>
    </section>
  );
};

export default PaperToPerfection;

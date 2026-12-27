import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 90;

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
  const quoteRef = useRef(null);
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
    const quote = quoteRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext("2d");
    const folder = isMobile ? "mobile" : "desktop";
    const images = new Array(TOTAL_FRAMES);
    const state = { frame: 0 };

    const setCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      drawCover(ctx, images[Math.round(state.frame)], canvas.width, canvas.height);
    };
    setCanvasSize();

    for (let i = 0; i < TOTAL_FRAMES; i++) {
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

    // 1. Quote glides in smoothly as the section enters from the bottom
    let enterTween;
    if (quote) {
      enterTween = gsap.fromTo(
        quote,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 95%",
            end: "top 25%",
            scrub: true,
          },
        }
      );
    }

    // 2. Pinned frame-by-frame scrubbing; quote disappears smoothly as frames start moving
    const tween = gsap.to(state, {
      frame: TOTAL_FRAMES - 1,
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=3200",
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: 0.35,
        onUpdate: (self) => {
          if (quote) {
            const fadeOut = Math.max(0, 1 - self.progress / 0.08);
            quote.style.opacity = String(fadeOut);
            quote.style.transform = `translateY(${(1 - fadeOut) * -28}px)`;
          }
        },
      },
      onUpdate: () => {
        const idx = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(state.frame)));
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
      className="relative w-full h-[100svh] overflow-hidden bg-white"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />

      {/* Intro Quote — appears on entry over white paper frame, fades out smoothly as animation starts */}
      <div
        ref={quoteRef}
        className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 text-center z-10"
      >
        <div className="max-w-2xl bg-white/75 backdrop-blur-sm px-6 py-5 border border-[#D8CBB8]/70 shadow-sm">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#9A6B3A] font-semibold mb-2">
            From Paper to Perfection
          </p>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#141210] leading-tight"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            From blueprint to built space — we deliver every detail.
          </h2>
        </div>
      </div>
    </section>
  );
};

export default PaperToPerfection;

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  {
    step: "01 • On Paper",
    title: "From Blueprint to Site Plan",
    desc: "Every detail begins with exact measurements and joinery drawings.",
  },
  {
    step: "02 • Carpentry & Build",
    title: "Precision Woodwork & Structure",
    desc: "Marine-grade ply, wall paneling, and concealed electrical routing.",
  },
  {
    step: "03 • Perfection",
    title: "Finished Interiors Ready to Live In",
    desc: "Hand-finished veneers, custom furniture, and architectural hardware.",
  },
];

const PaperToPerfection = () => {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [stageIdx, setStageIdx] = useState(0);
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
    const video = videoRef.current;
    if (!section || !video) return;

    let targetTime = 0;
    let rafId = null;

    const updateFrame = () => {
      if (video.duration && Number.isFinite(video.duration)) {
        const diff = targetTime - video.currentTime;
        if (Math.abs(diff) > 0.01) {
          video.currentTime += diff * 0.25;
        }
      }
      rafId = requestAnimationFrame(updateFrame);
    };
    rafId = requestAnimationFrame(updateFrame);

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top 65%",
      end: "bottom 35%",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        if (video.duration && Number.isFinite(video.duration)) {
          targetTime = p * video.duration;
        }
        if (p < 0.34) setStageIdx(0);
        else if (p < 0.68) setStageIdx(1);
        else setStageIdx(2);
      },
    });

    return () => {
      cancelAnimationFrame(rafId);
      st.kill();
    };
  }, [isMobile]);

  const videoSrc = isMobile
    ? "/videos/mobile-scroll.mp4"
    : "/videos/desktop-scroll.mp4";

  return (
    <section
      id="craft-process"
      ref={sectionRef}
      className="py-10 md:py-16 bg-white border-b border-gray-200 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#9A6B3A] font-semibold mb-1">
              From Paper to Perfection
            </p>
            <h2
              className="text-3xl sm:text-4xl font-semibold text-[#141210]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Built Frame by Frame
            </h2>
          </div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
            Scroll to build
          </p>
        </div>

        {/* Video Frame-by-Frame Stage with Hover/Overlay Story Text */}
        <div className="relative w-full overflow-hidden bg-[#141210] shadow-xl aspect-[9/14] sm:aspect-[16/9]">
          <video
            key={videoSrc}
            ref={videoRef}
            src={videoSrc}
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover"
          />

          {/* Subtle gradient for crisp hover/overlay text */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />

          <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 sm:right-8 z-10 pointer-events-none">
            <AnimatePresence mode="wait">
              <motion.div
                key={STAGES[stageIdx].step}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28 }}
                className="max-w-lg bg-black/45 backdrop-blur-md border border-white/15 px-5 py-4"
              >
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#E0B284] font-semibold mb-1">
                  {STAGES[stageIdx].step}
                </p>
                <h3
                  className="text-2xl sm:text-3xl font-semibold text-white mb-1"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {STAGES[stageIdx].title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                  {STAGES[stageIdx].desc}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaperToPerfection;

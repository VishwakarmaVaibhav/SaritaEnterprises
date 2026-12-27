import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PaperToPerfection = () => {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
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

    const tick = () => {
      if (video.duration && Number.isFinite(video.duration)) {
        const diff = targetTime - video.currentTime;
        if (Math.abs(diff) > 0.008) {
          video.currentTime += diff * 0.25;
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "+=2000",
      pin: true,
      pinSpacing: true,
      anticipatePin: 1,
      scrub: true,
      onUpdate: (self) => {
        if (video.duration && Number.isFinite(video.duration)) {
          targetTime = self.progress * video.duration;
        }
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
      className="relative w-full h-[100svh] overflow-hidden bg-black"
    >
      <video
        key={videoSrc}
        ref={videoRef}
        src={videoSrc}
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-cover"
      />
    </section>
  );
};

export default PaperToPerfection;

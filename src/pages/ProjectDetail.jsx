import React, { useEffect, useRef, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, MapPin, Building2, Ruler, X, ChevronLeft, ChevronRight } from "lucide-react";
import { PROJECTS } from "../data/projects";
import TopNavbar from "../component/TopNavbar";
import Footer from "../component/Footer";

gsap.registerPlugin(ScrollTrigger);

const ProjectDetail = ({ forcedSlug }) => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const activeSlug = forcedSlug || slug;
  const project = PROJECTS.find((p) => p.slug === activeSlug) || PROJECTS[0];
  const containerRef = useRef(null);
  const headerRef = useRef(null);

  const [showStickyInfo, setShowStickyInfo] = useState(false);
  const [galleryIdx, setGalleryIdx] = useState(null);
  const thumbRefs = useRef([]);

  useEffect(() => {
    if (galleryIdx !== null && thumbRefs.current[galleryIdx]) {
      thumbRefs.current[galleryIdx].scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [galleryIdx]);

  const imgs = project.images;
  const introImgs = imgs.slice(0, 5);
  const remaining = imgs.slice(5);
  const spreads = [];
  for (let i = 0; i < remaining.length; i += 5) {
    spreads.push({
      offset: 5 + i,
      items: remaining.slice(i, i + 5),
    });
  }

  useEffect(() => {
    if (galleryIdx === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setGalleryIdx(null);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setGalleryIdx((i) => (i === 0 ? imgs.length - 1 : i - 1));
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setGalleryIdx((i) => (i === imgs.length - 1 ? 0 : i + 1));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [galleryIdx, imgs.length]);

  useEffect(() => {
    const onScroll = () => {
      if (!headerRef.current) return;
      const rect = headerRef.current.getBoundingClientRect();
      setShowStickyInfo(rect.bottom < 70);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".gsap-spread").forEach((spread) => {
        gsap.fromTo(
          spread,
          { y: 48, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: spread,
              start: "top 86%",
            },
          }
        );
      });

      gsap.utils.toArray(".gsap-spread-title").forEach((title) => {
        gsap.fromTo(
          title,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power2.out",
            scrollTrigger: {
              trigger: title,
              start: "top 88%",
            },
          }
        );
      });

      gsap.utils.toArray(".gsap-photo-float").forEach((photo, idx) => {
        gsap.to(photo, {
          y: idx % 2 === 0 ? -14 : 14,
          ease: "none",
          scrollTrigger: {
            trigger: photo,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [activeSlug]);

  const prevPhoto = (e) => {
    e.stopPropagation();
    setGalleryIdx((i) => (i === 0 ? imgs.length - 1 : i - 1));
  };

  const nextPhoto = (e) => {
    e.stopPropagation();
    setGalleryIdx((i) => (i === imgs.length - 1 ? 0 : i + 1));
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-[#EAE4DC] text-[#141210]">
      <TopNavbar />

      {/* Compact Sticky Project Bar Below Navbar on Scroll */}
      <AnimatePresence>
        {showStickyInfo && (
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed top-14 left-0 right-0 z-40 bg-[#EAE4DC]/95 backdrop-blur-md border-b border-[#D4C9BC] px-6 lg:px-10 h-10 flex items-center justify-between"
          >
            <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 truncate">
                <span
                  className="text-sm sm:text-base font-semibold text-[#141210] truncate"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {project.title}
                </span>
                <span className="hidden sm:inline text-xs text-[#6E6359]">
                  • {project.location} • {project.area}
                </span>
              </div>
              <button
                onClick={() => navigate("/#contact")}
                className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#8A6D4F] hover:text-[#141210] shrink-0"
              >
                Enquire
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Back & Meta Bar */}
      <div ref={headerRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-16 pb-2">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D4C9BC] pb-2">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#6E6359] hover:text-[#141210] transition font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#6E6359]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#8A6D4F]" />
              {project.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Ruler className="w-3.5 h-3.5 text-[#8A6D4F]" />
              {project.area}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-[#8A6D4F]" />
              {project.partner}
            </span>
          </div>
        </div>
      </div>

      {/* SPREAD 1: CANVA HERO COLLAGE (FITS CLEANLY ON SCREEN) */}
      <section className="gsap-spread max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-3 pb-10 md:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-stretch md:h-[calc(100vh-140px)] md:max-h-[680px]">
          {/* Left Column: 2-up on mobile, stacked on desktop */}
          <div className="md:col-span-3 grid grid-cols-2 md:flex md:flex-col gap-3 md:gap-4 order-2 md:order-1 min-h-0">
            {introImgs[0] && (
              <div
                onClick={() => setGalleryIdx(0)}
                className="gsap-photo-float overflow-hidden bg-[#DCD4C8] aspect-[4/3] md:aspect-auto md:h-[36%] cursor-pointer shadow-sm"
              >
                <img
                  src={introImgs[0]}
                  alt={`${project.title} 1`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            )}
            {introImgs[1] && (
              <div
                onClick={() => setGalleryIdx(1)}
                className="overflow-hidden bg-[#DCD4C8] aspect-[4/3] md:aspect-auto md:flex-1 min-h-0 cursor-pointer shadow-sm"
              >
                <img
                  src={introImgs[1]}
                  alt={`${project.title} 2`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            )}
          </div>

          {/* Center Column: Title with (Subtitle) on its own line + bottom image fitting in screen */}
          <div className="md:col-span-6 flex flex-col justify-between text-center px-1 sm:px-4 order-1 md:order-2 min-h-0">
            <div className="gsap-spread-title py-1 md:py-2">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#8A6D4F] font-semibold mb-1">
                Sarita Enterprises
              </p>
              <h1
                className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#7A6855] mb-2 leading-tight"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {project.title.includes("(") ? (
                  <>
                    {project.title.split("(")[0].trim()}
                    <span className="block text-2xl sm:text-3xl font-normal italic text-[#8A6D4F] mt-0.5">
                      ({project.title.split("(")[1]}
                    </span>
                  </>
                ) : (
                  project.title
                )}
              </h1>
              <p className="text-xs sm:text-sm text-[#5C5146] leading-relaxed max-w-md mx-auto">
                {project.description}
              </p>
            </div>

            {introImgs[2] && (
              <div
                onClick={() => setGalleryIdx(2)}
                className="overflow-hidden bg-[#DCD4C8] aspect-[16/10] md:aspect-auto md:flex-1 min-h-0 cursor-pointer shadow-md mt-2 md:mt-3"
              >
                <img
                  src={introImgs[2]}
                  alt={`${project.title} 3`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            )}
          </div>

          {/* Right Column: 2-up on mobile, stacked on desktop */}
          <div className="md:col-span-3 grid grid-cols-2 md:flex md:flex-col gap-3 md:gap-4 order-3 min-h-0">
            {introImgs[3] && (
              <div
                onClick={() => setGalleryIdx(3)}
                className="gsap-photo-float overflow-hidden bg-[#DCD4C8] aspect-[4/3] md:aspect-auto md:h-[36%] cursor-pointer shadow-sm"
              >
                <img
                  src={introImgs[3]}
                  alt={`${project.title} 4`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            )}
            {introImgs[4] && (
              <div
                onClick={() => setGalleryIdx(4)}
                className="overflow-hidden bg-[#DCD4C8] aspect-[4/3] md:aspect-auto md:flex-1 min-h-0 cursor-pointer shadow-sm"
              >
                <img
                  src={introImgs[4]}
                  alt={`${project.title} 5`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SUBSEQUENT CANVA SPREADS: GLIDING HEADING + TALL PORTRAIT + STACKED LANDSCAPES & POSTS */}
      <div className="space-y-14 md:space-y-20 pb-20">
        {spreads.map((spread, sIdx) => {
          const items = spread.items;
          const baseIdx = spread.offset;
          const isReversed = sIdx % 2 === 1;

          return (
            <section
              key={baseIdx}
              className="gsap-spread max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-6 md:pt-8 border-t border-[#D8CFC2]"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-stretch">
                {/* Gliding Heading Column */}
                <div
                  className={`md:col-span-3 flex md:flex-col items-baseline md:items-start justify-between py-1 md:py-2 ${
                    isReversed ? "md:order-3" : "md:order-1"
                  }`}
                >
                  <p className="hidden md:block text-xs uppercase tracking-[0.22em] text-[#8A6D4F] font-semibold">
                    Sarita Enterprises
                  </p>

                  <div className="gsap-spread-title md:sticky md:top-32 md:my-6">
                    <h2
                      className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[#7A6855] leading-tight"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {project.title}
                    </h2>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#8A6D4F] mt-1">
                      {project.location}
                    </p>
                  </div>

                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#8A6D4F]">
                    Page {String(sIdx + 2).padStart(2, "0")}
                  </p>
                </div>

                {/* Tall Mobile / Portrait Feature Image */}
                <div
                  className={`md:col-span-4 ${
                    isReversed ? "md:order-1" : "md:order-2"
                  }`}
                >
                  {items[0] && (
                    <div
                      onClick={() => setGalleryIdx(baseIdx)}
                      className="gsap-photo-float overflow-hidden bg-[#DCD4C8] aspect-[4/3] md:aspect-auto md:h-full md:min-h-[520px] cursor-pointer shadow-sm"
                    >
                      <img
                        src={items[0]}
                        alt={`${project.title} ${baseIdx + 1}`}
                        loading="lazy"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  )}
                </div>

                {/* Right Stack: 2 Wide Landscapes + 2 Post/Square Photos */}
                <div
                  className={`md:col-span-5 flex flex-col gap-3 md:gap-4 ${
                    isReversed ? "md:order-2" : "md:order-3"
                  }`}
                >
                  {items[1] && (
                    <div
                      onClick={() => setGalleryIdx(baseIdx + 1)}
                      className="overflow-hidden bg-[#DCD4C8] aspect-[16/9] cursor-pointer shadow-sm"
                    >
                      <img
                        src={items[1]}
                        alt={`${project.title} ${baseIdx + 2}`}
                        loading="lazy"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  )}
                  {items[2] && (
                    <div
                      onClick={() => setGalleryIdx(baseIdx + 2)}
                      className="overflow-hidden bg-[#DCD4C8] aspect-[16/9] cursor-pointer shadow-sm"
                    >
                      <img
                        src={items[2]}
                        alt={`${project.title} ${baseIdx + 3}`}
                        loading="lazy"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  )}
                  {(items[3] || items[4]) && (
                    <div className="grid grid-cols-2 gap-4">
                      {items[3] && (
                        <div
                          onClick={() => setGalleryIdx(baseIdx + 3)}
                          className="overflow-hidden bg-[#DCD4C8] aspect-square cursor-pointer shadow-sm"
                        >
                          <img
                            src={items[3]}
                            alt={`${project.title} ${baseIdx + 4}`}
                            loading="lazy"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                          />
                        </div>
                      )}
                      {items[4] && (
                        <div
                          onClick={() => setGalleryIdx(baseIdx + 4)}
                          className="overflow-hidden bg-[#DCD4C8] aspect-square cursor-pointer shadow-sm"
                        >
                          <img
                            src={items[4]}
                            alt={`${project.title} ${baseIdx + 5}`}
                            loading="lazy"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                          />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Apple Photos / iOS Gallery Style Preview */}
      <AnimatePresence>
        {galleryIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setGalleryIdx(null)}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex flex-col justify-between select-none"
          >
            <div className="flex items-center justify-between px-4 sm:px-8 h-14 text-white/90">
              <span className="text-xs font-medium tracking-wider">
                {galleryIdx + 1} of {imgs.length}
              </span>
              <span className="text-xs font-semibold truncate max-w-[50%]">
                {project.title}
              </span>
              <button
                onClick={() => setGalleryIdx(null)}
                aria-label="Close gallery"
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex-1 flex items-center justify-center px-2 sm:px-12 overflow-hidden"
            >
              <button
                onClick={prevPhoto}
                aria-label="Previous photo"
                className="hidden sm:flex absolute left-4 p-2.5 rounded-full bg-white/10 hover:bg-white/25 text-white transition z-10"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <motion.img
                key={imgs[galleryIdx]}
                src={imgs[galleryIdx]}
                alt={`${project.title} preview ${galleryIdx + 1}`}
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.94, opacity: 0 }}
                transition={{ type: "spring", stiffness: 280, damping: 26 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -50) {
                    setGalleryIdx((i) => (i === imgs.length - 1 ? 0 : i + 1));
                  } else if (info.offset.x > 50) {
                    setGalleryIdx((i) => (i === 0 ? imgs.length - 1 : i - 1));
                  }
                }}
                className="max-h-[70vh] max-w-full object-contain rounded-lg shadow-2xl cursor-grab active:cursor-grabbing"
              />

              <button
                onClick={nextPhoto}
                aria-label="Next photo"
                className="hidden sm:flex absolute right-4 p-2.5 rounded-full bg-white/10 hover:bg-white/25 text-white transition z-10"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="px-[44vw] py-4 flex items-center gap-2 overflow-x-auto bg-black/60 border-t border-white/10 no-scrollbar"
            >
              {imgs.map((thumb, i) => (
                <button
                  key={thumb}
                  ref={(el) => (thumbRefs.current[i] = el)}
                  onClick={() => setGalleryIdx(i)}
                  className={`shrink-0 transition-all duration-200 overflow-hidden rounded-sm ${
                    i === galleryIdx
                      ? "w-14 h-12 ring-2 ring-white scale-105 opacity-100"
                      : "w-9 h-11 opacity-45 hover:opacity-80"
                  }`}
                >
                  <img
                    src={thumb}
                    alt={`Thumbnail ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default ProjectDetail;

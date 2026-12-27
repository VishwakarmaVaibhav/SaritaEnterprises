import React, { useEffect, useRef, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, MapPin, Building2, Ruler, X, ChevronLeft, ChevronRight } from "lucide-react";
import { PROJECTS } from "../data/projects";
import TopNavbar from "../component/TopNavbar";
import Footer from "../component/Footer";
import WoodFrame from "../component/WoodFrame";

gsap.registerPlugin(ScrollTrigger);

const CHAPTER_NOTES = [
  {
    eyebrow: "Material & Joinery",
    heading: "Built with marine-grade ply and seasoned timber.",
    body: "Every cabinet, door frame, and wall panel is measured on-site and finished with tight mitered joints for long-term durability.",
  },
  {
    eyebrow: "Surface & Finish",
    heading: "Warm veneers, clean lines, and balanced proportions.",
    body: "Carefully matched wood grains and architectural hardware bring a quiet, cohesive character to every room.",
  },
  {
    eyebrow: "Turnkey Execution",
    heading: "From raw site carpentry to final handover.",
    body: "Coordinated end-to-end with lighting, electricals, and custom fittings so every detail aligns cleanly.",
  },
];

const ProjectDetail = ({ forcedSlug }) => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const activeSlug = forcedSlug || slug;
  const project = PROJECTS.find((p) => p.slug === activeSlug) || PROJECTS[0];
  const containerRef = useRef(null);
  const headerRef = useRef(null);

  const [showStickyInfo, setShowStickyInfo] = useState(false);
  const [galleryIdx, setGalleryIdx] = useState(null);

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
      gsap.utils.toArray(".gsap-story-item").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
            },
          }
        );
      });

      gsap.utils.toArray(".gsap-story-parallax").forEach((el, i) => {
        gsap.to(el, {
          yPercent: i % 2 === 0 ? -5 : 5,
          ease: "none",
          scrollTrigger: {
            trigger: el,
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
    setGalleryIdx((i) => (i === 0 ? project.images.length - 1 : i - 1));
  };

  const nextPhoto = (e) => {
    e.stopPropagation();
    setGalleryIdx((i) => (i === project.images.length - 1 ? 0 : i + 1));
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-white text-[#141210]">
      <TopNavbar />

      {/* Compact Sticky Project Bar Below Navbar on Scroll */}
      <AnimatePresence>
        {showStickyInfo && (
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed top-14 left-0 right-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E2D9CC] px-6 lg:px-10 h-10 flex items-center justify-between"
          >
            <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 truncate">
                <span
                  className="text-sm sm:text-base font-semibold text-[#141210] truncate"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {project.title}
                </span>
                <span className="hidden sm:inline text-xs text-gray-500">
                  • {project.location} • {project.area}
                </span>
              </div>
              <button
                onClick={() => navigate("/#contact")}
                className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#9A6B3A] hover:text-[#141210] shrink-0"
              >
                Enquire
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Project Header */}
      <section ref={headerRef} className="max-w-7xl mx-auto px-6 lg:px-10 pt-24 pb-10">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-gray-500 hover:text-[#9A6B3A] transition font-semibold mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </Link>

        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="px-3 py-1 text-xs font-bold uppercase tracking-widest bg-[#FAF7F2] text-[#9A6B3A] border border-[#E2D9CC]">
            {project.category}
          </span>
          <span className="text-sm text-gray-600 inline-flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-[#9A6B3A]" />
            {project.location}
          </span>
        </div>

        <h1
          className="text-4xl md:text-6xl font-semibold text-[#141210] mb-4"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {project.title}
        </h1>
        <p className="text-base sm:text-lg text-gray-600 max-w-3xl leading-relaxed mb-8">
          {project.description}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-gray-200 py-5">
          <div className="flex items-center gap-3">
            <Ruler className="w-5 h-5 text-[#9A6B3A]" />
            <div>
              <p className="text-xs uppercase tracking-wider text-gray-500">Scale</p>
              <p className="font-semibold text-[#141210]">{project.area}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Building2 className="w-5 h-5 text-[#9A6B3A]" />
            <div>
              <p className="text-xs uppercase tracking-wider text-gray-500">Executed With</p>
              <p className="font-semibold text-[#141210]">{project.partner}</p>
            </div>
          </div>
          <div className="flex items-center sm:justify-end">
            <button
              onClick={() => navigate("/#contact")}
              className="px-5 py-2.5 bg-[#141210] hover:bg-[#9A6B3A] text-white text-xs uppercase tracking-[0.16em] font-semibold transition"
            >
              Enquire Now
            </button>
          </div>
        </div>
      </section>

      {/* Luxury Editorial Story-Scroll Showcase */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-24 space-y-16 md:space-y-24">
        {project.images.map((src, idx) => {
          const note =
            idx > 0 && idx % 2 === 0
              ? CHAPTER_NOTES[Math.floor(idx / 2 - 1) % CHAPTER_NOTES.length]
              : null;

          const alignClass =
            idx % 3 === 0
              ? "max-w-5xl mx-auto"
              : idx % 3 === 1
              ? "md:w-[76%] mr-auto"
              : "md:w-[76%] ml-auto";

          return (
            <React.Fragment key={src}>
              {note && (
                <div className="gsap-story-item max-w-2xl mx-auto text-center py-4 px-4 border-y border-[#E6DDD0] bg-[#FAF7F2]/60">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A6B3A] font-semibold mb-2">
                    {note.eyebrow}
                  </p>
                  <h2
                    className="text-2xl sm:text-3xl font-semibold text-[#141210] mb-2"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {note.heading}
                  </h2>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {note.body}
                  </p>
                </div>
              )}

              <div
                className={`gsap-story-item ${alignClass} cursor-pointer`}
                onClick={() => setGalleryIdx(idx)}
              >
                <div className="gsap-story-parallax">
                  <WoodFrame>
                    <div className="overflow-hidden bg-gray-100 max-h-[70vh] flex items-center justify-center">
                      <img
                        src={src}
                        alt={`${project.title} - view ${idx + 1}`}
                        loading="lazy"
                        className="w-full h-full max-h-[68vh] object-cover hover:scale-[1.03] transition-transform duration-700"
                      />
                    </div>
                  </WoodFrame>
                </div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400 mt-3 text-right">
                  {String(idx + 1).padStart(2, "0")} / {project.title} — Tap to Preview
                </p>
              </div>
            </React.Fragment>
          );
        })}
      </section>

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
            {/* Top Bar */}
            <div className="flex items-center justify-between px-4 sm:px-8 h-14 text-white/90">
              <span className="text-xs font-medium tracking-wider">
                {galleryIdx + 1} of {project.images.length}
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

            {/* Main Zoomed Photo */}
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
                key={project.images[galleryIdx]}
                src={project.images[galleryIdx]}
                alt={`${project.title} preview ${galleryIdx + 1}`}
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.94, opacity: 0 }}
                transition={{ type: "spring", stiffness: 280, damping: 26 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -50) {
                    setGalleryIdx((i) =>
                      i === project.images.length - 1 ? 0 : i + 1
                    );
                  } else if (info.offset.x > 50) {
                    setGalleryIdx((i) =>
                      i === 0 ? project.images.length - 1 : i - 1
                    );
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

            {/* Apple Photos Style Bottom Thumbnail Scrubber */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="px-4 py-4 flex items-center gap-1.5 overflow-x-auto justify-start sm:justify-center bg-black/60 border-t border-white/10"
            >
              {project.images.map((thumb, i) => (
                <button
                  key={thumb}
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

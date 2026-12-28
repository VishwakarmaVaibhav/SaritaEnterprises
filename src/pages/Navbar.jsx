import React, { useState, useEffect, useRef, lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Phone, MapPin, Eye, ChevronLeft, ChevronRight } from "lucide-react";
import { PROJECTS } from "../data/projects";
import Contact from "./Contact";
import Footer from "../component/Footer";
import TopNavbar from "../component/TopNavbar";
import BudgetCalculator from "../component/BudgetCalculator";
import PaperToPerfection from "../component/PaperToPerfection";
import WoodFrame from "../component/WoodFrame";
import ReviewPromptModal from "../component/ReviewPromptModal";

const ThreePlyScene = lazy(() => import("../component/ThreePlyScene"));

gsap.registerPlugin(ScrollTrigger);

function Layout() {
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const [estimateText, setEstimateText] = useState("");
  const [pdfPreviewOpen, setPdfPreviewOpen] = useState(false);
  const mainRef = useRef(null);
  const trackRef = useRef(null);
  const projectsSectionRef = useRef(null);
  const stRef = useRef(null);

  const goToProjectIndex = (targetIdx) => {
    const total = PROJECTS.length;
    if (total <= 1 || !stRef.current) return;
    const clamped = Math.max(0, Math.min(total - 1, targetIdx));
    const st = stRef.current;
    const targetScrollY = st.start + (st.end - st.start) * (clamped / (total - 1));
    if (window.__lenis) {
      window.__lenis.scrollTo(targetScrollY, { duration: 0.85 });
    } else {
      window.scrollTo({ top: targetScrollY, behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (!pdfPreviewOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setPdfPreviewOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pdfPreviewOpen]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance
      gsap.from(".gsap-hero-text", {
        y: 35,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
      });

      // Full-bleed hero image parallax + zoom on scroll
      gsap.to(".gsap-hero-bg", {
        yPercent: 16,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Smooth GSAP pinned horizontal scroll: first project centered, scrolls all projects, then continues vertical scroll
      const track = trackRef.current;
      const section = projectsSectionRef.current;
      if (track && section) {
        const getMaxShift = () =>
          Math.max(0, track.scrollWidth - window.innerWidth);

        const tween = gsap.to(track, {
          x: () => -getMaxShift(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 64px",
            end: () => `+=${Math.max(600, getMaxShift())}`,
            pin: true,
            pinSpacing: true,
            anticipatePin: 0.4,
            scrub: 1.2,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const total = PROJECTS.length;
              const idx = Math.min(
                total - 1,
                Math.max(0, Math.round(self.progress * (total - 1)))
              );
              setActiveProjectIdx(idx);
            },
          },
        });
        stRef.current = tween.scrollTrigger;
      }

      // Hardware items slide in on scroll
      gsap.fromTo(
        ".gsap-hardware-box",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "#hardware",
            start: "top 82%",
          },
        }
      );
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={mainRef}
      className="bg-white text-[#141210] min-h-screen"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <TopNavbar />

      {/* FULL-BLEED ARCHITECTURAL HERO */}
      <section
        id="hero"
        className="relative min-h-[100svh] flex items-end pb-12 md:pb-16 pt-20 overflow-hidden bg-[#141210]"
      >
        <img
          src={PROJECTS[0].cover}
          alt="Sundar Bhanwar Juhu Carpentry Interior"
          fetchPriority="high"
          decoding="async"
          className="gsap-hero-bg absolute inset-0 w-full h-[115%] object-cover -top-[5%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/20" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full">
          <div className="max-w-5xl">
            <h1
              className="gsap-hero-text text-[1.65rem] sm:text-5xl lg:text-[4rem] font-bold leading-[1.08] mb-4 whitespace-nowrap"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                background:
                  "linear-gradient(145deg, #FFFFFF 0%, #FFF7E4 38%, #E6BC82 68%, #C48E4D 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                filter:
                  "drop-shadow(0 2px 0 rgba(36, 20, 8, 0.75)) drop-shadow(0 10px 22px rgba(0, 0, 0, 0.45))",
              }}
            >
              Carpentry &amp;{" "}
              <span className="italic font-semibold">Turnkey</span> Interiors.
            </h1>

            <p className="gsap-hero-text md:hidden text-sm text-gray-200/95 leading-relaxed max-w-md mb-5">
              Custom woodwork and complete interiors.
            </p>

            <div className="gsap-hero-text flex flex-wrap items-center gap-5">
              <a
                href="#projects"
                className="px-6 py-2.5 bg-[#C89B6E] hover:bg-[#b58657] text-[#141210] text-xs uppercase tracking-[0.18em] font-bold transition inline-flex items-center gap-2"
              >
                See Our Work
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="/SARITA-ENTERPRISES-PORTFOLIO.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-medium text-white/90 hover:text-[#E0B284] transition"
              >
                <Eye className="w-3.5 h-3.5" />
                Preview PDF
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FROM PAPER TO PERFECTION — FRAME-BY-FRAME VIDEO ON SCROLL */}
      <PaperToPerfection />

      {/* PROJECTS — SMOOTH GSAP PINNED CINEMA SHOWCASE */}
      <section
        id="projects"
        ref={projectsSectionRef}
        className="py-10 md:py-14 bg-white overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-5 flex items-baseline justify-between">
          <h2
            className="text-2xl sm:text-3xl font-semibold text-[#141210]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Projects
          </h2>
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#9A6B3A] font-medium">
            Scroll to explore
          </p>
        </div>

        {/* Cinema Curved Stage (Full-bleed images, no side white padding) */}
        <div className="relative w-full overflow-hidden bg-white">
          {/* Working Left & Right Arrow Buttons */}
          <button
            type="button"
            onClick={() => goToProjectIndex(activeProjectIdx - 1)}
            disabled={activeProjectIdx === 0}
            aria-label="Previous project"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3 rounded-full bg-white/95 hover:bg-[#C89B6E] text-[#141210] shadow-lg border border-gray-200 transition disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => goToProjectIndex(activeProjectIdx + 1)}
            disabled={activeProjectIdx === PROJECTS.length - 1}
            aria-label="Next project"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3 rounded-full bg-white/95 hover:bg-[#C89B6E] text-[#141210] shadow-lg border border-gray-200 transition disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Top Concave Cinema Curve + Metallic Shine Border */}
          <svg
            viewBox="0 0 1440 64"
            preserveAspectRatio="none"
            className="pointer-events-none absolute -top-[1px] left-0 w-full h-10 md:h-14 z-20"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="metalShineTop" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6E4320" />
                <stop offset="28%" stopColor="#D9B17E" />
                <stop offset="50%" stopColor="#FFF7E8" />
                <stop offset="72%" stopColor="#C89B6E" />
                <stop offset="100%" stopColor="#6E4320" />
              </linearGradient>
            </defs>
            <path d="M0,0 L1440,0 L1440,2 Q720,62 0,2 Z" fill="#FFFFFF" />
            <path
              d="M0,2 Q720,62 1440,2"
              fill="none"
              stroke="url(#metalShineTop)"
              strokeWidth="3.5"
            />
          </svg>

          {/* Horizontal Track — first project starts centered, glides through all projects */}
          <div
            ref={trackRef}
            className="flex gap-4 md:gap-6 w-max items-center pl-[4vw] sm:pl-[20vw] md:pl-[25vw] lg:pl-[28vw] pr-[4vw] sm:pr-[20vw] md:pr-[25vw] lg:pr-[28vw]"
          >
            {PROJECTS.map((project, idx) => (
              <Link
                key={project.slug}
                to={`/project/${project.slug}`}
                className={`w-[92vw] sm:w-[60vw] md:w-[50vw] lg:w-[44vw] h-[48vh] sm:h-[52vh] md:h-[56vh] shrink-0 group relative overflow-hidden bg-gray-100 transition-opacity duration-500 ${
                  idx === activeProjectIdx
                    ? "opacity-100"
                    : "opacity-75 hover:opacity-100"
                }`}
              >
                <img
                  src={project.cover}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/15 pointer-events-none" />
              </Link>
            ))}
          </div>

          {/* Bottom Concave Cinema Curve + Metallic Shine Border */}
          <svg
            viewBox="0 0 1440 64"
            preserveAspectRatio="none"
            className="pointer-events-none absolute -bottom-[1px] left-0 w-full h-10 md:h-14 z-20"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="metalShineBottom" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6E4320" />
                <stop offset="28%" stopColor="#C89B6E" />
                <stop offset="50%" stopColor="#FFF7E8" />
                <stop offset="72%" stopColor="#D9B17E" />
                <stop offset="100%" stopColor="#6E4320" />
              </linearGradient>
            </defs>
            <path d="M0,62 Q720,2 1440,62 L1440,64 L0,64 Z" fill="#FFFFFF" />
            <path
              d="M0,62 Q720,2 1440,62"
              fill="none"
              stroke="url(#metalShineBottom)"
              strokeWidth="3.5"
            />
          </svg>
        </div>

        {/* Active Project Details Below the Bottom Curve (No Number) */}
        <div className="max-w-3xl mx-auto px-6 pt-3 text-center min-h-[116px]">
          <AnimatePresence mode="wait">
            {PROJECTS[activeProjectIdx] && (
              <motion.div
                key={PROJECTS[activeProjectIdx].slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#9A6B3A] font-semibold mb-1">
                  {PROJECTS[activeProjectIdx].category} •{" "}
                  {PROJECTS[activeProjectIdx].location}
                </p>
                <h3
                  className="text-2xl sm:text-3xl font-semibold text-[#141210] mb-1.5"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {PROJECTS[activeProjectIdx].title}
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  {PROJECTS[activeProjectIdx].summary} —{" "}
                  <span className="font-medium text-[#141210]">
                    {PROJECTS[activeProjectIdx].area}
                  </span>
                </p>
                <Link
                  to={`/project/${PROJECTS[activeProjectIdx].slug}`}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-semibold text-[#141210] border-b border-[#9A6B3A] pb-0.5 hover:text-[#9A6B3A] transition"
                >
                  View Project <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ABOUT US (BELOW PORTFOLIO) + THREE.JS 3D PLYWOOD STACK (WARM WOOD VENEER FINISH) */}
      <section
        id="about"
        className="relative py-16 md:py-20 border-y border-[#D8CBB8] overflow-hidden"
        style={{
          backgroundColor: "#EFE5D6",
          backgroundImage:
            "radial-gradient(ellipse at 20% 20%, rgba(255,250,242,0.75) 0%, transparent 60%), linear-gradient(115deg, rgba(168,118,68,0.08) 0%, rgba(239,229,214,0.35) 50%, rgba(142,96,52,0.1) 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <Suspense fallback={<div className="w-full h-80 sm:h-96" />}>
              <ThreePlyScene />
            </Suspense>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.2em] text-[#9A6B3A] font-semibold mb-2">
              About Us
            </p>
            <h2
              className="text-3xl sm:text-4xl font-semibold leading-tight text-[#141210] mb-4"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              25+ years of carpentry and turnkey contracting.
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              From 7-story bungalows in Juhu and 4 BHK flats in Oshiwara to
              corporate offices in Andheri and Powai, we work with Marine Ply,
              Teak Veneer, and custom joinery built to last.
            </p>
            <p className="text-sm text-gray-500">
              Worked with: Garnet Interior Pvt. Ltd. • Raghuvir Interiors Pvt. •
              Kaya Infra • Sudarshan Builders • Onshore Construction
            </p>
          </div>
        </div>
      </section>

      {/* SQ. FT. BUDGET CALCULATOR */}
      <BudgetCalculator onSelectEstimate={setEstimateText} />

      {/* HARDWARE STORE + GOOGLE PROFILE PREVIEW */}
      <section id="hardware" className="py-12 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#9A6B3A] font-semibold mb-2">
              Hardware &amp; Electrical Shop
            </p>
            <h2
              className="text-3xl font-semibold text-[#141210] mb-3"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Sarita Electric &amp; Hardware Store
            </h2>
            <p className="text-gray-600 leading-relaxed max-w-xl mb-5">
              Visit our Mira Road shop for door locks, hinges, modular kitchen
              channels, electrical fittings, adhesives, and tools.
            </p>

            <div className="grid grid-cols-2 gap-3 text-xs font-semibold text-[#141210] mb-6">
              {[
                "Hinges & Channels",
                "Locks & Handles",
                "Kitchen Fittings",
                "Electrical & Tools",
              ].map((item) => (
                <div
                  key={item}
                  className="gsap-hardware-box p-3.5 bg-[#FAF7F2] border border-gray-200"
                >
                  {item}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm text-[#141210] font-medium">
              <a
                href="https://share.google/uqnzIvux46uTay003"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#141210] text-white text-xs uppercase tracking-[0.16em] hover:bg-[#9A6B3A] transition"
              >
                <MapPin className="w-4 h-4" />
                Open Google Profile
              </a>
              <a
                href="https://www.google.com/search?q=sarita+enterprises+mira+road&ie=UTF-8#lrd=0x3be7b19b8e5b2e3b:0x98618decc7270633,3,,,,"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-[0.16em] font-semibold text-[#9A6B3A] border-b border-[#9A6B3A] pb-0.5 hover:text-[#141210] hover:border-[#141210] transition"
              >
                Write a Review
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 hover:text-[#9A6B3A]"
              >
                <Phone className="w-4 h-4 text-[#9A6B3A]" />
                Fill enquiry form for store contact
              </a>
            </div>
          </div>

          <div className="md:col-span-6 space-y-4">
            <WoodFrame>
              <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100">
                <iframe
                  src="https://maps.google.com/maps?q=SARITA+ENTERPRISES+ELECTRIC+AND+HARDWARE+STORE+Mira+Road+Thane&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  title="Sarita Enterprises Electric and Hardware Store Google Map"
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </WoodFrame>

            {/* Google Business Profile Preview Card */}
            <a
              href="https://share.google/uqnzIvux46uTay003"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 p-4 bg-[#FAF7F2] border border-[#D8CBB8] hover:border-[#9A6B3A] transition group"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#9A6B3A] font-semibold">
                  Google Business Profile
                </p>
                <p className="text-sm font-semibold text-[#141210] group-hover:text-[#9A6B3A] transition">
                  Sarita Enterprises Electric &amp; Hardware Store
                </p>
                <p className="text-xs text-gray-500">
                  Mira Road, Thane • Tap to view photos, hours &amp; directions
                </p>
              </div>
              <ArrowUpRight className="w-5 h-5 text-[#9A6B3A] shrink-0" />
            </a>
          </div>
        </div>
      </section>

      <Contact prefillMessage={estimateText} />
      <Footer />
      <ReviewPromptModal />
    </div>
  );
}

export default Layout;

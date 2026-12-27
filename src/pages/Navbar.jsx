import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Phone, MapPin, Download, Eye, X, ChevronLeft, ChevronRight } from "lucide-react";
import { PROJECTS } from "../data/projects";
import Contact from "./Contact";
import Footer from "../component/Footer";
import TopNavbar from "../component/TopNavbar";
import ThreePlyScene from "../component/ThreePlyScene";
import BudgetCalculator from "../component/BudgetCalculator";
import WoodFrame from "../component/WoodFrame";

gsap.registerPlugin(ScrollTrigger);

function Layout() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const [estimateText, setEstimateText] = useState("");
  const [pdfPreviewOpen, setPdfPreviewOpen] = useState(false);
  const mainRef = useRef(null);
  const trackRef = useRef(null);
  const projectsSectionRef = useRef(null);
  const stRef = useRef(null);

  const goToProjectIndex = (targetIdx) => {
    const total = filteredProjects.length;
    if (total <= 1 || !stRef.current) return;
    const clamped = Math.max(0, Math.min(total - 1, targetIdx));
    const st = stRef.current;
    const targetScrollY = st.start + (st.end - st.start) * (clamped / (total - 1));
    if (window.__lenis) {
      window.__lenis.scrollTo(targetScrollY, { duration: 0.9 });
    } else {
      window.scrollTo({ top: targetScrollY, behavior: "smooth" });
    }
  };

  const categories = ["All", "Residential", "Commercial", "Hospitality"];
  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!pdfPreviewOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setPdfPreviewOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pdfPreviewOpen]);

  useEffect(() => {
    setActiveProjectIdx(0);
  }, [activeCategory]);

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

      // GSAP Horizontal Scroll for Cinema Curved Portfolio (starts from middle)
      const track = trackRef.current;
      const section = projectsSectionRef.current;
      if (track && section) {
        const getScrollAmount = () =>
          Math.max(0, track.scrollWidth - window.innerWidth);

        const tween = gsap.to(track, {
          x: () => -getScrollAmount(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 56px",
            end: () => `+=${Math.max(400, getScrollAmount())}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const total = filteredProjects.length;
              if (total > 1) {
                const idx = Math.min(
                  total - 1,
                  Math.max(0, Math.round(self.progress * (total - 1)))
                );
                setActiveProjectIdx(idx);
              }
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
  }, [activeCategory]);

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
        className="relative min-h-[68vh] md:min-h-[76vh] flex items-end pb-10 md:pb-14 pt-20 overflow-hidden bg-[#141210]"
      >
        <img
          src={PROJECTS[0].cover}
          alt="Sundar Bhanwar Juhu Carpentry Interior"
          className="gsap-hero-bg absolute inset-0 w-full h-[115%] object-cover -top-[5%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/30" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full">
          <div className="max-w-2xl">
            <h1
              className="gsap-hero-text text-5xl sm:text-6xl lg:text-[4.5rem] font-semibold leading-[1.03] text-white mb-5"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Carpentry &amp;{" "}
              <span className="italic font-normal text-[#E0B284]">Turnkey</span>{" "}
              Interiors.
            </h1>

            <p className="gsap-hero-text text-base sm:text-lg text-gray-200 leading-relaxed max-w-xl mb-8">
              We build custom woodwork, modular furniture, and complete interiors
              for homes, offices, and hotels across Mumbai &amp; Thane — backed
              by our hardware and electrical store in Mira Road.
            </p>

            <div className="gsap-hero-text flex flex-wrap items-center gap-6">
              <a
                href="#projects"
                className="px-7 py-3.5 bg-[#C89B6E] hover:bg-[#b58657] text-[#141210] text-xs uppercase tracking-[0.18em] font-bold transition inline-flex items-center gap-2"
              >
                See Our Work
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#calculator"
                className="text-sm font-medium text-white border-b border-white/70 pb-0.5 hover:text-[#E0B284] hover:border-[#E0B284] transition"
              >
                Budget Calculator
              </a>
              <a
                href="/SARITA-ENTERPRISES-PORTFOLIO.pdf"
                download="Sarita-Enterprises-Portfolio.pdf"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E0B284] hover:text-white transition"
              >
                <Download className="w-4 h-4" />
                Portfolio PDF
              </a>
              <button
                type="button"
                onClick={() => setPdfPreviewOpen(true)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-200 hover:text-white transition"
              >
                <Eye className="w-4 h-4" />
                Preview PDF
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT + THREE.JS 3D PLYWOOD STACK */}
      <section
        id="about"
        className="py-16 md:py-20 bg-[#FAF7F2] border-y border-gray-200"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <ThreePlyScene />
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

      {/* PROJECTS — CINEMA CURVED HORIZONTAL SHOWCASE (STARTS CENTERED) */}
      <section
        id="projects"
        ref={projectsSectionRef}
        className="py-8 md:py-10 bg-white overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-3 border-b border-gray-200 mb-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#9A6B3A] font-semibold mb-0.5">
                Portfolio • Scroll to Explore
              </p>
              <h2
                className="text-3xl sm:text-4xl font-semibold text-[#141210]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Completed Projects
              </h2>
            </div>

            <div className="flex flex-wrap gap-6">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-sm font-medium pb-1 transition ${
                    activeCategory === cat
                      ? "text-[#141210] border-b-2 border-[#9A6B3A]"
                      : "text-gray-500 hover:text-[#141210]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Cinema Curved Stage */}
        <div className="relative w-full overflow-hidden bg-[#0E0C0A] py-2">
          {/* Working Left & Right Arrow Buttons */}
          <button
            type="button"
            onClick={() => goToProjectIndex(activeProjectIdx - 1)}
            disabled={activeProjectIdx === 0}
            aria-label="Previous project"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3 rounded-full bg-white/90 hover:bg-[#C89B6E] text-[#141210] shadow-lg transition disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => goToProjectIndex(activeProjectIdx + 1)}
            disabled={activeProjectIdx === filteredProjects.length - 1}
            aria-label="Next project"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3 rounded-full bg-white/90 hover:bg-[#C89B6E] text-[#141210] shadow-lg transition disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          {/* Top Concave Cinema Curve + Metallic Shine Border */}
          <svg
            viewBox="0 0 1440 64"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-0 left-0 w-full h-10 md:h-16 z-20"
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
            <path d="M0,0 L1440,0 L1440,4 Q720,64 0,4 Z" fill="#FFFFFF" />
            <path
              d="M0,4 Q720,64 1440,4"
              fill="none"
              stroke="url(#metalShineTop)"
              strokeWidth="4"
            />
          </svg>

          {/* Horizontal Track — starts centered in the middle, frameless large cinema photos */}
          <div
            ref={trackRef}
            className="flex gap-5 md:gap-7 w-max items-center pl-[7vw] sm:pl-[19vw] md:pl-[23vw] lg:pl-[26vw] pr-[7vw] sm:pr-[19vw] md:pr-[23vw] lg:pr-[26vw]"
          >
            {filteredProjects.map((project, idx) => (
              <Link
                key={project.slug}
                to={`/project/${project.slug}`}
                className={`w-[86vw] sm:w-[62vw] md:w-[54vw] lg:w-[48vw] h-[34vh] sm:h-[48vh] md:h-[56vh] shrink-0 group relative overflow-hidden bg-black transition-all duration-500 ${
                  idx === activeProjectIdx
                    ? "opacity-100 scale-100"
                    : "opacity-60 scale-[0.97] hover:opacity-90"
                }`}
              >
                <img
                  src={project.cover}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/25 pointer-events-none" />
              </Link>
            ))}
          </div>

          {/* Bottom Concave Cinema Curve + Metallic Shine Border */}
          <svg
            viewBox="0 0 1440 64"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-0 left-0 w-full h-10 md:h-16 z-20"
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
            <path d="M0,60 Q720,0 1440,60 L1440,64 L0,64 Z" fill="#FFFFFF" />
            <path
              d="M0,60 Q720,0 1440,60"
              fill="none"
              stroke="url(#metalShineBottom)"
              strokeWidth="4"
            />
          </svg>
        </div>

        {/* Active Project Details Below the Bottom Curve */}
        <div className="max-w-3xl mx-auto px-6 pt-3 text-center min-h-[120px]">
          <AnimatePresence mode="wait">
            {filteredProjects[activeProjectIdx] && (
              <motion.div
                key={filteredProjects[activeProjectIdx].slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#9A6B3A] font-semibold mb-1">
                  {String(activeProjectIdx + 1).padStart(2, "0")} •{" "}
                  {filteredProjects[activeProjectIdx].category} •{" "}
                  {filteredProjects[activeProjectIdx].location}
                </p>
                <h3
                  className="text-2xl sm:text-3xl font-semibold text-[#141210] mb-1.5"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {filteredProjects[activeProjectIdx].title}
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  {filteredProjects[activeProjectIdx].summary} —{" "}
                  <span className="font-medium text-[#141210]">
                    {filteredProjects[activeProjectIdx].area}
                  </span>
                </p>
                <Link
                  to={`/project/${filteredProjects[activeProjectIdx].slug}`}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-semibold text-[#141210] border-b border-[#9A6B3A] pb-0.5 hover:text-[#9A6B3A] transition"
                >
                  View Project <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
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

            <div className="flex flex-wrap items-center gap-6 text-sm text-[#141210] font-medium">
              <a
                href="https://maps.app.goo.gl/JJab1cnMCcJhzHYEA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#141210] text-white text-xs uppercase tracking-[0.16em] hover:bg-[#9A6B3A] transition"
              >
                <MapPin className="w-4 h-4" />
                Open Google Profile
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

          <div className="md:col-span-6">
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
          </div>
        </div>
      </section>

      <Contact prefillMessage={estimateText} />
      <Footer />

      {/* PDF PREVIEW MODAL */}
      {pdfPreviewOpen && (
        <div
          onClick={() => setPdfPreviewOpen(false)}
          className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-5xl h-[85vh] flex flex-col border border-gray-200 shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-gray-200">
              <span className="text-sm font-semibold text-[#141210]">
                Sarita Enterprises — Portfolio PDF
              </span>
              <div className="flex items-center gap-4">
                <a
                  href="/SARITA-ENTERPRISES-PORTFOLIO.pdf"
                  download="Sarita-Enterprises-Portfolio.pdf"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#141210] text-white text-xs font-semibold hover:bg-[#9A6B3A] transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download
                </a>
                <button
                  type="button"
                  onClick={() => setPdfPreviewOpen(false)}
                  aria-label="Close PDF preview"
                  className="text-gray-600 hover:text-black"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <iframe
              src="/SARITA-ENTERPRISES-PORTFOLIO.pdf"
              title="Sarita Enterprises Portfolio PDF"
              className="w-full flex-1"
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default Layout;

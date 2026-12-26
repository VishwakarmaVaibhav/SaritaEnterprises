import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Phone, MapPin, Download, Eye, X } from "lucide-react";
import { PROJECTS } from "../data/projects";
import Contact from "./Contact";
import Footer from "../component/Footer";
import TopNavbar from "../component/TopNavbar";
import ThreePlyScene from "../component/ThreePlyScene";
import BudgetCalculator from "../component/BudgetCalculator";

gsap.registerPlugin(ScrollTrigger);

function Layout() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [estimateText, setEstimateText] = useState("");
  const [pdfPreviewOpen, setPdfPreviewOpen] = useState(false);
  const mainRef = useRef(null);

  const categories = ["All", "Residential", "Commercial", "Hospitality"];
  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero image subtle parallax on scroll
      gsap.to(".gsap-hero-img", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Project cards glide in smoothly on scroll
      gsap.fromTo(
        ".gsap-project-card",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#projects-grid",
            start: "top 82%",
          },
        }
      );

      // Hardware items slide in on scroll
      gsap.fromTo(
        ".gsap-hardware-box",
        { x: -30, opacity: 0 },
        {
          x: 0,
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

      {/* HERO */}
      <section id="hero" className="pt-20 pb-14 md:pt-24 md:pb-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <h1
              className="text-4xl sm:text-5xl lg:text-[4rem] font-semibold leading-[1.06] text-[#141210] mb-5"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Carpentry &amp;{" "}
              <span className="italic font-normal text-[#9A6B3A]">Turnkey</span>{" "}
              Interior Work.
            </h1>

            <p className="text-base text-gray-600 leading-relaxed max-w-lg mb-7">
              We build custom woodwork, modular furniture, and complete interiors
              for homes, offices, and hotels across Mumbai &amp; Thane — backed
              by our hardware and electrical store in Mira Road.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#projects"
                className="px-6 py-3 bg-[#141210] hover:bg-[#9A6B3A] text-white text-xs uppercase tracking-[0.18em] font-semibold transition inline-flex items-center gap-2"
              >
                See Our Work
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#calculator"
                className="text-sm font-medium text-[#141210] border-b border-[#141210] pb-0.5 hover:text-[#9A6B3A] hover:border-[#9A6B3A] transition"
              >
                Budget Calculator
              </a>
              <a
                href="/SARITA-ENTERPRISES-PORTFOLIO.pdf"
                download="Sarita-Enterprises-Portfolio.pdf"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9A6B3A] hover:text-[#141210] transition"
              >
                <Download className="w-4 h-4" />
                Portfolio PDF
              </a>
              <button
                type="button"
                onClick={() => setPdfPreviewOpen(true)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-[#141210] transition"
              >
                <Eye className="w-4 h-4" />
                Preview PDF
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="p-3 bg-gradient-to-br from-[#7B4F2B] via-[#5E3A1D] to-[#472A13] shadow-2xl border border-[#8E5E36]">
              <div className="p-2 bg-[#FAF7F2] border border-[#D8CBB8]">
                <div className="overflow-hidden aspect-[4/3] bg-gray-100">
                  <img
                    src={PROJECTS[0].cover}
                    alt="Sundar Bhanwar Juhu Carpentry Work"
                    className="gsap-hero-img w-full h-[112%] object-cover -mt-[6%]"
                  />
                </div>
              </div>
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

      {/* PROJECTS — EDITORIAL ASYMMETRIC SHOWCASE */}
      <section id="projects" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-gray-200 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#9A6B3A] font-semibold mb-1">
                Portfolio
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

          <div
            id="projects-grid"
            className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
          >
            {filteredProjects.map((project, idx) => {
              const isFeature = idx % 3 === 0;
              const colClass = isFeature ? "md:col-span-7" : "md:col-span-5";
              const imgAspect = isFeature ? "aspect-[16/10]" : "aspect-[4/3]";

              return (
                <Link
                  key={project.slug}
                  to={`/project/${project.slug}`}
                  className={`gsap-project-card ${colClass} group bg-white border border-gray-200 hover:border-[#7B4F2B] transition shadow-sm hover:shadow-xl overflow-hidden flex flex-col`}
                >
                  {/* Wooden Frame + Matting */}
                  <div className="p-2.5 bg-gradient-to-br from-[#7B4F2B] via-[#603B1E] to-[#492C14]">
                    <div className="p-1.5 bg-[#FAF7F2]">
                      <div className={`relative ${imgAspect} overflow-hidden bg-gray-100`}>
                        <img
                          src={project.cover}
                          alt={project.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.16em] text-[#9A6B3A] font-semibold mb-1">
                        {project.category} • {project.location}
                      </p>
                      <h3
                        className="text-2xl font-semibold text-[#141210] group-hover:text-[#9A6B3A] transition mb-1.5"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      >
                        {project.title}
                      </h3>
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                      <span>{project.area}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#9A6B3A]" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SQ. FT. BUDGET CALCULATOR */}
      <BudgetCalculator onSelectEstimate={setEstimateText} />

      {/* HARDWARE STORE */}
      <section id="hardware" className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7">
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
            <div className="flex flex-wrap gap-6 text-sm text-[#141210] font-medium">
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#9A6B3A]" />
                Mira Road, Thane
              </span>
              <a
                href="tel:9820622287"
                className="inline-flex items-center gap-2 hover:text-[#9A6B3A]"
              >
                <Phone className="w-4 h-4 text-[#9A6B3A]" />
                98206 22287 / 79777 20731
              </a>
            </div>
          </div>

          <div className="md:col-span-5 grid grid-cols-2 gap-3 text-xs font-semibold text-[#141210]">
            {[
              "Hinges & Channels",
              "Locks & Handles",
              "Kitchen Fittings",
              "Electrical & Tools",
            ].map((item) => (
              <div
                key={item}
                className="gsap-hardware-box p-4 bg-[#FAF7F2] border border-gray-200"
              >
                {item}
              </div>
            ))}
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

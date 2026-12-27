import React, { useEffect, useRef } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, MapPin, Building2, Ruler } from "lucide-react";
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

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Smooth reveal for each story frame and editorial block on scroll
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

      // Subtle Lenis-synced parallax movement on framed images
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

  return (
    <div ref={containerRef} className="min-h-screen bg-white text-[#141210]">
      <TopNavbar />

      {/* Project Header */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-24 pb-10">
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

      {/* Luxury Editorial Story-Scroll Showcase (No Uniform Grid, Fits Screen) */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-24 space-y-16 md:space-y-24">
        {project.images.map((src, idx) => {
          const note =
            idx > 0 && idx % 2 === 0
              ? CHAPTER_NOTES[Math.floor(idx / 2 - 1) % CHAPTER_NOTES.length]
              : null;

          // Alternate centered hero-fit, left-aligned, and right-aligned editorial frames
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

              <div className={`gsap-story-item ${alignClass}`}>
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
                  {String(idx + 1).padStart(2, "0")} / {project.title}
                </p>
              </div>
            </React.Fragment>
          );
        })}
      </section>

      <Footer />
    </div>
  );
};

export default ProjectDetail;

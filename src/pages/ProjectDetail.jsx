import React, { useEffect, useRef } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, MapPin, Building2, Ruler } from "lucide-react";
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

  useEffect(() => {
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gsap-detail-photo",
        { y: 45, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".gsap-detail-gallery",
            start: "top 82%",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [activeSlug]);

  return (
    <div ref={containerRef} className="min-h-screen bg-white text-[#141210]">
      <TopNavbar />

      {/* Header Info */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-24 pb-10">
        <Link
          to="/"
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
          className="text-4xl md:text-5xl font-semibold text-[#141210] mb-4"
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
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* Editorial Staggered Scroll Showcase (Not Uniform Grid, Not Fullscreen) */}
      <section className="gsap-detail-gallery max-w-7xl mx-auto px-6 lg:px-10 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {project.images.map((src, idx) => {
            // Alternate wide editorial feature frames and balanced side-by-side frames
            const isWide = idx % 3 === 0;
            const colSpan = isWide ? "md:col-span-8" : "md:col-span-4";
            const aspect = isWide ? "aspect-[16/10]" : "aspect-[4/5]";

            return (
              <div
                key={src}
                className={`gsap-detail-photo ${colSpan} p-2.5 bg-gradient-to-br from-[#7B4F2B] via-[#603B1E] to-[#492C14] shadow-lg`}
              >
                <div className="p-1.5 bg-[#FAF7F2]">
                  <div className={`${aspect} overflow-hidden bg-gray-100`}>
                    <img
                      src={src}
                      alt={`${project.title} - view ${idx + 1}`}
                      loading="lazy"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProjectDetail;

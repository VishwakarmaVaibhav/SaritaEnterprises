import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Masonry from "../component/Masonry";
import Sidebar from "../component/Sidebar";
import Squares from "../component/Square";

const sundarImages = [
  { id: 1, image: "https://picsum.photos/id/101/400/500", height: 380 },
  { id: 2, image: "https://picsum.photos/id/102/400/350", height: 300 },
  { id: 3, image: "https://picsum.photos/id/104/400/450", height: 340 },
  { id: 4, image: "https://picsum.photos/id/106/400/320", height: 280 },
  { id: 5, image: "https://picsum.photos/id/108/400/480", height: 360 },
  { id: 6, image: "https://picsum.photos/id/110/400/360", height: 300 },
];

const Sundar = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Sidebar />
      <div className="ml-0 md:ml-[143px] text-white min-h-screen relative">
        <div className="absolute inset-0 z-0 opacity-50 pointer-events-none">
          <Squares direction="left" speed={0.5} squareSize={90} />
        </div>

        <div className="pt-[7%] md:pt-[3%] pl-[3%] pr-[3%] z-10 relative" id="Header">
          <Link to="/">
            <h1 className="text-3xl md:text-4xl font-bold text-white hover:text-gray-300 transition">
              SARITA ENTERPRISES
            </h1>
          </Link>
        </div>

        <header className="pt-[7%] md:pt-[3%] pl-[3%] pr-[3%] shadow-lg relative z-10">
          <h1 className="text-4xl font-bold text-left mb-4">Sundar Banwar</h1>
          <p className="text-left text-lg text-gray-300">
            Located in Andheri, Mumbai, Sundar Banwar showcases bespoke interior
            woodwork, modular cabinetry, and precision electrical installations.
          </p>
        </header>

        <section className="p-6 relative z-10">
          <h2 className="text-2xl font-semibold text-center mb-4">
            Project Gallery
          </h2>
          <Masonry data={sundarImages} />
        </section>

        <section className="p-6 bg-gray-900 relative z-10">
          <h2 className="text-2xl font-semibold text-center mb-4">
            Project Highlights
          </h2>
          <ul className="list-disc mx-auto max-w-4xl px-6 text-lg leading-relaxed text-gray-200">
            <li>Custom teakwood furniture and modular kitchen fittings.</li>
            <li>Concealed architectural lighting and smart electrical panels.</li>
            <li>Acoustic paneling and moisture-resistant surface finishes.</li>
            <li>Delivered on schedule in March 2020.</li>
          </ul>
        </section>

        <section className="p-6 text-center bg-gradient-to-r from-gray-800 to-blue-900 relative z-10">
          <h2 className="text-3xl font-semibold mb-4">Want to Know More?</h2>
          <p className="text-lg mb-4">
            Contact us today to discuss a similar interior or hardware project.
          </p>
          <button
            onClick={() => navigate("/#contact")}
            className="px-6 py-3 bg-blue-600 text-white font-bold rounded-md hover:bg-blue-700 transition"
          >
            Contact Us
          </button>
        </section>
      </div>
    </>
  );
};

export default Sundar;

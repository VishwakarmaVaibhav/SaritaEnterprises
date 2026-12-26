import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Masonry from "../component/Masonry";
import Sidebar from "../component/Sidebar";
import Squares from "../component/Square";

const greenValleyImages = [
  { id: 1, image: "https://picsum.photos/id/111/400/500", height: 380 },
  { id: 2, image: "https://picsum.photos/id/112/400/350", height: 300 },
  { id: 3, image: "https://picsum.photos/id/114/400/450", height: 340 },
  { id: 4, image: "https://picsum.photos/id/116/400/320", height: 280 },
  { id: 5, image: "https://picsum.photos/id/118/400/480", height: 360 },
  { id: 6, image: "https://picsum.photos/id/119/400/360", height: 300 },
];

const GreenValley = () => {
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
          <h1 className="text-4xl font-bold text-left mb-4">Green Valley</h1>
          <p className="text-left text-lg text-gray-300">
            Located in Malad, Mumbai, Green Valley features sustainable
            residential interiors, custom hardware fittings, and modern living
            spaces.
          </p>
        </header>

        <section className="p-6 relative z-10">
          <h2 className="text-2xl font-semibold text-center mb-4">
            Project Gallery
          </h2>
          <Masonry data={greenValleyImages} />
        </section>

        <section className="p-6 bg-gray-900 relative z-10">
          <h2 className="text-2xl font-semibold text-center mb-4">
            Project Highlights
          </h2>
          <ul className="list-disc mx-auto max-w-4xl px-6 text-lg leading-relaxed text-gray-200">
            <li>Eco-friendly laminates and low-VOC interior finishes.</li>
            <li>Heavy-duty architectural hardware and soft-close systems.</li>
            <li>Complete electrical wiring and energy-efficient LED setup.</li>
            <li>Completed in January 2019.</li>
          </ul>
        </section>

        <section className="p-6 text-center bg-gradient-to-r from-gray-800 to-blue-900 relative z-10">
          <h2 className="text-3xl font-semibold mb-4">Want to Know More?</h2>
          <p className="text-lg mb-4">
            Contact us today to book a consultation for your space.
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

export default GreenValley;

import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Masonry from "../component/Masonry";
import Sidebar from "../component/Sidebar";
import Squares from "../component/Square";

// Cloudinary Image Data
const cloudinaryImages = [
  { id: 1, image: "https://picsum.photos/id/10/200/300", height: 400 },
  { id: 2, image: "https://picsum.photos/id/14/200/300", height: 300 },
  { id: 3, image: "https://picsum.photos/id/15/200/300", height: 300 },
  { id: 4, image: "https://picsum.photos/id/16/200/300", height: 300 },
  { id: 5, image: "https://picsum.photos/id/17/200/300", height: 300 },
  { id: 6, image: "https://picsum.photos/id/19/200/300", height: 300 },
  { id: 7, image: "https://picsum.photos/id/37/200/300", height: 200 },
  { id: 8, image: "https://picsum.photos/id/39/200/300", height: 300 },
  { id: 9, image: "https://picsum.photos/id/85/200/300", height: 200 },
  { id: 10, image: "https://picsum.photos/id/103/200/300", height: 400 },
];

const Goyal = () => {
  const [images, setImages] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to top when component mounts
    setImages(cloudinaryImages);
  }, []);

  return (
    <>
      <Sidebar />
      <div className="ml-0 md:ml-[143px] text-white min-h-screen relative">
        {/* Background Animation */}
        <div className="absolute inset-0 z-0 opacity-50 pointer-events-none">
          <Squares direction="left" speed={0.5} squareSize={90} />
        </div>

        {/* Header Section */}
        <div className="pt-[7%] md:pt-[3%] pl-[3%] pr-[3%] z-10" id="Header">
          <Link to="/">
            <h1 className="text-3xl md:text-4xl font-bold text-white hover:text-gray-300 transition">
              SARITA ENTERPRISES
            </h1>
          </Link>
        </div>

        <header className="pt-[7%] md:pt-[3%] pl-[3%] pr-[3%] shadow-lg">
          <h1 className="text-4xl font-bold text-justify mb-4">
            Goyal Residency
          </h1>
          <p className="text-left text-lg">
            Located in the heart of Oshiwara, Goregaon, Goyal Residency is a
            premium residential project that redefines luxury living.
          </p>
        </header>

        {/* Image Gallery Section */}
        <section className="p-6">
          <h2 className="text-2xl font-semibold text-center mb-4">
            Explore Our Gallery
          </h2>
          {images.length > 0 ? <Masonry data={images} /> : <p>Loading images...</p>}
        </section>

        {/* Highlights Section */}
        <section className="p-6 bg-gray-900">
          <h2 className="text-2xl font-semibold text-center mb-4">
            Project Highlights
          </h2>
          <ul className="list-disc mx-auto max-w-4xl px-6 text-lg leading-relaxed">
            <li>Spacious apartments with modern amenities.</li>
            <li>Prime location with easy access to Goregaon railway station.</li>
            <li>Eco-friendly design and sustainable architecture.</li>
            <li>Beautifully landscaped gardens and recreational areas.</li>
            <li>24/7 security and power backup.</li>
          </ul>
        </section>

        {/* Call-to-Action Section */}
        <section className="p-6 text-center bg-gradient-to-r from-gray-800 to-blue-900">
          <h2 className="text-3xl font-semibold mb-4">Want to Know More?</h2>
          <p className="text-lg mb-4">
            Contact us today to book a site visit or get more information about
            Goyal Residency.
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

export default Goyal;

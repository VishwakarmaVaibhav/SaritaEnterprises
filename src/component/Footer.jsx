import React, { useRef } from "react";
import Magnet from "./Magnet";

const PartnersAndFooter = () => {
  const sliderRef = useRef(null);

  // Handle slider pause and resume
  const handlePause = () => {
    if (sliderRef.current) {
      sliderRef.current.style.animationPlayState = "paused";
    }
  };

  const handleResume = () => {
    if (sliderRef.current) {
      sliderRef.current.style.animationPlayState = "running";
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 bg-gray-100 pt-10">
      {/* Left Half: Partners and Products */}
      <div className="p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Partners We Have Worked With
        </h2>
        <div
          className="relative overflow-hidden h-24 mb-8"
          onMouseDown={handlePause}
          onMouseUp={handleResume}
          onTouchStart={handlePause}
          onTouchEnd={handleResume}
        >
          <div
            ref={sliderRef}
            className="absolute flex items-center space-x-8 animate-slide whitespace-nowrap"
            style={{
              animation: "slide 15s linear infinite",
            }}
          >
            <img
              src="http://onshoreconstruction.com/images/logo.jpg"
              alt="Partner 1"
              className="h-16 w-auto"
            />
            <img
              src="https://www.garnetid.com/images/favicon.png?v1"
              alt="Partner 2"
              className="h-16 w-auto"
            />
            <img
              src="https://www.airindia.com/content/dam/air-india/airindia-revamp/logos/AI_Logo_Red_New.svg" 
              alt="Partner 3"
              className="w-16 w-auto "
            />
            <img
              src="https://www.sudarshanskygarden.com/images/logo.png"
              alt="Partner 4"
              className="w-26 w-auto bg-black"
            />
            <img
              src="https://www.amicooutline.com/assets/img/amico_logo.png"
              alt="Partner 1 Repeat"
              className="h-16 w-auto"
            />
             <img
              src="http://onshoreconstruction.com/images/logo.jpg"
              alt="Partner 1"
              className="h-16 w-auto"
            />
            <img
              src="https://www.garnetid.com/images/favicon.png?v1"
              alt="Partner 2"
              className="h-16 w-auto"
            />
            <img
              src="https://www.airindia.com/content/dam/air-india/airindia-revamp/logos/AI_Logo_Red_New.svg" 
              alt="Partner 3"
              className="w-16 w-auto "
            />
            <img
              src="https://www.sudarshanskygarden.com/images/logo.png"
              alt="Partner 4"
              className="w-26 w-auto bg-black"
            />
            <img
              src="https://www.amicooutline.com/assets/img/amico_logo.png"
              alt="Partner 1 Repeat"
              className="h-16 w-auto"
            />
             <img
              src="http://onshoreconstruction.com/images/logo.jpg"
              alt="Partner 1"
              className="h-16 w-auto"
            />
            <img
              src="https://www.garnetid.com/images/favicon.png?v1"
              alt="Partner 2"
              className="h-16 w-auto"
            />
            <img
              src="https://www.airindia.com/content/dam/air-india/airindia-revamp/logos/AI_Logo_Red_New.svg" 
              alt="Partner 3"
              className="w-16 w-auto "
            />
            <img
              src="https://www.sudarshanskygarden.com/images/logo.png"
              alt="Partner 4"
              className="w-26 w-auto bg-black"
            />
            <img
              src="https://www.amicooutline.com/assets/img/amico_logo.png"
              alt="Partner 1 Repeat"
              className="h-16 w-auto"
            />
             <img
              src="http://onshoreconstruction.com/images/logo.jpg"
              alt="Partner 1"
              className="h-16 w-auto"
            />
            <img
              src="https://www.garnetid.com/images/favicon.png?v1"
              alt="Partner 2"
              className="h-16 w-auto"
            />
            <img
              src="https://www.airindia.com/content/dam/air-india/airindia-revamp/logos/AI_Logo_Red_New.svg" 
              alt="Partner 3"
              className="w-16 w-auto "
            />
            <img
              src="https://www.sudarshanskygarden.com/images/logo.png"
              alt="Partner 4"
              className="w-26 w-auto bg-black"
            />
            <img
              src="https://www.amicooutline.com/assets/img/amico_logo.png"
              alt="Partner 1 Repeat"
              className="h-16 w-auto"
            />
             <img
              src="http://onshoreconstruction.com/images/logo.jpg"
              alt="Partner 1"
              className="h-16 w-auto"
            />
            <img
              src="https://www.garnetid.com/images/favicon.png?v1"
              alt="Partner 2"
              className="h-16 w-auto"
            />
            <img
              src="https://www.airindia.com/content/dam/air-india/airindia-revamp/logos/AI_Logo_Red_New.svg" 
              alt="Partner 3"
              className="w-16 w-auto "
            />
            <img
              src="https://www.sudarshanskygarden.com/images/logo.png"
              alt="Partner 4"
              className="w-26 w-auto bg-black"
            />
            <img
              src="https://st4.depositphotos.com/20523700/25945/i/450/depositphotos_259457234-stock-photo-illustration-speed-limit-50-icon.jpg"
              alt="Partner 1 Repeat"
              className="h-16 w-auto"
            />
            
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Products We Sell
        </h2>
        <div
          className="relative overflow-hidden h-24 mb-8"
          onMouseDown={handlePause}
          onMouseUp={handleResume}
          onTouchStart={handlePause}
          onTouchEnd={handleResume}
        >
          <div
            ref={sliderRef}
            className="absolute flex items-center space-x-8 animate-slide whitespace-nowrap"
            style={{
              animation: "slide 15s linear infinite",
            }}
          >
            <img
              src="https://gw-assets.assaabloy.com/is/image/assaabloy/ENOX%20logo%20PNG?wid=1078&hei=579&fmt=png-alpha"
              alt="Partner 1"
              className="h-16 w-auto"
            />
            <img
              src="https://play-lh.googleusercontent.com/U_-GFongZZOybW8DiK7y9YDQpqs9JNiQHrBzyx8YyrUgg5v8bpI5hjmk-yBbxdBUhds=w600-h300-pc0xffffff-pd"
              alt="Partner 2"
              className="h-16 w-auto"
            />
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJouRmPT0yU3pRYNXNY1tl0f-k4JwPqSllSw&s"
              alt="Partner 3"
              className="h-16 w-auto"
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/3/36/Prince_Pipes_and_Fitting_Limited_Logo.jpg"
              alt="Partner 4"
              className="h-16 w-auto"
            />
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStpDHgtB3U8UQZCNoNWUH9ufRNEnJHb8dqJ7x9pvXFsPyxTTaRt2ey7zpj7LAETfLFFlc&usqp=CAU"
              alt="Partner 1 Repeat"
              className="h-16 w-auto"
            />
            <img
              src="https://mithilasmita.com/wp-content/uploads/2018/11/asian-paints-logo-design-india-PNG-Transparent-Images.png"
              alt="Partner 2 Repeat"
              className="h-16 w-auto"
            />
              <img
              src="https://gw-assets.assaabloy.com/is/image/assaabloy/ENOX%20logo%20PNG?wid=1078&hei=579&fmt=png-alpha"
              alt="Partner 1"
              className="h-16 w-auto"
            />
            <img
              src="https://play-lh.googleusercontent.com/U_-GFongZZOybW8DiK7y9YDQpqs9JNiQHrBzyx8YyrUgg5v8bpI5hjmk-yBbxdBUhds=w600-h300-pc0xffffff-pd"
              alt="Partner 2"
              className="h-16 w-auto"
            />
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJouRmPT0yU3pRYNXNY1tl0f-k4JwPqSllSw&s"
              alt="Partner 3"
              className="h-16 w-auto"
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/3/36/Prince_Pipes_and_Fitting_Limited_Logo.jpg"
              alt="Partner 4"
              className="h-16 w-auto"
            />
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStpDHgtB3U8UQZCNoNWUH9ufRNEnJHb8dqJ7x9pvXFsPyxTTaRt2ey7zpj7LAETfLFFlc&usqp=CAU"
              alt="Partner 1 Repeat"
              className="h-16 w-auto"
            />
            <img
              src="https://mithilasmita.com/wp-content/uploads/2018/11/asian-paints-logo-design-india-PNG-Transparent-Images.png"
              alt="Partner 2 Repeat"
              className="h-16 w-auto"
            />
              <img
              src="https://gw-assets.assaabloy.com/is/image/assaabloy/ENOX%20logo%20PNG?wid=1078&hei=579&fmt=png-alpha"
              alt="Partner 1"
              className="h-16 w-auto"
            />
            <img
              src="https://play-lh.googleusercontent.com/U_-GFongZZOybW8DiK7y9YDQpqs9JNiQHrBzyx8YyrUgg5v8bpI5hjmk-yBbxdBUhds=w600-h300-pc0xffffff-pd"
              alt="Partner 2"
              className="h-16 w-auto"
            />
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJouRmPT0yU3pRYNXNY1tl0f-k4JwPqSllSw&s"
              alt="Partner 3"
              className="h-16 w-auto"
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/3/36/Prince_Pipes_and_Fitting_Limited_Logo.jpg"
              alt="Partner 4"
              className="h-16 w-auto"
            />
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStpDHgtB3U8UQZCNoNWUH9ufRNEnJHb8dqJ7x9pvXFsPyxTTaRt2ey7zpj7LAETfLFFlc&usqp=CAU"
              alt="Partner 1 Repeat"
              className="h-16 w-auto"
            />
            <img
              src="https://mithilasmita.com/wp-content/uploads/2018/11/asian-paints-logo-design-india-PNG-Transparent-Images.png"
              alt="Partner 2 Repeat"
              className="h-16 w-auto"
            />
            
              <img
              src="https://gw-assets.assaabloy.com/is/image/assaabloy/ENOX%20logo%20PNG?wid=1078&hei=579&fmt=png-alpha"
              alt="Partner 1"
              className="h-16 w-auto"
            />
            <img
              src="https://play-lh.googleusercontent.com/U_-GFongZZOybW8DiK7y9YDQpqs9JNiQHrBzyx8YyrUgg5v8bpI5hjmk-yBbxdBUhds=w600-h300-pc0xffffff-pd"
              alt="Partner 2"
              className="h-16 w-auto"
            />
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJouRmPT0yU3pRYNXNY1tl0f-k4JwPqSllSw&s"
              alt="Partner 3"
              className="h-16 w-auto"
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/3/36/Prince_Pipes_and_Fitting_Limited_Logo.jpg"
              alt="Partner 4"
              className="h-16 w-auto"
            />
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStpDHgtB3U8UQZCNoNWUH9ufRNEnJHb8dqJ7x9pvXFsPyxTTaRt2ey7zpj7LAETfLFFlc&usqp=CAU"
              alt="Partner 1 Repeat"
              className="h-16 w-auto"
            />
            <img
              src="https://mithilasmita.com/wp-content/uploads/2018/11/asian-paints-logo-design-india-PNG-Transparent-Images.png"
              alt="Partner 2 Repeat"
              className="h-16 w-auto"
            />
          </div>
          </div>
      </div>

      {/* Right Half: Footer */}
      <div className="bg-gray-800 text-white p-8 rounded-tl-xl ">
        <h2 className="text-2xl font-bold mb-6">Quick Links</h2>
        <ul className="mb-8 space-y-2">
        
          <li>
          <Magnet padding={2} disabled={false} >
            <a href="#video" className="text-gray-300 hover:text-white">
              Home
            </a>
            </Magnet>
          </li>
          <li>
          <Magnet padding={2} disabled={false} >
            <a href="#services" className="text-gray-300 hover:text-white">
              Services
            </a>
            </Magnet>
          </li>
          <li>
          <Magnet padding={2} disabled={false} >
            <a href="#about" className="text-gray-300 hover:text-white">
              About Us
            </a>
            </Magnet>
          </li>
          <li>
          <Magnet padding={2} disabled={false} >
            <a href="#contact" className="text-gray-300 hover:text-white">
              Contact Us
            </a>
            </Magnet>
          </li>
        </ul>

        <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
        <p className="text-gray-300 mb-2">Mira road, Thane, Maharashtra</p>
        <p className="text-gray-300 mb-2">Email: saritaenterprises13@gmail.com</p>
        <p className="text-gray-300 mb-8">Phone: +91 9321198514</p>
        <Magnet padding={2} disabled={false} >
        <button
          onClick={handleBackToTop}
          className="py-2 px-4 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          Back to Top
        </button>
        </Magnet>
      </div>
    </section>
  );
};

export default PartnersAndFooter;

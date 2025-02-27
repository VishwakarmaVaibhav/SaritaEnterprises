import React, { useState, useEffect, useRef } from 'react';
import Button from '../component/Button';
import Scroll from '../component/Scroll';
import Project from '../component/Project';
import Footer from '../component/Footer';
import ProgressBar from '../component/Progressbar';
import Squares from '../component/Square';
import SpotlightCard from '../component/Spotcard';
import Magnet from '../component/Magnet';
import Contact from './Contact';
import BlurText from "../component/BlurText";
import Sidebar from '../component/Sidebar';
import ServicesSection from '../component/Services';

function SidebarLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  const handleAnimationComplete = () => {
    console.log('Animation completed!');
  };

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="flex">
      <ProgressBar />
      <div className="absolute inset-0 z-[0]">
        <Squares direction="left" speed={0.5} squareSize={90} />
      </div>

      <Sidebar />

      {/* Main Content */}
      <div className={`ml-0 md:ml-[143px] transition-all duration-300`}>
        <div id="video" className="relative">
          <video muted loop autoPlay playsInline className="h-screen w-full object-cover">
            <source src="https://videos.pexels.com/video-files/4505482/4505482-uhd_2732_1440_25fps.mp4" type="video/mp4" />
            <img src="/path-to-fallback.jpg" alt="Video not supported" />
          </video>

          <div id="Herosection" className="absolute inset-0 flex">
            <div className="pt-[7%] md:pt-[3%] pl-[3%] pr-[3%]" id="Header">
             <a href="#video">
                <h1 className="text-2xl md:text-4xl font-bold text-white">SARITA ENTERPRISES</h1>
                </a>
            </div>

           

            <div className="absolute bottom-2 w-full flex justify-between p-[3%]">
              <Magnet padding={10}><Scroll /></Magnet>
              <Magnet padding={10}><Button /></Magnet>
            </div>
          </div>
        </div>

        {/* About Us Section */}
        <section id="about" className="h-screen flex items-start text-4xl text-white p-8 md:p-20 mx-auto md:text-left">
          <BlurText
            text="Sarita Enterprises is dedicated to providing top-notch interior and hardware solutions. Our journey, milestones, and values define us as a trusted partner for all your needs."
            delay={150}
            animateBy="words"
            direction="top"
            onAnimationComplete={handleAnimationComplete}
            className="text-5xl text-justify mb-8"
          />
        </section>

       

        {/* Services Section */}
      <ServicesSection />


         {/* Projects Section */}
         <section id="project" className="h-screen relative bg-white flex flex-col justify-center items-center">
  <h1 className="text-2xl md:text-4xl font-bold text-black text-center mb-6">
    OUR PROJECTS
  </h1>
  <div className="h-[70%] md:h-[75vh] w-full flex justify-center items-center overflow-y-auto">
    <div className="w-full flex justify-center items-center flex-wrap gap-5">
      <Project />
    </div>
  </div>
</section>


        {/* Contact Us */}
        <section id="Contact">
          <Contact />
        </section>

        {/* Footer */}
        <section className="bg-white relative">
          <Footer />
        </section>
      </div>
    </div>
  );
}

export default SidebarLayout;

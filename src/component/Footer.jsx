import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#141210] text-[#D4C9BC] border-t border-[#2A241E]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#2A241E]">
          {/* Brand */}
          <div className="lg:col-span-4">
            <h3
              className="text-2xl font-semibold tracking-[0.12em] text-[#F6F2EB] mb-3"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              SARITA ENTERPRISES
            </h3>
            <p className="text-sm text-[#A89B8C] leading-relaxed max-w-sm mb-5">
              25+ years of carpentry, custom furniture, and turnkey interior
              execution across Mumbai &amp; Thane — backed by our electric and
              hardware store in Mira Road.
            </p>
            <a
              href="/SARITA-ENTERPRISES-PORTFOLIO.pdf"
              download="Sarita-Enterprises-Portfolio.pdf"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-semibold text-[#C89B6E] hover:text-[#F6F2EB] transition"
            >
              Download Portfolio PDF
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#F6F2EB] font-semibold mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="/#about" className="hover:text-[#C89B6E] transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="/#projects" className="hover:text-[#C89B6E] transition">
                  Projects
                </a>
              </li>
              <li>
                <a href="/#calculator" className="hover:text-[#C89B6E] transition">
                  Budget Calculator
                </a>
              </li>
              <li>
                <a href="/#hardware" className="hover:text-[#C89B6E] transition">
                  Hardware Store
                </a>
              </li>
              <li>
                <a href="/#contact" className="hover:text-[#C89B6E] transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#F6F2EB] font-semibold mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm text-[#A89B8C]">
              <li>Custom Woodwork &amp; Wardrobes</li>
              <li>Modular Kitchens &amp; Veneer</li>
              <li>Turnkey Home &amp; Office Interiors</li>
              <li>Hospitality &amp; Commercial Fit-outs</li>
              <li>Architectural Hardware &amp; Electricals</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#F6F2EB] font-semibold mb-4">
              Store &amp; Office
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C89B6E] shrink-0 mt-0.5" />
                <span>Mira Road, Thane, Maharashtra</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C89B6E] shrink-0" />
                <span>
                  <a href="tel:9820622287" className="hover:text-[#C89B6E]">
                    +91 98206 22287
                  </a>{" "}
                  /{" "}
                  <a href="tel:7977720731" className="hover:text-[#C89B6E]">
                    79777 20731
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C89B6E] shrink-0" />
                <a
                  href="mailto:saritaenterprises7@gmail.com"
                  className="hover:text-[#C89B6E] break-all"
                >
                  saritaenterprises7@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://maps.app.goo.gl/JJab1cnMCcJhzHYEA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.16em] text-[#C89B6E] hover:text-[#F6F2EB] transition pt-1"
                >
                  Google Maps Profile <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8C7E70]">
          <p>© {new Date().getFullYear()} Sarita Enterprises. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/terms" className="hover:text-[#C89B6E] transition">
              Terms &amp; Conditions
            </Link>
            <Link to="/privacy" className="hover:text-[#C89B6E] transition">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

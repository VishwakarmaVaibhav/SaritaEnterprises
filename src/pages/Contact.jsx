import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Phone, Mail, MapPin, Hammer } from "lucide-react";
import ThreePlyScene from "../component/ThreePlyScene";
import WoodFrame from "../component/WoodFrame";

gsap.registerPlugin(ScrollTrigger);

const RECAPTCHA_SITE_KEY =
  import.meta.env.VITE_RECAPTCHA_SITE_KEY ||
  "6LdB_lEuAAAAAGYaLFRHl3ubtcG612bfe9pH3o-B";

const Contact = ({ prefillMessage = "" }) => {
  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefillMessage) {
      setData((prev) => ({ ...prev, message: prefillMessage }));
    }
  }, [prefillMessage]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      // 1. Wooden board slides in to frame the form
      tl.fromTo(
        ".gsap-wood-board",
        { x: 60, opacity: 0, scale: 0.96 },
        { x: 0, opacity: 1, scale: 1, duration: 0.65, ease: "power3.out" }
      );

      // 2. Hammer swings down as each field is nailed into place
      tl.fromTo(
        ".gsap-hammer-icon",
        { rotation: -45, scale: 0.8, opacity: 0 },
        {
          rotation: 0,
          scale: 1,
          opacity: 1,
          duration: 0.35,
          ease: "back.out(2)",
        },
        "-=0.2"
      )
        .to(".gsap-hammer-icon", {
          rotation: -38,
          duration: 0.14,
          repeat: 3,
          yoyo: true,
          ease: "power2.inOut",
        })
        .fromTo(
          ".gsap-form-field",
          { y: -22, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.45,
            stagger: 0.14,
            ease: "back.out(1.6)",
          },
          "<"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    if (RECAPTCHA_SITE_KEY && window.grecaptcha && window.grecaptcha.execute) {
      try {
        await new Promise((resolve) => window.grecaptcha.ready(resolve));
        await window.grecaptcha.execute(RECAPTCHA_SITE_KEY, { action: "submit" });
      } catch (err) {
        console.warn("reCAPTCHA check skipped:", err);
      }
    }

    const payload = [
      [data.name, data.email, data.phone, data.message, new Date().toLocaleString()],
    ];

    try {
      const response = await fetch(
        "https://v1.nocodeapi.com/vaibhavhascode/google_sheets/izxEVXZYQpDoFXQH?tabId=enquiry",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setData({ name: "", email: "", phone: "", message: "" });
      setStatus("success");
    } catch (err) {
      console.error("Error submitting the form:", err.message);
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-20 bg-[#FAF7F2] text-[#141210] border-t border-gray-200 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-5">
          <p className="text-xs uppercase tracking-[0.25em] text-[#9A6B3A] font-semibold mb-3">
            Contact Us
          </p>
          <h2
            className="text-4xl sm:text-5xl font-semibold text-[#141210] mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Start Your Project
          </h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            Need carpentry work, a full turnkey interior, or hardware supplies?
            Send us a message or call directly.
          </p>

          <div className="space-y-4 text-sm text-[#3A332C]">
            <p className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#9A6B3A]" />
              <span>
                Store contact numbers are shown immediately after submitting the
                enquiry form.
              </span>
            </p>
            <p className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#9A6B3A]" />
              <a
                href="mailto:saritaenterprises7@gmail.com"
                className="hover:text-[#9A6B3A] font-medium"
              >
                saritaenterprises7@gmail.com
              </a>
            </p>
            <p className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-[#9A6B3A]" />
              <span>Mira Road, Thane, Maharashtra</span>
            </p>
          </div>

          <div className="mt-6">
            <ThreePlyScene triggerId="#contact" />
          </div>
        </div>

        {/* Traditional Wooden Framed Form with Hammer Assembly */}
        <div className="md:col-span-7 gsap-wood-board">
          <WoodFrame>
            <form
              onSubmit={handleSubmit}
              className="bg-[#FFFDF9] p-6 sm:p-8 space-y-5 relative"
            >
            <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-2">
              <span className="text-xs uppercase tracking-[0.2em] text-[#9A6B3A] font-semibold">
                Project Enquiry
              </span>
              <div className="gsap-hammer-icon inline-flex items-center gap-1.5 text-[#7B4F2B] origin-bottom-right">
                <Hammer className="w-5 h-5" />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div className="gsap-form-field">
                <label
                  htmlFor="name"
                  className="block text-xs uppercase tracking-[0.15em] text-[#4A423A] font-semibold mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={data.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#D8CBB8] text-[#141210] text-sm focus:outline-none focus:border-[#9A6B3A]"
                />
              </div>

              <div className="gsap-form-field">
                <label
                  htmlFor="phone"
                  className="block text-xs uppercase tracking-[0.15em] text-[#4A423A] font-semibold mb-2"
                >
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={data.phone}
                  onChange={handleChange}
                  placeholder="Phone number"
                  className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#D8CBB8] text-[#141210] text-sm focus:outline-none focus:border-[#9A6B3A]"
                />
              </div>
            </div>

            <div className="gsap-form-field">
              <label
                htmlFor="email"
                className="block text-xs uppercase tracking-[0.15em] text-[#4A423A] font-semibold mb-2"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={data.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#D8CBB8] text-[#141210] text-sm focus:outline-none focus:border-[#9A6B3A]"
              />
            </div>

            <div className="gsap-form-field">
              <label
                htmlFor="message"
                className="block text-xs uppercase tracking-[0.15em] text-[#4A423A] font-semibold mb-2"
              >
                Project Details
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                required
                value={data.message}
                onChange={handleChange}
                placeholder="Tell us about your home, office, or hardware requirement..."
                className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#D8CBB8] text-[#141210] text-sm focus:outline-none focus:border-[#9A6B3A]"
              />
            </div>

            <div className="gsap-form-field space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-7 py-3 bg-[#141210] hover:bg-[#9A6B3A] text-[#F6F2EB] text-xs uppercase tracking-[0.2em] font-semibold transition disabled:opacity-60"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>

                {status === "success" && (
                  <div className="text-sm text-green-800 bg-green-50 border border-green-200 px-4 py-3">
                    <p className="font-semibold">
                      Thank you! We will get back to you soon.
                    </p>
                    <p className="mt-1 text-xs text-green-900">
                      Store Contact:{" "}
                      <a href="tel:9321198514" className="font-bold underline">
                        93211 98514
                      </a>{" "}
                      /{" "}
                      <a href="tel:9152251247" className="font-bold underline">
                        91522 51247
                      </a>
                    </p>
                  </div>
                )}
                {status === "error" && (
                  <span className="text-sm text-red-700 font-medium">
                    Could not send. Please call us directly.
                  </span>
                )}
              </div>

              <p className="text-[11px] text-gray-500 leading-relaxed">
                This site is protected by reCAPTCHA and the Google{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-[#9A6B3A]"
                >
                  Privacy Policy
                </a>{" "}
                and{" "}
                <a
                  href="https://policies.google.com/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-[#9A6B3A]"
                >
                  Terms of Service
                </a>{" "}
                apply.
              </p>
            </div>
          </form>
          </WoodFrame>
        </div>
      </div>
    </section>
  );
};

export default Contact;

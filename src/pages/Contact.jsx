import React, { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";

const Contact = ({ prefillMessage = "" }) => {
  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  React.useEffect(() => {
    if (prefillMessage) {
      setData((prev) => ({ ...prev, message: prefillMessage }));
    }
  }, [prefillMessage]);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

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
    <section id="contact" className="py-20 bg-[#FAF7F2] text-[#141210] border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid md:grid-cols-12 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="md:col-span-5"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-[#9A6B3A] font-semibold mb-3">
            Contact Us
          </p>
          <h2
            className="text-4xl sm:text-5xl font-semibold text-[#141210] mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Start Your Project
          </h2>
          <p className="text-[#4A423A] leading-relaxed mb-8">
            Need carpentry work, a full turnkey interior, or hardware supplies?
            Send us a message or call directly.
          </p>

          <div className="space-y-4 text-sm text-[#3A332C]">
            <p className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#9A6B3A]" />
              <a href="tel:9820622287" className="hover:text-[#9A6B3A] font-medium">
                +91 98206 22287
              </a>
              <span>/</span>
              <a href="tel:7977720731" className="hover:text-[#9A6B3A] font-medium">
                +91 79777 20731
              </a>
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
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="md:col-span-7 bg-[#FFFDF9] border border-[#DDD4C7] p-6 sm:p-8 space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className="block text-xs uppercase tracking-[0.15em] text-[#4A423A] font-semibold mb-2">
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
                className="w-full px-4 py-3 bg-[#F6F2EB] border border-[#DDD4C7] text-[#141210] text-sm focus:outline-none focus:border-[#9A6B3A]"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-xs uppercase tracking-[0.15em] text-[#4A423A] font-semibold mb-2">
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
                className="w-full px-4 py-3 bg-[#F6F2EB] border border-[#DDD4C7] text-[#141210] text-sm focus:outline-none focus:border-[#9A6B3A]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block text-xs uppercase tracking-[0.15em] text-[#4A423A] font-semibold mb-2">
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
              className="w-full px-4 py-3 bg-[#F6F2EB] border border-[#DDD4C7] text-[#141210] text-sm focus:outline-none focus:border-[#9A6B3A]"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-xs uppercase tracking-[0.15em] text-[#4A423A] font-semibold mb-2">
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
              className="w-full px-4 py-3 bg-[#F6F2EB] border border-[#DDD4C7] text-[#141210] text-sm focus:outline-none focus:border-[#9A6B3A]"
            />
          </div>

          <div className="flex items-center justify-between gap-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-7 py-3 bg-[#141210] hover:bg-[#9A6B3A] text-[#F6F2EB] text-xs uppercase tracking-[0.2em] font-semibold transition disabled:opacity-60"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>

            {status === "success" && (
              <span className="text-sm text-green-700 font-medium">
                Thank you. We will get back to you soon.
              </span>
            )}
            {status === "error" && (
              <span className="text-sm text-red-700 font-medium">
                Could not send. Please call us directly.
              </span>
            )}
          </div>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;

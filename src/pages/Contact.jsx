import React, { useState } from "react";
import BlurText from "../component/BlurText";

const Contact = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitted(true);

    const payload = [
      [data.name, data.email, data.phone, data.message, new Date().toLocaleString()],
    ];

    console.log("Payload being sent:", payload);

    try {
      const response = await fetch(
        "https://v1.nocodeapi.com/vaibhavhascode/google_sheets/izxEVXZYQpDoFXQH?tabId=enquiry",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      

      const result = await response.text();
      if (!response.ok) {
        console.error("Server responded with error:", result);
        throw new Error(`HTTP ${response.status}: ${result}`);
      }

      console.log("Form submitted successfully:", result);

      setData({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      console.error("Error submitting the form:", err.message);
      alert("Failed to submit the form. Please check the console for more details.");
    } finally {
      setIsSubmitted(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 w-full max-w-screen-lg">
        {/* Left Content */}
        <div className="flex flex-col justify-center items-center md:items-start">
          <h1 className="text-white text-4xl font-bold mb-6 text-center md:text-center">
            <BlurText
              text="Contact Us & Get a Quote"
              delay={150}
              animateBy="words"
              direction="top"
              className="text-4xl mb-8"
            />
          </h1>
          <p className="text-white text-lg items-center text-center md:text-center relative">
            Reach out to us for your home contracting needs.
          </p>
        </div>

        {/* Form Section */}
        <div className="shadow-lg bg-gray-100 rounded-lg p-8 flex relative flex-col justify-center">
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="name" className="block text-black font-semibold mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your full name"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
                value={data.name}
                onChange={handleChange}
              />
            </div>

            <div className="mb-4">
              <label htmlFor="email" className="block text-black font-semibold mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
                value={data.email}
                onChange={handleChange}
              />
            </div>

            <div className="mb-4">
              <label htmlFor="phone" className="block text-black font-semibold mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="Enter your phone number"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
                value={data.phone}
                onChange={handleChange}
              />
            </div>

            <div className="mb-4">
              <label htmlFor="message" className="block text-black font-semibold mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="Describe your requirements"
                className="w-full px-4 py-2 border text-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 h-32 resize-none"
                required
                value={data.message}
                onChange={handleChange}
              ></textarea>
            </div>

            <button
              type="submit"
              className={`w-full py-2 px-4 rounded-md font-bold ${
                isSubmitted
                  ? "bg-green-500 text-white"
                  : "bg-blue-500 text-white hover:bg-blue-600"
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              disabled={isSubmitted}
            >
              {isSubmitted ? "Submitting..." : "Submit"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;

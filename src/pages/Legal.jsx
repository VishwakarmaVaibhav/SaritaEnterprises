import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import TopNavbar from "../component/TopNavbar";
import Footer from "../component/Footer";

const Legal = ({ type = "terms" }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [type]);

  const isTerms = type === "terms";

  return (
    <div className="min-h-screen bg-white text-[#141210]">
      <TopNavbar />

      <main className="max-w-4xl mx-auto px-6 lg:px-10 pt-28 pb-20">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-gray-500 hover:text-[#9A6B3A] font-semibold mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <h1
          className="text-4xl sm:text-5xl font-semibold text-[#141210] mb-3"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {isTerms ? "Terms & Conditions" : "Privacy Policy"}
        </h1>
        <p className="text-xs uppercase tracking-[0.16em] text-gray-500 mb-10">
          Sarita Enterprises • Mira Road, Thane, Maharashtra
        </p>

        {isTerms ? (
          <div className="space-y-6 text-gray-700 leading-relaxed text-sm sm:text-base">
            <section>
              <h2 className="text-lg font-semibold text-[#141210] mb-2">
                1. Scope of Services &amp; Estimates
              </h2>
              <p>
                Sarita Enterprises provides carpentry, custom woodwork, turnkey
                interior contracting, and retail/contractor hardware &amp;
                electrical supplies. Any figures shown in the online Sq. Ft.
                Budget Calculator are approximate estimates for planning only.
                Final project pricing is confirmed after an on-site measurement,
                material selection, and written quotation.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-[#141210] mb-2">
                2. Materials, Hardware &amp; Workmanship
              </h2>
              <p>
                All plywood, veneers, laminates, adhesives, and architectural
                hardware are supplied as agreed in the approved quotation.
                Manufacturer warranties apply to branded hardware and electrical
                products sold through Sarita Electric &amp; Hardware Store.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-[#141210] mb-2">
                3. Project Timelines &amp; Payments
              </h2>
              <p>
                Execution timelines depend on site readiness, society
                permissions, and material approvals. Payment milestones are
                defined in the project work order prior to commencement.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-[#141210] mb-2">
                4. Portfolio &amp; Intellectual Property
              </h2>
              <p>
                All project photographs, descriptions, and branding displayed on
                this website belong to Sarita Enterprises and its respective
                execution partners and may not be reproduced without permission.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-[#141210] mb-2">
                5. Contact
              </h2>
              <p>
                For questions regarding these terms, please submit an enquiry via
                our{" "}
                <a href="/#contact" className="text-[#9A6B3A] underline">
                  Contact Form
                </a>{" "}
                or email{" "}
                <a
                  href="mailto:saritaenterprises7@gmail.com"
                  className="text-[#9A6B3A] underline"
                >
                  saritaenterprises7@gmail.com
                </a>
                .
              </p>
            </section>
          </div>
        ) : (
          <div className="space-y-6 text-gray-700 leading-relaxed text-sm sm:text-base">
            <section>
              <h2 className="text-lg font-semibold text-[#141210] mb-2">
                1. Information We Collect
              </h2>
              <p>
                When you submit the Contact or Budget Enquiry form, we collect
                your name, phone number, email address, and project details
                solely to respond to your enquiry and prepare a quotation.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-[#141210] mb-2">
                2. Analytics &amp; Spam Protection
              </h2>
              <p>
                This website uses Google Analytics to understand visitor traffic
                and Google reCAPTCHA to protect enquiry forms from automated
                spam. We do not sell or rent your personal contact information
                to third parties.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-[#141210] mb-2">
                3. Data Requests
              </h2>
              <p>
                To update or delete your submitted enquiry details, email{" "}
                <a
                  href="mailto:saritaenterprises7@gmail.com"
                  className="text-[#9A6B3A] underline"
                >
                  saritaenterprises7@gmail.com
                </a>
                .
              </p>
            </section>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Legal;

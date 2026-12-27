import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, ArrowRight } from "lucide-react";

const PROPERTY_RATES = {
  Apartment: { base: 1150, label: "Home / Flat" },
  Bungalow: { base: 1450, label: "Bungalow / Villa" },
  Office: { base: 1300, label: "Corporate Office" },
};

const TIER_MULTIPLIER = {
  Standard: 1.0,
  Premium: 1.35,
  Luxury: 1.75,
};

const SCOPES = [
  { id: "woodwork", label: "Custom Woodwork & Wardrobes", add: 220 },
  { id: "kitchen", label: "Modular Kitchen", add: 180 },
  { id: "ceiling", label: "False Ceiling & Lights", add: 130 },
  { id: "hardware", label: "Hardware & Locks", add: 90 },
];

const formatINR = (amount) => {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  }
  return `₹${(amount / 100000).toFixed(2)} L`;
};

const BudgetCalculator = ({ onSelectEstimate }) => {
  const [propertyType, setPropertyType] = useState("Apartment");
  const [sqft, setSqft] = useState(1200);
  const [tier, setTier] = useState("Premium");
  const [selectedScopes, setSelectedScopes] = useState(["woodwork", "kitchen"]);

  const toggleScope = (id) => {
    setSelectedScopes((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const baseRate = PROPERTY_RATES[propertyType].base;
  const scopeAdd = SCOPES.reduce(
    (sum, s) => (selectedScopes.includes(s.id) ? sum + s.add : sum),
    0
  );
  const ratePerSqft = (baseRate + scopeAdd) * TIER_MULTIPLIER[tier];
  const minBudget = Math.round(sqft * ratePerSqft * 0.92);
  const maxBudget = Math.round(sqft * ratePerSqft * 1.12);
  const weeks = Math.max(4, Math.round(sqft / 220));

  const handleGetQuote = () => {
    const scopeNames = SCOPES.filter((s) => selectedScopes.includes(s.id))
      .map((s) => s.label)
      .join(", ");
    const summary = `Estimate Request: ${PROPERTY_RATES[propertyType].label}, ${sqft} sq. ft., ${tier} finish (${scopeNames || "Full Interior"}). Estimated range: ${formatINR(minBudget)} - ${formatINR(maxBudget)}.`;
    if (onSelectEstimate) {
      onSelectEstimate(summary);
    }
    const el = document.getElementById("contact");
    if (el) {
      if (window.__lenis) {
        window.__lenis.scrollTo(el, { offset: -56, duration: 1.2 });
      } else {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="calculator"
      className="py-10 md:py-16 bg-[#FAF7F2] text-[#141210] border-t border-gray-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-5 md:mb-8"
        >
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#9A6B3A] font-semibold mb-1 inline-flex items-center gap-2">
            <Calculator className="w-3.5 h-3.5" />
            Interior Budget Calculator
          </p>
          <h2
            className="text-2xl sm:text-4xl font-semibold text-[#141210]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Calculate Your House or Office Cost
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-5 md:gap-8 items-start">
          {/* Controls */}
          <div className="lg:col-span-7 bg-white border border-gray-200 shadow-sm p-4 sm:p-7 space-y-4 sm:space-y-6">
            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-gray-500 font-semibold mb-2">
                Property Type
              </label>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {Object.entries(PROPERTY_RATES).map(([key, val]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setPropertyType(key)}
                    className={`py-2 px-2 sm:px-3 text-xs sm:text-sm font-medium border transition ${
                      propertyType === key
                        ? "bg-[#141210] text-white border-[#141210]"
                        : "bg-[#FAF7F2] text-gray-700 border-gray-200 hover:border-[#9A6B3A]"
                    }`}
                  >
                    {val.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[11px] uppercase tracking-[0.16em] text-gray-500 font-semibold">
                  Area (Sq. Ft.)
                </label>
                <span className="text-base sm:text-lg font-semibold text-[#9A6B3A]">
                  {sqft.toLocaleString()} sq. ft.
                </span>
              </div>
              <input
                type="range"
                min="400"
                max="10000"
                step="50"
                value={sqft}
                onChange={(e) => setSqft(Number(e.target.value))}
                className="w-full accent-[#9A6B3A] cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-gray-500 font-semibold mb-2">
                Finish Quality
              </label>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {Object.keys(TIER_MULTIPLIER).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTier(t)}
                    className={`py-2 px-2 sm:px-3 text-xs sm:text-sm font-medium border transition ${
                      tier === t
                        ? "bg-[#141210] text-white border-[#141210]"
                        : "bg-[#FAF7F2] text-gray-700 border-gray-200 hover:border-[#9A6B3A]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-gray-500 font-semibold mb-2">
                Work Included
              </label>
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                {SCOPES.map((s) => {
                  const active = selectedScopes.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => toggleScope(s.id)}
                      className={`text-left px-3 py-2 text-xs sm:text-sm border transition ${
                        active
                          ? "bg-[#FAF7F2] border-[#9A6B3A] text-[#141210] font-medium"
                          : "bg-white border-gray-200 text-gray-500 hover:border-gray-300"
                      }`}
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Output */}
          <div className="lg:col-span-5 bg-white border border-[#D8CBB8] shadow-sm p-4 sm:p-7 flex flex-col justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-gray-500 font-semibold mb-1">
                Estimated Total Cost
              </p>
              <div
                className="text-3xl sm:text-5xl font-semibold text-[#9A6B3A] mb-1.5"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {formatINR(minBudget)} – {formatINR(maxBudget)}
              </div>
              <p className="text-xs sm:text-sm text-gray-600 mb-4">
                Approx. ₹{Math.round(ratePerSqft).toLocaleString()} / sq. ft. •{" "}
                {weeks}–{weeks + 3} weeks timeline
              </p>

              <div className="border-t border-gray-200 pt-3.5 space-y-2 text-xs sm:text-sm text-gray-700">
                <div className="flex justify-between">
                  <span className="text-gray-500">Property</span>
                  <span className="font-medium text-[#141210]">
                    {PROPERTY_RATES[propertyType].label}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Area</span>
                  <span className="font-medium text-[#141210]">
                    {sqft.toLocaleString()} sq. ft.
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Finish</span>
                  <span className="font-medium text-[#141210]">{tier}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleGetQuote}
              className="mt-5 w-full py-3 bg-[#141210] hover:bg-[#9A6B3A] text-white text-xs uppercase tracking-[0.2em] font-bold transition inline-flex items-center justify-center gap-2"
            >
              Get Exact Quote
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BudgetCalculator;

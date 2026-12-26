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
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="calculator"
      className="py-20 bg-[#141210] text-[#F6F2EB] border-t border-[#2A241E]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-10"
        >
          <p className="text-xs uppercase tracking-[0.22em] text-[#C89B6E] mb-2 inline-flex items-center gap-2">
            <Calculator className="w-4 h-4" />
            Interior Budget Calculator
          </p>
          <h2
            className="text-3xl sm:text-4xl font-semibold text-[#F6F2EB]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Calculate Your House or Office Cost
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Controls */}
          <div className="lg:col-span-7 bg-[#1B1815] border border-[#2E2720] p-6 sm:p-8 space-y-7">
            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#A89B8C] mb-3">
                Property Type
              </label>
              <div className="grid grid-cols-3 gap-3">
                {Object.entries(PROPERTY_RATES).map(([key, val]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setPropertyType(key)}
                    className={`py-2.5 px-3 text-xs sm:text-sm font-medium border transition ${
                      propertyType === key
                        ? "bg-[#C89B6E] text-[#141210] border-[#C89B6E]"
                        : "bg-[#141210] text-[#D4C9BC] border-[#2E2720] hover:border-[#C89B6E]/50"
                    }`}
                  >
                    {val.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs uppercase tracking-[0.16em] text-[#A89B8C]">
                  Area (Square Feet)
                </label>
                <span className="text-lg font-semibold text-[#C89B6E]">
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
                className="w-full accent-[#C89B6E] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#7A6F64] mt-1">
                <span>400 sq. ft.</span>
                <span>5,000 sq. ft.</span>
                <span>10,000 sq. ft.</span>
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#A89B8C] mb-3">
                Finish Quality
              </label>
              <div className="grid grid-cols-3 gap-3">
                {Object.keys(TIER_MULTIPLIER).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTier(t)}
                    className={`py-2.5 px-3 text-xs sm:text-sm font-medium border transition ${
                      tier === t
                        ? "bg-[#C89B6E] text-[#141210] border-[#C89B6E]"
                        : "bg-[#141210] text-[#D4C9BC] border-[#2E2720] hover:border-[#C89B6E]/50"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#A89B8C] mb-3">
                Work Included
              </label>
              <div className="grid sm:grid-cols-2 gap-3">
                {SCOPES.map((s) => {
                  const active = selectedScopes.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => toggleScope(s.id)}
                      className={`text-left px-4 py-3 text-sm border transition ${
                        active
                          ? "bg-[#26211B] border-[#C89B6E] text-[#F6F2EB]"
                          : "bg-[#141210] border-[#2E2720] text-[#8C7E70]"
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
          <div className="lg:col-span-5 bg-[#1B1815] border border-[#C89B6E]/40 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#A89B8C] mb-2">
                Estimated Total Cost
              </p>
              <div
                className="text-4xl sm:text-5xl font-semibold text-[#C89B6E] mb-2"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {formatINR(minBudget)} – {formatINR(maxBudget)}
              </div>
              <p className="text-sm text-[#A89B8C] mb-6">
                Approx. ₹{Math.round(ratePerSqft).toLocaleString()} / sq. ft. •{" "}
                {weeks}–{weeks + 3} weeks timeline
              </p>

              <div className="border-t border-[#2E2720] pt-5 space-y-2.5 text-sm text-[#D4C9BC]">
                <div className="flex justify-between">
                  <span className="text-[#8C7E70]">Property</span>
                  <span>{PROPERTY_RATES[propertyType].label}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8C7E70]">Area</span>
                  <span>{sqft.toLocaleString()} sq. ft.</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8C7E70]">Finish</span>
                  <span>{tier}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleGetQuote}
              className="mt-8 w-full py-3.5 bg-[#C89B6E] hover:bg-[#B88858] text-[#141210] text-xs uppercase tracking-[0.2em] font-bold transition inline-flex items-center justify-center gap-2"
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

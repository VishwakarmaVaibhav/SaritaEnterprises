import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, X, ExternalLink, Check } from "lucide-react";

const GOOGLE_REVIEW_URL =
  "https://www.google.com/search?q=sarita+enterprises+mira+road&ie=UTF-8#lrd=0x3be7b19b8e5b2e3b:0x98618decc7270633,3,,,,";

const QUICK_COMMENTS = [
  "Great quality hardware & electrical items in Mira Road.",
  "Helpful staff, genuine products, and fair pricing.",
  "Best store for carpentry fittings, hinges, and locks.",
  "Reliable service for both home hardware and turnkey work.",
];

const ReviewPromptModal = () => {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    const onScroll = () => {
      const contactEl = document.getElementById("contact");
      if (!contactEl) return;
      const rect = contactEl.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.85) {
        setVisible(true);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [dismissed]);

  const handleClose = () => {
    setVisible(false);
    setDismissed(true);
  };

  const handlePostReview = async () => {
    if (comment.trim() && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(comment.trim());
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      } catch {
        // Ignore clipboard permission errors
      }
    }
    window.open(GOOGLE_REVIEW_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {visible && !dismissed && (
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 28, scale: 0.96 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[360px] z-[80] bg-white border border-[#D8CBB8] shadow-[0_20px_50px_rgba(20,18,16,0.22)] p-5 text-[#141210]"
        >
          <div className="flex items-start justify-between gap-3 mb-2">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#9A6B3A] font-bold">
                Google Review
              </p>
              <h4
                className="text-xl font-semibold text-[#141210]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Review Sarita Hardware
              </h4>
            </div>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close review prompt"
              className="p-1 text-gray-400 hover:text-[#141210] transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* 5-Star Interactive Selector */}
          <div className="flex items-center gap-1.5 mb-3">
            {[1, 2, 3, 4, 5].map((star) => {
              const active = star <= (hoverRating || rating);
              return (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(star)}
                  aria-label={`Rate ${star} stars`}
                  className="p-0.5 transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-6 h-6 ${
                      active
                        ? "fill-[#E09F3E] text-[#E09F3E]"
                        : "text-gray-300"
                    }`}
                  />
                </button>
              );
            })}
            <span className="ml-2 text-xs text-gray-500 font-medium">
              {rating}/5 Stars
            </span>
          </div>

          {/* Quick-Pick Automated Comments */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {QUICK_COMMENTS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setComment(preset)}
                className={`text-left text-[11px] px-2.5 py-1 border transition ${
                  comment === preset
                    ? "bg-[#FAF7F2] border-[#9A6B3A] text-[#141210] font-medium"
                    : "bg-gray-50 border-gray-200 text-gray-600 hover:border-[#9A6B3A]/60"
                }`}
              >
                {preset}
              </button>
            ))}
          </div>

          {/* Custom / Blank Comment Box */}
          <textarea
            rows="2"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write your review or tap a suggestion above..."
            className="w-full px-3 py-2 text-xs bg-[#FAF7F2] border border-[#D8CBB8] text-[#141210] focus:outline-none focus:border-[#9A6B3A] mb-3"
          />

          <button
            type="button"
            onClick={handlePostReview}
            className="w-full py-2.5 bg-[#141210] hover:bg-[#9A6B3A] text-white text-xs uppercase tracking-[0.18em] font-semibold transition inline-flex items-center justify-center gap-2"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                Comment Copied — Opening Google
              </>
            ) : (
              <>
                Post Review on Google
                <ExternalLink className="w-3.5 h-3.5" />
              </>
            )}
          </button>
          <p className="text-[10px] text-gray-500 text-center mt-2">
            Your comment is copied automatically — just paste &amp; post on Google.
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ReviewPromptModal;

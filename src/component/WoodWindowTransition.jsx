import React, { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import WoodFrame from "./WoodFrame";

const TransitionContext = createContext(null);

export const useWoodTransition = () => useContext(TransitionContext);

export const WoodTransitionProvider = ({ children }) => {
  const navigate = useNavigate();
  const [phase, setPhase] = useState("idle"); // idle | expand | close | open
  const [activeProject, setActiveProject] = useState(null);

  const openProjectWithWood = (project) => {
    setActiveProject(project);
    setPhase("expand");

    // 1. Expand frame & zoom image -> 2. Close wooden shutters -> 3. Navigate & open window from center
    setTimeout(() => {
      setPhase("close");
    }, 360);

    setTimeout(() => {
      navigate(`/project/${project.slug}`);
      setPhase("open");
    }, 760);

    setTimeout(() => {
      setPhase("idle");
      setActiveProject(null);
    }, 1280);
  };

  return (
    <TransitionContext.Provider value={{ openProjectWithWood }}>
      {children}

      <AnimatePresence>
        {phase !== "idle" && activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center overflow-hidden"
          >
            {/* Phase 1: Wooden Frame expands to fullscreen & zooms image */}
            {phase === "expand" && (
              <motion.div
                initial={{ scale: 0.45, opacity: 0.85 }}
                animate={{ scale: 1.06, opacity: 1 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full p-3 sm:p-6 bg-black/40 backdrop-blur-sm flex items-center justify-center"
              >
                <WoodFrame className="w-full h-full max-w-6xl max-h-[88vh]">
                  <div className="w-full h-full overflow-hidden bg-black">
                    <motion.img
                      src={activeProject.cover}
                      alt={activeProject.title}
                      initial={{ scale: 1 }}
                      animate={{ scale: 1.15 }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </WoodFrame>
              </motion.div>
            )}

            {/* Phase 2 & 3: Twin Wooden Window Shutters close, then swing open from center */}
            {(phase === "close" || phase === "open") && (
              <div className="fixed inset-0 flex">
                {/* Left Wooden Shutter */}
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: phase === "close" ? "0%" : "-100%" }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="w-1/2 h-full border-r-4 border-[#2E1808] shadow-2xl flex items-center justify-end pr-6"
                  style={{
                    background:
                      "linear-gradient(90deg, #4E2C12 0%, #6E4320 55%, #5A3518 100%)",
                  }}
                >
                  <div className="w-3 h-24 rounded-full bg-[#C59B5F] border border-[#3E210C] shadow-md" />
                </motion.div>

                {/* Right Wooden Shutter */}
                <motion.div
                  initial={{ x: "100%" }}
                  animate={{ x: phase === "close" ? "0%" : "100%" }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="w-1/2 h-full border-l-4 border-[#2E1808] shadow-2xl flex items-center justify-start pl-6"
                  style={{
                    background:
                      "linear-gradient(270deg, #4E2C12 0%, #6E4320 55%, #5A3518 100%)",
                  }}
                >
                  <div className="w-3 h-24 rounded-full bg-[#C59B5F] border border-[#3E210C] shadow-md" />
                </motion.div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </TransitionContext.Provider>
  );
};

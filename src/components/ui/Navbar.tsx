"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { OFFSETS } from "@/lib/constants";
import { useViewMode } from "@/hooks/useViewMode";

const NAV_LINKS = [
  { label: "Home", offset: "hero", hash: "#hero", id: "0x-HME" },
  { label: "Projects", offset: "projects", hash: "#projects", id: "0x-PRJ" },
  { label: "Skills", offset: "skill", hash: "#skill-network", id: "0x-SKL" },
  { label: "Experience", offset: "exp", hash: "#experience", id: "0x-EXP" },
  { label: "Certs", offset: "cert", hash: "#certifications", id: "0x-CRT" },
  { label: "Resume", offset: "cv", hash: "#resume", id: "0x-CV" },
  { label: "Contact", offset: "contact", hash: "#contact", id: "0x-CON" },
];

export default function Navbar() {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { mode, toggleMode } = useViewMode();

  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 50], [0.8, 1]);
  const scale = useTransform(scrollY, [0, 50], [1, 0.95]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY });
    const handleResize = () => setIsMobile(window.innerWidth < 768);

    handleResize();
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const navigate = (offsetKey: string, hash: string) => {
    setMenuOpen(false);
    if (mode === "classic") {
      const el = document.querySelector(hash);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    window.dispatchEvent(
      new CustomEvent("portfolio-scroll", {
        detail: { offsetKey, isMobile },
      })
    );
  };

  return (
    <>
      <svg style={{ position: "absolute", width: 0, height: 0 }} aria-hidden="true">
        <defs>
          <linearGradient id="neural-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00e5ff" stopOpacity="0" />
            <stop offset="50%" stopColor="#00e5ff" stopOpacity="1" />
            <stop offset="100%" stopColor="#b300ff" stopOpacity="1" />
          </linearGradient>
        </defs>
      </svg>

      <AnimatePresence>
        {hoveredLink && !isMobile && mode === "3d" && (
          <motion.svg
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none z-[49]"
            aria-hidden="true"
          >
            <NeuralLine mousePos={mousePos} targetId={hoveredLink} />
          </motion.svg>
        )}
      </AnimatePresence>

      <motion.nav
        style={{ opacity, scale }}
        className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-[50] flex items-center justify-center pointer-events-auto w-[calc(100%-2rem)] max-w-5xl"
        aria-label="Main navigation"
      >
        <div className="relative w-full px-4 py-3 rounded-full bg-[#0a192f]/80 border border-[#00e5ff]/20 backdrop-blur-xl shadow-[0_0_30px_rgba(0,229,255,0.1)] flex items-center justify-between gap-3">
          <button
            type="button"
            className="md:hidden text-[#00e5ff] font-mono text-xs uppercase tracking-widest border border-[#00e5ff]/30 px-3 py-1.5 rounded"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
          >
            Menu
          </button>

          <div className="hidden md:flex items-center gap-4 lg:gap-6 flex-wrap justify-center flex-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                id={`nav-${link.label}`}
                type="button"
                className="relative group text-zinc-400 font-mono text-xs tracking-[0.15em] uppercase hover:text-[#00e5ff] transition-colors"
                onMouseEnter={() => setHoveredLink(link.label)}
                onMouseLeave={() => setHoveredLink(null)}
                onClick={() => navigate(link.offset, link.hash)}
              >
                {link.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleMode}
            className="text-[10px] md:text-xs font-mono uppercase tracking-wider text-[#b300ff] border border-[#b300ff]/40 px-2 md:px-3 py-1.5 rounded hover:bg-[#b300ff]/10 transition-colors shrink-0"
            aria-label={`Switch to ${mode === "3d" ? "classic" : "3D"} view`}
          >
            {mode === "3d" ? "2D" : "3D"}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="absolute top-full mt-2 left-0 right-0 rounded-2xl border border-[#00e5ff]/20 bg-[#0a192f]/95 backdrop-blur-xl p-4 md:hidden flex flex-col gap-2"
            >
              {NAV_LINKS.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  className="text-left text-zinc-300 font-mono text-sm uppercase tracking-wider py-2 px-2 hover:text-[#00e5ff]"
                  onClick={() => navigate(link.offset, link.hash)}
                >
                  {link.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}

function NeuralLine({
  mousePos,
  targetId,
}: {
  mousePos: { x: number; y: number };
  targetId: string;
}) {
  const [targetPos, setTargetPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateTarget = () => {
      const el = document.getElementById(`nav-${targetId}`);
      if (el) {
        const rect = el.getBoundingClientRect();
        setTargetPos({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
      }
    };

    updateTarget();
    window.addEventListener("resize", updateTarget);
    return () => window.removeEventListener("resize", updateTarget);
  }, [targetId]);

  return (
    <motion.line
      x1={mousePos.x}
      y1={mousePos.y}
      x2={targetPos.x}
      y2={targetPos.y}
      stroke="url(#neural-grad)"
      strokeWidth="2"
      strokeDasharray="6 4"
      animate={{ strokeDashoffset: [0, -20] }}
      transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }}
    />
  );
}

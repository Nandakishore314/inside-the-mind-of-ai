"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    const handleMouseMove = () => {
      setIsVisible(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        setIsVisible(false);
      }, 3000); // Fade out after 3 seconds of inactivity
    };

    window.addEventListener("mousemove", handleMouseMove);
    
    // Initial fade in
    handleMouseMove();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearTimeout(timeout);
    };
  }, []);

  const navLinks = [
    { name: "Overview", path: "/" },
    { name: "Neural System", path: "/neural-network" },
    { name: "Embeddings", path: "/embeddings" },
    { name: "Hallucinations", path: "/hallucinations" },
    { name: "Predictions", path: "/predictions" },
    { name: "Memory", path: "/memory" },
    { name: "Exit", path: "/exit" },
  ];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="fixed top-0 left-0 w-full z-50 px-8 py-4 flex items-center justify-between"
        >
          {/* Glassmorphism background */}
          <div className="absolute inset-0 bg-[#050505]/40 backdrop-blur-md border-b border-white/5" />

          {/* Left: Brand */}
          <div className="relative z-10 flex-shrink-0">
            <Link href="/" className="text-white/90 text-sm font-medium tracking-wide hover:text-glow-primary transition-colors duration-300">
              Inside the Mind of an AI
            </Link>
          </div>

          {/* Center: Links */}
          <div className="relative z-10 flex-1 flex justify-center items-center gap-8 hidden md:flex">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.name}
                  href={link.path}
                  className={`text-xs uppercase tracking-widest transition-all duration-300 ${
                    isActive
                      ? "text-glow-primary font-semibold drop-shadow-[0_0_8px_rgba(0,214,255,0.5)]"
                      : "text-white/50 hover:text-white/90"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Right: CTA */}
          <div className="relative z-10 flex-shrink-0">
            <a 
              href="https://www.linkedin.com/in/m-nanda-kishore-simha-799314322?utm_source=share_via&utm_content=profile&utm_medium=member_android" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2 rounded-full border border-white/10 bg-white/5 text-xs text-white uppercase tracking-widest hover:bg-white/10 hover:border-[#0A66C2]/50 transition-all duration-300 hover:shadow-[0_0_15px_rgba(10,102,194,0.3)]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}

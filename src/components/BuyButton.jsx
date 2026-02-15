import { useEffect, useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";

const BUTTON_IMAGES = {
  wojak:
    "https://res.cloudinary.com/dh60kpxg5/image/upload/v1771080484/button-20-1-20-20wojak_exriyo.png",
};

export default function BuyButton() {
  const [isHovered, setIsHovered] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(true);
  const navigate = useNavigate();

  useEffect(() => setMounted(true), []);

  // Hide button when footer is in view
  useEffect(() => {
    if (!mounted) return;

    const footer = document.querySelector("footer");
    if (!footer) return;

    const observer = new window.IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      {
        threshold: 0,
        root: null,
        rootMargin: "0px 0px 120px 0px", // Hide button before footer fully enters
      },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, [mounted]);

  const handleClick = () => {
    navigate("/wallets");
  };

  const button = (
    <motion.button
      type="button"
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      transition={{ type: "spring", damping: 14, stiffness: 180, delay: 0.15 }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={[
        // ✅ Like a navbar, but at bottom — stays fixed while scrolling
        "fixed left-1/2 -translate-x-1/2 bottom-6 sm:bottom-8",
        // ✅ Always above everything
        "z-[9999]",
        // Layout
        "flex items-center justify-center",
        "rounded-[20px] border-4 border-black",
        "transition-all duration-200 ease-out",
        "select-none cursor-pointer",
        isHovered ? "bg-black" : "",
      ].join(" ")}
      style={{
        // Responsive (keep yours)
        height: "100px",
        width: "clamp(220px, 40vw, 320px)",

        background: isHovered ? undefined : "var(--bg-main)",

        boxShadow: isHovered
          ? "0 0 0 4px #000, 0 0 0 8px #000, 0 10px 22px rgba(0,0,0,0.35)"
          : "0 0 0 4px #fff, 0 0 0 8px #000, 0 8px 18px rgba(0,0,0,0.18)",
      }}
    >
      <div className="flex items-center justify-center h-full w-full px-4 gap-3">
        {/* Wojak Head */}
        <img
          src={BUTTON_IMAGES.wojak}
          alt="Wojak"
          draggable="false"
          className={[
            "h-[85px] object-contain -mr-30",
            "transition-all duration-200",
            isHovered ? "brightness-0 invert" : "",
          ].join(" ")}
        />

        {/* Buy $WOJAK Text */}
        <span
          className={[
            "whitespace-nowrap select-none",
            "transition-all duration-200",
            isHovered ? "text-white" : "text-black",
          ].join(" ")}
          style={{
            fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
            fontWeight: 400,
            fontSize: "clamp(12px, 3vw, 28px)",
          }}
        >
          BUY $WOJAK
        </span>
      </div>
    </motion.button>
  );

  // ✅ Portal = guarantees it sits above all transformed/filtered sections
  if (!mounted) return null;
  return createPortal(
    <div
      style={{
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? "auto" : "none",
        transition: "opacity 0.25s ease",
      }}
    >
      {button}
    </div>,
    document.body,
  );
}

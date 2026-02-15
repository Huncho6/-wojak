import { useState, useEffect } from "react";
import { motion } from "framer-motion";

/* ─────────────────────────────────────
   ASSET URLS
   ───────────────────────────────────── */
const ASSETS = {
  bg: "https://res.cloudinary.com/dh60kpxg5/image/upload/v1771066207/wojaktree_lejlak.jpg",
  dex: "https://res.cloudinary.com/dh60kpxg5/image/upload/v1771066206/dex_bqjyc1.png",
  x: "https://res.cloudinary.com/dh60kpxg5/image/upload/v1771066207/x_hpcqkj.png",
  tg: "https://res.cloudinary.com/dh60kpxg5/image/upload/v1771066208/tg_sz9umi.jpg",
  eth: "https://res.cloudinary.com/dh60kpxg5/image/upload/v1771077986/ethereum-eth-logo_qtakgu.png",
  play: "https://res.cloudinary.com/dh60kpxg5/image/upload/v1771066205/play_v1yulu.png",
};

/* ─────────────────────────────────────
   ANIMATION VARIANTS
   ───────────────────────────────────── */
const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.13, delayChildren: 0.1 },
  },
};

const popIn = {
  hidden: { opacity: 0, scale: 0.8, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", damping: 12, stiffness: 200 },
  },
};

/* ─────────────────────────────────────
   SOCIAL ICONS
   ───────────────────────────────────── */
const socials = [
  { src: ASSETS.tg, alt: "Telegram", href: "https://t.me/wojakctoeth" },
  { src: ASSETS.x, alt: "X (Twitter)", href: "https://x.com/wojakcto" },
  {
    src: ASSETS.dex,
    alt: "DexScreener",
    href: "https://dexscreener.com/ethereum/0x8De39B057CC6522230AB19C0205080a8663331Ef",
  },
];

function SocialIcons() {
  return (
    <motion.div
      className="flex items-center gap-3"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      {socials.map((s) => (
        <motion.a
          key={s.alt}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          variants={popIn}
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.95 }}
        >
          <img
            src={s.src}
            alt={s.alt}
            width={44}
            height={44}
            loading="lazy"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg object-cover
                       border-2 border-black/40 shadow-md"
          />
        </motion.a>
      ))}
    </motion.div>
  );
}

/* ─────────────────────────────────────
   PLAY BUTTON (FORCED BLACK & WHITE)
   ───────────────────────────────────── */
function PlayButton() {
  return (
    <motion.a
      href="#"
      variants={popIn}
      initial="hidden"
      animate="visible"
      whileHover={{ scale: 1.1, rotate: 6 }}
      whileTap={{ scale: 0.92 }}
      className="select-none"
    >
      <img
        src={ASSETS.play}
        alt="Play"
        width={52}
        height={52}
        className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl shadow-lg border-2 border-black/50"
        style={{
          backgroundColor: "var(--bg-main)",
          // removes any blue tint and keeps it monochrome
          filter: "grayscale(1) saturate(0) contrast(1.25) brightness(0.9)",
        }}
      />
    </motion.a>
  );
}

/* ─────────────────────────────────────
   NAV BAR (SCROLL STYLE LIKE SCREENSHOT)
   ───────────────────────────────────── */
function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      className={[
        "fixed top-0 left-0 right-0 z-50",
        "flex items-center justify-between",
        "px-4 sm:px-8",
        "transition-all duration-300",
        scrolled
          ? "py-2 bg-[#f0ede8]backdrop-blur-md shadow-md border-b border-black/10"
          : "py-3 bg-transparent",
      ].join(" ")}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
    >
      {/* Left — Play */}
      <div className="flex items-center gap-3">
        <PlayButton />
      </div>

      {/* Center — Title only visible on scroll */}
      <div
        className={[
          "absolute left-1/2 -translate-x-1/2 transition-all duration-300",
          scrolled
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-3 pointer-events-none",
        ].join(" ")}
      >
        <div
          className="text-black font-extrabold tracking-tight select-none
                     text-[1.6rem] sm:text-[2rem]"
          style={{ textShadow: "0px 2px 0px rgba(0,0,0,0.12)" }}
        >
          $WOJAK
        </div>
      </div>

      {/* Right — Social icons */}
      <div className="flex items-center">
        <SocialIcons />
      </div>
    </motion.nav>
  );
}

/* ─────────────────────────────────────
   FLOATING ETH (BLACK/ORIGINAL VIBE)
   ───────────────────────────────────── */
function FloatingETH() {
  /* tinted to blend with the warm #f3f1ee background */
  const ethFilter =
    "grayscale(0.6) sepia(0.25) saturate(0.5) contrast(1.6) brightness(0.7) drop-shadow(0px 8px 14px rgba(0,0,0,0.18))";

  return (
    <>
      {/* Bottom-right large ETH */}
      <motion.img
        src={ASSETS.eth}
        alt="ETH"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 0.32, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.7, ease: "easeOut" }}
        whileHover={{ scale: 1.12, opacity: 0.6 }}
        className="absolute bottom-[6%] right-[2%]
                   w-40 sm:w-56 md:w-72 lg:w-80
                   select-none cursor-pointer
                   animate-float"
        style={{ filter: ethFilter }}
      />

      {/* Bottom-left smaller ETH */}
      <motion.img
        src={ASSETS.eth}
        alt="ETH"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 0.25, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.95, ease: "easeOut" }}
        whileHover={{ scale: 1.15, opacity: 0.55 }}
        className="absolute bottom-[10%] left-[3%]
                   w-28 sm:w-36 md:w-48
                   select-none cursor-pointer
                   animate-float-reverse"
        style={{ filter: ethFilter }}
      />
    </>
  );
}

/* ─────────────────────────────────────
   HERO SECTION
   ───────────────────────────────────── */
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image — full tree, scaled up */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${ASSETS.bg})`,
          backgroundSize: "contain",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
          backgroundColor: "var(--bg-main)",
          filter: "contrast(1.2) brightness(1.03) saturate(1.05)",
          /* scale up the bg image while keeping contain behavior */
          transform: "scale(1.0)",
          transformOrigin: "center center",
        }}
      />

      {/* Light overlay (reduced) */}
      <div className="absolute inset-0 z-[1] bg-[var(--bg-main)]/10" />

      {/* Floating ETH graphics */}
      <div className="absolute inset-0 z-[2]">
        <FloatingETH />
      </div>

      {/* Main content */}
      <motion.div
        className="relative z-10 flex flex-col items-center justify-center
                   text-center px-4 pt-20 pb-16 gap-4 sm:gap-6"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {/* Headline: bigger + normal font */}
        <motion.h1
          variants={popIn}
          className="text-black select-none font-extrabold tracking-tight
                     text-[5.5rem] sm:text-[7.5rem] md:text-[10rem] lg:text-[12rem]
                     leading-none"
          style={{
            textShadow: "0px 6px 0px rgba(0,0,0,0.18)",
          }}
        >
          $WOJAK
        </motion.h1>
      </motion.div>
    </section>
  );
}

/* ─────────────────────────────────────
   HOME (default export)
   ───────────────────────────────────── */
export default function Home() {
  return (
    <div className="relative">
      <Nav />
      <Hero />
    </div>
  );
}

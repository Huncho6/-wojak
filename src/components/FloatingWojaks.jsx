import { useEffect, useState, useMemo } from "react";

/* ─────────────────────────────────────
   IMAGES
   ───────────────────────────────────── */
const IMAGES = [
  "https://res.cloudinary.com/dh60kpxg5/image/upload/v1771078574/wojak8_jsnssr.jpg",
  "https://res.cloudinary.com/dh60kpxg5/image/upload/v1771078574/wojak7_jpxmxk.jpg",
  "https://res.cloudinary.com/dh60kpxg5/image/upload/v1771078575/wojak6_anadq5.jpg",
  "https://res.cloudinary.com/dh60kpxg5/image/upload/v1771078576/wojak5_goep0e.jpg",
  "https://res.cloudinary.com/dh60kpxg5/image/upload/v1771078575/wojak4_1_qtxd3f.jpg",
  "https://res.cloudinary.com/dh60kpxg5/image/upload/v1771078576/wojak3_wpwn6m.jpg",
  "https://res.cloudinary.com/dh60kpxg5/image/upload/v1771078576/wojak2_rgsuyt.jpg",
  "https://res.cloudinary.com/dh60kpxg5/image/upload/v1771078575/wojak1_sqo74w.jpg",
];

/* ─────────────────────────────────────
   HELPERS
   ───────────────────────────────────── */
function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function generateFloaters(count = 16) {
  const rand = seededRandom(42);
  const items = [];

  // Shuffle images deterministically, then cycle — no two neighbours share an image
  const shuffled = [...IMAGES].sort((a, b) => rand() - 0.5);
  const shuffled2 = [...IMAGES].sort((a, b) => rand() - 0.5);
  const orderedImgs = [...shuffled, ...shuffled2];

  for (let i = 0; i < count; i++) {
    const side = i % 2 === 0 ? "left" : "right";
    const img = orderedImgs[i % orderedImgs.length];

    const slotHeight = 100 / count;
    const yBase = slotHeight * i + rand() * slotHeight * 0.6;

    const sizeBase = 65 + rand() * 45; // 65-110px (desktop)
    const sizeSmall = 50 + rand() * 30; // 50-80px (mobile)
    const rotation = (rand() - 0.5) * 30; // -15 to 15 deg
    const parallaxSpeed = 0.02 + rand() * 0.06;

    // Slide-in/out cycle timing — staggered so they go one after another
    const cycleDuration = 8 + rand() * 6; // 8-14s per cycle
    const staggerDelay = i * 1.5; // 2s apart

    // How far to peek in from edge (positive = visible on screen)
    const peekDistance = 20 + rand() * 60; // 20-80px visible

    items.push({
      id: i,
      side,
      img,
      yPercent: yBase,
      sizeBase,
      sizeSmall,
      rotation,
      parallaxSpeed,
      cycleDuration,
      staggerDelay,
      peekDistance,
    });
  }

  return items;
}

/* ─────────────────────────────────────
   SINGLE FLOATER
   ───────────────────────────────────── */
function Floater({ data, scrollY }) {
  const {
    id,
    side,
    img,
    yPercent,
    sizeBase,
    sizeSmall,
    rotation,
    parallaxSpeed,
    cycleDuration,
    staggerDelay,
    peekDistance,
  } = data;

  const translateY = scrollY * parallaxSpeed;

  // CSS custom properties drive the keyframe animation
  const style = {
    position: "absolute",
    top: `${yPercent}%`,
    [side]: `${-sizeBase}px`, // start fully off-screen
    width: `${sizeBase}px`,
    height: `${sizeBase}px`,
    transform: `translateY(${translateY}px) rotate(${rotation}deg)`,
    zIndex: 0,
    animation: `wojak-slide-${side} ${cycleDuration}s ease-in-out ${staggerDelay}s infinite`,
    "--peek": `${peekDistance + sizeBase}px`, // desktop peek
    "--peek-sm": `${peekDistance + sizeSmall}px`, // mobile peek
    "--size-sm": `${sizeSmall}px`,
  };

  return (
    <div
      style={style}
      className={`pointer-events-none select-none wojak-floater wojak-floater-${side}`}
    >
      <div
        className="
          w-full h-full
          rounded-xl
          border-[3px] border-black
          shadow-[4px_4px_0px_rgba(0,0,0,0.18)]
          overflow-hidden
        "
      >
        <img
          src={img}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover"
          draggable={false}
          loading="lazy"
        />
      </div>
    </div>
  );
}

/* ─────────────────────────────────────
   MAIN COMPONENT
   ───────────────────────────────────── */
export default function FloatingWojaks() {
  const [scrollY, setScrollY] = useState(0);
  const floaters = useMemo(() => generateFloaters(16), []);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Keyframes for slide in/out from each side */}
      <style>{`
        @keyframes wojak-slide-left {
          0%   { transform: translateX(0); opacity: 0; }
          15%  { transform: translateX(var(--peek)); opacity: 0.9; }
          40%  { transform: translateX(var(--peek)); opacity: 0.9; }
          55%  { transform: translateX(0); opacity: 0; }
          100% { transform: translateX(0); opacity: 0; }
        }
        @keyframes wojak-slide-right {
          0%   { transform: translateX(0); opacity: 0; }
          15%  { transform: translateX(calc(-1 * var(--peek))); opacity: 0.9; }
          40%  { transform: translateX(calc(-1 * var(--peek))); opacity: 0.9; }
          55%  { transform: translateX(0); opacity: 0; }
          100% { transform: translateX(0); opacity: 0; }
        }

        /* Responsive: smaller images & adjusted peek on mobile */
        @media (max-width: 768px) {
          .wojak-floater {
            width: var(--size-sm) !important;
            height: var(--size-sm) !important;
          }
          @keyframes wojak-slide-left {
            0%   { transform: translateX(0); opacity: 0; }
            15%  { transform: translateX(var(--peek-sm)); opacity: 0.85; }
            40%  { transform: translateX(var(--peek-sm)); opacity: 0.85; }
            55%  { transform: translateX(0); opacity: 0; }
            100% { transform: translateX(0); opacity: 0; }
          }
          @keyframes wojak-slide-right {
            0%   { transform: translateX(0); opacity: 0; }
            15%  { transform: translateX(calc(-1 * var(--peek-sm))); opacity: 0.85; }
            40%  { transform: translateX(calc(-1 * var(--peek-sm))); opacity: 0.85; }
            55%  { transform: translateX(0); opacity: 0; }
            100% { transform: translateX(0); opacity: 0; }
          }
        }
      `}</style>

      <div
        className="
          fixed inset-0
          pointer-events-none
          z-0
          overflow-hidden
        "
        aria-hidden="true"
      >
        <div className="relative w-full h-full">
          {floaters.map((f) => (
            <Floater key={f.id} data={f} scrollY={scrollY} />
          ))}
        </div>
      </div>
    </>
  );
}

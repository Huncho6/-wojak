import { useRef, useEffect } from "react";

/* ─────────────────────────────────────
   HORIZONTAL SCROLL GALLERY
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

// Duplicate for seamless infinite loop
const LOOP_IMAGES = [...IMAGES, ...IMAGES];

const Hscroll = () => {
  const scrollRef = useRef(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let animationId;
    const speed = 0.6;

    const step = () => {
      el.scrollLeft += speed;
      if (el.scrollLeft >= el.scrollWidth / 2) {
        el.scrollLeft = 0;
      }
      animationId = requestAnimationFrame(step);
    };

    animationId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <section
      className="
        w-full py-6 overflow-hidden
        border-y-[4px] border-black   /* ✅ thick top & bottom borders */
      "
      style={{ background: "var(--bg-main)" }}
    >
      <div
        ref={scrollRef}
        className="
          flex
          gap-14 sm:gap-18 md:gap-24   /* ✅ spacing between images */
          px-10 md:px-16               /* optional side breathing space */
          overflow-hidden
        "
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {LOOP_IMAGES.map((src, i) => (
          <div
            key={i}
            className="
              shrink-0
              w-20 h-20
              sm:w-[100px] sm:h-[100px]
              rounded-xl
              border-[3px] border-black
              shadow-[0_0_0_3px_#000,0_0_0_4px_#000]
        
              flex items-center justify-center
              overflow-hidden
            "
            style={{ background: "var(--bg-main)" }}
          >
            <img
              src={src}
              alt={`Wojak ${(i % IMAGES.length) + 1}`}
              className="w-full h-full object-cover rounded-[9px]"
              draggable={false}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hscroll;

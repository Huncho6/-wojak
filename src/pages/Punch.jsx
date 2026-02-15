import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

/* ─────────────────────────────────────
   ASSETS
   ───────────────────────────────────── */
const PUNCH_IMAGE =
  "https://res.cloudinary.com/dh60kpxg5/image/upload/v1771105092/wojak_punch_eaoavp.png";

const CONTRACT_ADDRESS = "0x8De39B057CC6522230AB19C0205080a8663331Ef";

const INFO_PILLS = [
  "Supply: 420,690,000,000,000",
  "ETH Network",
  "LP: BURNT",
  "Contract Renounced",
  "Wojak Migration Wallet",
];

/* ─────────────────────────────────────
   ANIMATION VARIANTS
   ───────────────────────────────────── */
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const popIn = {
  hidden: { opacity: 0, y: 16, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", damping: 14, stiffness: 180 },
  },
};

/* ─────────────────────────────────────
   COPY BUTTON
   ───────────────────────────────────── */
function CopyCAButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTRACT_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* fallback */
      const el = document.createElement("textarea");
      el.value = CONTRACT_ADDRESS;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <motion.button
      variants={popIn}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      onClick={handleCopy}
      className="
        flex items-center gap-2
        rounded-full border-[3px] border-black
        bg-white px-5 py-2
        font-bold text-base sm:text-lg
        shadow-[4px_4px_0px_rgba(0,0,0,0.18)]
        cursor-pointer select-none
        transition-colors duration-200
        hover:bg-black hover:text-white
      "
    >
      {/* clipboard icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-5 h-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <rect x="9" y="9" width="13" height="13" rx="2" />
        <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
      </svg>
      {copied ? "Copied!" : "Copy CA"}
    </motion.button>
  );
}

/* ─────────────────────────────────────
   INFO PILL
   ───────────────────────────────────── */
function Pill({ text }) {
  const navigate = useNavigate();

  return (
    <motion.span
      variants={popIn}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      onClick={() => navigate("/wallets")}
      className="
        inline-block
        rounded-full border-[3px] border-black
        bg-white px-4 py-2
        text-sm sm:text-base font-semibold
        shadow-[4px_4px_0px_rgba(0,0,0,0.18)]
        whitespace-nowrap select-none
        cursor-pointer
        hover:bg-black hover:text-white
        transition-colors duration-200
      "
    >
      {text}
    </motion.span>
  );
}

/* ─────────────────────────────────────
   MAIN COMPONENT
   ───────────────────────────────────── */
export default function Punch() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ background: "var(--bg-main)" }}
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.05 }}
        variants={stagger}
        className="
          relative z-10
          mx-auto max-w-6xl
          px-4 sm:px-8
          pt-16 pb-8
          flex flex-col items-center gap-8
        "
      >
        {/* ── CA BOX ── */}
        <motion.div variants={popIn} className="w-full max-w-4xl">
          <div
            className="
              flex items-center gap-4
              rounded-[16px] border-[4px] border-black
              bg-white
              px-4 sm:px-6 py-4
              shadow-[6px_6px_0px_rgba(0,0,0,0.18)]
              overflow-hidden
            "
          >
            <span className="flex-shrink-0 text-3xl sm:text-4xl font-black tracking-tight">
              CA
            </span>
            <div
              className="
                flex-1 min-w-0
                rounded-[10px] border-[3px] border-black
                px-3 sm:px-4 py-3
                overflow-x-auto
              "
            >
              <span className="block text-base sm:text-xl md:text-2xl font-bold whitespace-nowrap">
                {CONTRACT_ADDRESS}
              </span>
            </div>
          </div>
        </motion.div>

        {/* ── COPY BUTTON ── */}
        <CopyCAButton />

        {/* ── INFO PILLS ── */}
        <motion.div
          variants={stagger}
          className="flex flex-wrap justify-center gap-3 sm:gap-4 max-w-4xl"
        >
          {INFO_PILLS.map((pill) => (
            <Pill key={pill} text={pill} />
          ))}
        </motion.div>
      </motion.div>

      {/* ── PUNCH IMAGE ── */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ type: "spring", damping: 14, stiffness: 120, delay: 0.3 }}
        className="
          relative z-[1]
          w-full
          flex justify-center

          pointer-events-none select-none
        "
      >
        <img
          src={PUNCH_IMAGE}
          alt="Wojak Punch"
          className="
            w-full max-w-[700px]
            sm:max-w-[800px]
            md:max-w-[900px]
            lg:max-w-[1000px]
            object-contain
          "
          draggable={false}
        />
      </motion.div>

      {/* ── THE LORE OF WOJAK ── */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.05 }}
        variants={stagger}
        className="
          relative z-10
          mx-auto max-w-4xl
          px-4 sm:px-8
          pt-8 pb-16
        "
      >
        <motion.div
          variants={popIn}
          className="
            rounded-[20px] border-[4px] border-black
            bg-white
            shadow-[8px_8px_0px_rgba(0,0,0,0.18)]
            p-[10px]
          "
        >
          <div className="rounded-[14px] border-[2px] border-black p-6 sm:p-8">
            {/* Title */}
            <h2 className="text-center text-3xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8">
              The Lore of Wojak
            </h2>

            {/* Body text */}
            <p className="text-base sm:text-lg leading-relaxed text-black/90 text-justify">
              Spawned in history around 2009–2010 on Polish and German
              imageboards like Krautchan, Wojak derives from the Polish word for
              "soldier" or "fighter". Wojak is the world's leading internet meme
              characterized by a simple, MS&nbsp;Paint-style, black-and-white
              drawing of a bald man with a wistful, melancholic expression. Also
              known as "Feels Guy," the culture around Wojak has evolved from a
              simple reaction image representing sadness or nostalgia into a
              vast, complex universe of characters used to represent, mock, or
              empathize with various human archetypes and social stereotypes.
              Wojak became famous on 4chan, Reddit, and other online forums for
              a "hug" meme where a distressed Wojak embraces another character,
              accompanied by the phrase "I&nbsp;know that feel, bro," acting as
              a form of online consolation. In&nbsp;essence, a digital support
              community of people who can relate to one another although they
              know little about each other.
            </p>

            {/* Divider */}
            <hr className="my-6 sm:my-8 border-t-2 border-black/80" />

            {/* Quote */}
            <p className="text-base sm:text-lg font-semibold italic text-black">
              Wojak is the soul of the internet. The heart of online meme
              culture. We are truly all{" "}
              <span className="flex justify-center">Wojak.</span>
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* ── WOJAK GROUP IMAGE ── */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ type: "spring", damping: 14, stiffness: 120, delay: 0.2 }}
        className="
          relative z-[1]
          w-full
          flex justify-center
          pointer-events-none select-none
        "
      >
        <img
          src="https://res.cloudinary.com/dh60kpxg5/image/upload/v1771065819/gemini_generated_image_hsy5i5hsy5i5hsy5-20copy-2_kgzzor.jpg"
          alt="Wojak Group"
          className="
            w-full max-w-[700px]
            sm:max-w-[880px]
            md:max-w-[700px]
            lg:max-w-[800px]
            object-contain
          "
          draggable={false}
        />
      </motion.div>
    </section>
  );
}

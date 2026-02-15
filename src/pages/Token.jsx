import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const ASSETS = {
  migrationDiagram:
    "https://res.cloudinary.com/dh60kpxg5/image/upload/v1771094499/Wojak_Community_strength_1_ucfhci.png",

  tg: "https://res.cloudinary.com/dh60kpxg5/image/upload/v1771066208/tg_sz9umi.jpg",
  x: "https://res.cloudinary.com/dh60kpxg5/image/upload/v1771066207/x_hpcqkj.png",
  dex: "https://res.cloudinary.com/dh60kpxg5/image/upload/v1771066206/dex_bqjyc1.png",
};

const links = [
  { label: "Telegram", href: "https://t.me/wojakctoeth", icon: ASSETS.tg },
  { label: "X (Twitter)", href: "https://x.com/wojakcto", icon: ASSETS.x },
  {
    label: "DexScreener",
    href: "https://dexscreener.com/ethereum/0x8De39B057CC6522230AB19C0205080a8663331Ef",
    icon: ASSETS.dex,
  },
];

const popIn = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", damping: 16, stiffness: 180 },
  },
};

function FramedCard({ children, className = "" }) {
  return (
    <div
      className={[
        "rounded-[20px] border-[4px] border-black",
        "shadow-[10px_10px_0px_rgba(0,0,0,0.18)]",
        "p-[10px]",
        className,
      ].join(" ")}
    >
      <div className="rounded-[14px] border-[2px] border-black p-[10px]">
        {children}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────
   SOCIAL LINK BUTTON (RESPONSIVE WIDTH)
   ───────────────────────────────────── */
function LinkButton({ icon, label, href }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      variants={popIn}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="
        block
        w-full
        max-w-[260px]          /* ✅ smaller width on phones */
        sm:max-w-[320px]       /* tablet */
        md:max-w-none          /* full width on desktop */
        mx-auto md:mx-0        /* centered on mobile */
      "
    >
      <FramedCard className="p-[8px]">
        <div className="flex items-center justify-between px-4 py-4 sm:px-6 sm:py-5">
          <div className="flex items-center gap-4">
            <img
              src={icon}
              alt=""
              className="w-9 h-9 rounded-md object-cover border-2 border-black/40"
              draggable={false}
            />
          </div>

          <div className="text-black font-semibold text-lg sm:text-xl">
            {label}
          </div>
        </div>
      </FramedCard>
    </motion.a>
  );
}

/* ─────────────────────────────────────
   MIGRATE BUTTON (CENTER)
   ───────────────────────────────────── */
function MigrateButton() {
  const navigate = useNavigate();

  return (
    <motion.button
      type="button"
      onClick={() => navigate("/wallets")}
      variants={popIn}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="
        inline-flex items-center justify-center
        rounded-2xl
        bg-black text-white
        px-10 sm:px-14
        py-4 sm:py-5
        font-extrabold tracking-wide
        text-xl sm:text-2xl
        shadow-[0_14px_0_rgba(0,0,0,0.25)]
        cursor-pointer
      "
      style={{ borderRadius: 18 }}
    >
      MIGRATE&nbsp;$WOJAK
    </motion.button>
  );
}

/* ─────────────────────────────────────
   TOKEN PAGE
   ───────────────────────────────────── */
export default function Token() {
  return (
    <section className="w-full" style={{ background: "var(--bg-main)" }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-8 py-14 sm:py-20">
        {/* Title */}
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={popIn}
          className="text-center text-4xl sm:text-5xl font-extrabold text-black tracking-tight"
          style={{ textShadow: "0px 3px 0px rgba(0,0,0,0.12)" }}
        >
          Token Migration
        </motion.h2>

        {/* Layout */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-start">
          {/* Left */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={popIn}
          >
            <FramedCard>
              <div className="w-full aspect-square rounded-[10px] overflow-hidden border-2 border-black">
                <img
                  src={ASSETS.migrationDiagram}
                  alt="Token Migration Diagram"
                  className="w-full h-full object-cover"
                  draggable={false}
                />
              </div>
            </FramedCard>
          </motion.div>

          {/* Right social links */}
          <motion.div
            className="flex flex-col gap-5 sm:gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {links.map((l) => (
              <LinkButton key={l.label} {...l} />
            ))}
          </motion.div>
        </div>

        {/* Center migrate button */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={popIn}
          className="mt-12 sm:mt-16 flex justify-center"
        >
          <MigrateButton />
        </motion.div>
      </div>
    </section>
  );
}

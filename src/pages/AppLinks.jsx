import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

/* ─────────────────────────────────────
   RIGHT SIDE DECORATIVE IMAGE
   ───────────────────────────────────── */

const RIGHT_BG_IMAGE =
  "https://res.cloudinary.com/dh60kpxg5/image/upload/v1771097699/gemini_generated_image_v6ld8v6ld8v6ld8v-20copy-202-1_jjb2nq.png";

/* ─────────────────────────────────────
   STEP DATA
   ───────────────────────────────────── */

const STEPS = [
  {
    step: 1,
    title: "Download\nMetamask",
    icon: "https://res.cloudinary.com/dh60kpxg5/image/upload/v1771106105/metamask_wojak_a0j5nq.png",
    body: "Download MetaMask from App Store or Play Store.",
  },
  {
    step: 2,
    title: "Get\nSome\nETH",
    icon: "https://res.cloudinary.com/dh60kpxg5/image/upload/v1771066208/eth_wojak_jdxy8o.png",
    body: "Have ETH in your wallet to switch to $WOJAK.",
  },
  {
    step: 3,
    title: "Go to\nUniswap",
    icon: "https://res.cloudinary.com/dh60kpxg5/image/upload/v1771106176/uniswap_wojak_cvg5xy.png",
    body: "Connect to Uniswap and swap.",
  },
  {
    step: 4,
    title: "Buy\n$WOJAK",
    icon: "https://res.cloudinary.com/dh60kpxg5/image/upload/v1771106175/buy_wojak_vefm7k.jpg",
    body: "Switch ETH for $WOJAK. Track price on Dexscreener.",
  },
];

/* ───────────────────────────────────── */

const popIn = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", damping: 16, stiffness: 180 },
  },
};

function Frame({ children }) {
  return (
    <div className="rounded-[22px] border-[4px] border-black shadow-[10px_10px_0px_rgba(0,0,0,0.18)] p-[10px]">
      <div className="rounded-[16px] border-[2px] border-black  p-[14px]">
        {children}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────
   STEP CARD (RESPONSIVE MOBILE DESIGN)
   ───────────────────────────────────── */

function StepRow({ step, title, icon, body }) {
  const navigate = useNavigate();

  return (
    <motion.div
      variants={popIn}
      className="flex items-start gap-6 cursor-pointer"
      onClick={() => navigate("/wallets")}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Step number bubble – hidden on mobile, shown on md+ */}
      <div className="hidden md:flex flex-shrink-0 mt-4">
        <div className="w-14 h-14 rounded-full bg-black text-white flex items-center justify-center font-bold text-xl shadow-md">
          {step}
        </div>
      </div>

      {/* Card */}
      <div className="w-full">
        <Frame>
          {/* MOBILE LAYOUT (stacked & centered) */}
          <div
            className="
            relative
            flex flex-col items-center text-center gap-4
            md:grid md:grid-cols-[120px_220px_1fr] md:text-left md:items-center md:gap-6
          "
          >
            {/* Step number inside card – shown on mobile only */}
            <div
              className="
              md:hidden
              absolute top-0 left-0
              w-10 h-10 rounded-full bg-black text-white
              flex items-center justify-center font-bold text-base shadow-md
            "
            >
              {step}
            </div>

            {/* Icon */}
            <div
              className="
              w-[110px] h-[110px]
              border-2 border-black rounded-[12px]
              flex items-center justify-center
              overflow-hidden bg-white
            "
            >
              <img
                src={icon}
                className="w-[70%] object-contain"
                draggable={false}
              />
            </div>

            {/* Title */}
            <div
              className="
              text-2xl sm:text-3xl font-extrabold whitespace-pre-line leading-tight
            "
            >
              {title}
            </div>

            {/* Body */}
            <div
              className="
              text-sm sm:text-base max-w-[420px]
              text-black/90
            "
            >
              {body}
            </div>
          </div>
        </Frame>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────
   MAIN COMPONENT
   ───────────────────────────────────── */

export default function AppLinks() {
  return (
    <section
      className=" w-full overflow-hidden"
      style={{ background: "var(--bg-main)" }}
    >
      {/* CONTENT */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.05 }}
        className="
          relative z-10
          mx-auto max-w-6xl
          px-4 sm:px-8
          py-16
          flex flex-col gap-14
        "
      >
        {STEPS.map((step) => (
          <StepRow key={step.step} {...step} />
        ))}
      </motion.div>
      {/* RIGHT DECORATIVE IMAGE */}
      <img
        src={RIGHT_BG_IMAGE}
        alt=""
        aria-hidden="true"
        className="
          pointer-events-none select-none
          bottom-0 left-0
          z-[1]

          /* SMALL SCREENS: compact bottom-right */
          w-[400px] sm:w-[420px]

          /* BIG SCREENS: wide, spanning bottom */
          md:w-[400px] lg:w-[600px] xl:w-[800px]
        "
      />
    </section>
  );
}

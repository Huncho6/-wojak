const PEPE_WOJAK =
  "https://res.cloudinary.com/dh60kpxg5/image/upload/v1771080484/button-20-1-20-20wojak_exriyo.png";

const FOOTER_LINKS = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "info@wojakcto.com", href: "mailto:info@wojakcto.com" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 bg-[#111111] text-white overflow-hidden">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-8 py-10 sm:py-14 flex flex-col items-center gap-6">
        {/* Decorative image – bottom left */}
        <img
          src={PEPE_WOJAK}
          alt=""
          aria-hidden="true"
          className="
            absolute bottom-0 left-0
            w-20 sm:w-28 md:w-32
            pointer-events-none select-none
            rounded-tr-lg border-t-2 border-r-2 border-white/20
          "
          draggable={false}
        />

        {/* Title */}
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          $WOJAK
        </h2>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="
                rounded-full border border-white/40
                px-5 py-2
                text-sm sm:text-base
                text-white/80
                hover:bg-white/10 hover:text-white
                transition-colors duration-200
              "
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-sm text-gray-400">
          © 2026 $WOJAK. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

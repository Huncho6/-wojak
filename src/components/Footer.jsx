function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-gray-200 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 group">
              <img
                src="https://res.cloudinary.com/dh60kpxg5/image/upload/v1768860961/WhatsApp_Image_2026-01-19_at_23.12.15_q3zjnp.jpg"
                alt="Gelios Logo"
                className="w-10 h-10 rounded-xl shadow-lg shadow-orange-500/30 object-cover"
              />
              <span className="text-xl font-bold bg-gradient-to-r from-gray-900 to-orange-600 bg-clip-text text-transparent">
                Gelios
              </span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Secure your digital assets with Gelios Entry Keys. Stake, earn
              rewards, and unlock exclusive features.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              <SocialIcon>
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M22.46 6c-.85.38-1.75.64-2.7.75 1-.6 1.76-1.53 2.12-2.65-.93.55-1.96.95-3.06 1.17-.88-.95-2.13-1.54-3.52-1.54-2.67 0-4.83 2.16-4.83 4.83 0 .38.04.75.13 1.1-4.02-.2-7.58-2.13-9.96-5.05-.42.72-.66 1.55-.66 2.44 0 1.68.85 3.16 2.15 4.03-.79-.02-1.54-.24-2.19-.6v.06c0 2.34 1.66 4.29 3.87 4.73-.4.11-.83.17-1.27.17-.31 0-.62-.03-.92-.08.62 1.94 2.42 3.35 4.55 3.39-1.67 1.31-3.77 2.09-6.05 2.09-.39 0-.78-.02-1.17-.07 2.18 1.4 4.77 2.21 7.55 2.21 9.05 0 14-7.5 14-14 0-.21 0-.42-.02-.63.96-.69 1.8-1.56 2.46-2.55z" />
                </svg>
              </SocialIcon>
              <SocialIcon>
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </SocialIcon>
              <SocialIcon>
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                </svg>
              </SocialIcon>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-gray-900 font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <FooterLink>Mint Key</FooterLink>
              <FooterLink>Inventory</FooterLink>
              <FooterLink>Staking</FooterLink>
              <FooterLink>Referrals</FooterLink>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-gray-900 font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <FooterLink>Documentation</FooterLink>
              <FooterLink>FAQ</FooterLink>
              <FooterLink>Support</FooterLink>
              <FooterLink>API</FooterLink>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="text-gray-900 font-semibold mb-4">Community</h3>
            <ul className="space-y-2">
              <FooterLink>Discord</FooterLink>
              <FooterLink>Twitter</FooterLink>
              <FooterLink>Telegram</FooterLink>
              <FooterLink>Blog</FooterLink>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mb-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm">
            © {currentYear} Gelios. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm">
            <a
              href="#"
              className="text-gray-600 hover:text-orange-600 transition-colors duration-200"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-gray-600 hover:text-orange-600 transition-colors duration-200"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-gray-600 hover:text-orange-600 transition-colors duration-200"
            >
              Cookie Policy
            </a>
          </div>
        </div>

        {/* Status Indicator */}
        <div className="mt-6 flex items-center justify-center gap-2">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/30 rounded-full">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-green-400 text-xs font-medium">
              All Systems Operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ children }) {
  return (
    <li>
      <a
        href="#"
        className="text-gray-600 hover:text-orange-600 text-sm transition-colors duration-200 flex items-center gap-2 group"
      >
        <span className="w-0 group-hover:w-1.5 h-1.5 bg-orange-400 rounded-full transition-all duration-200" />
        {children}
      </a>
    </li>
  );
}

function SocialIcon({ children }) {
  return (
    <a
      href="#"
      className="w-9 h-9 flex items-center justify-center rounded-lg bg-white text-gray-600 hover:text-orange-600 hover:bg-orange-50 hover:border-orange-400 border border-gray-300 transition-all duration-200 hover:scale-110"
    >
      {children}
    </a>
  );
}

export default Footer;

import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 5);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const links = [
    { to: "/", label: "Home", end: true },
    { to: "/about", label: "About Us" },
    { to: "/gallery", label: "Gallery" },
    { to: "/contact", label: "Contact" },
    { to: "/participants", label: "Participants List" },
  ];

  return (
    <>
      {/* NAVBAR */}
      <nav
        className={`bg-[#2E2E2E] shadow-[0px_0px_4px_0px_rgba(0,0,0,0.25)]
          flex items-center justify-between px-4 sm:px-6 md:px-6 relative z-50 transition-all duration-300 sticky top-0 w-full max-w-full
          ${scrolled ? "h-[56px] mt-4 rounded-[16px]" : "h-[72px] mt-0 rounded-none"}`}
        style={{ fontFamily: "Nunito, sans-serif" }}
      >
        {/* Logo */}
        <img
          src="/image 1 (2).jpg"
          alt="Logo"
          className="w-[40px] sm:w-[50px] h-[40px] sm:h-[50px] object-contain"
        />

        {/* Hamburger menu for mobile + medium */}
        <button
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="lg:hidden text-white focus:outline-none"
          onClick={() => setMenuOpen((s) => !s)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex gap-6 items-center">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.end}
                className={({ isActive }) => (isActive ? "text-white font-bold" : "text-white")}
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* MOBILE + MEDIUM MENU */}
      <div
        className={`lg:hidden fixed inset-0 z-40 transition-opacity duration-200 ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        aria-hidden={!menuOpen}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/50" onClick={() => setMenuOpen(false)} />

        {/* Panel */}
        <nav
          className="fixed top-16 left-0 right-0 bottom-0 rounded-t-lg bg-[#2E2E2E] p-4 overflow-y-auto shadow-lg max-w-full"
          role="menu"
          aria-label="Mobile menu"
        >
          {/* Close button */}
          <div className="flex justify-end">
            <button aria-label="Close menu" onClick={() => setMenuOpen(false)} className="text-white focus:outline-none">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Menu items */}
          <ul className="mt-2 flex flex-col gap-4 text-lg">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.end}
                  onClick={() => setMenuOpen(false)}
                  className="block text-white"
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Footer */}
          <div className="mt-6 text-sm text-white/70">© {new Date().getFullYear()}</div>
        </nav>
      </div>
    </>
  );
};

export default Navbar;

import React, { useEffect, useState } from "react";

interface NavbarProps {
  className?: string;
  activePath?: string;
}

export default function Navbar({ className = "", activePath }: NavbarProps) {
  const [currentPath, setCurrentPath] = useState("/");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const p = window.location.pathname.replace(/\/+$/, "") || "/";
      setCurrentPath(activePath || p);

      const handleScroll = () => {
        setScrolled(window.scrollY > 30);
      };
      handleScroll();
      window.addEventListener("scroll", handleScroll, { passive: true });
      return () => window.removeEventListener("scroll", handleScroll);
    }
  }, [activePath]);

  const navLinks = [
    { label: "HOME", href: "/" },
    { label: "RESORT", href: "/resorts" },
    { label: "EXPERIENCES", href: "/experiences" },
    { label: "FACILITIES", href: "/facilities" },
    { label: "GALLERY", href: "/gallery" },
    { label: "PRICING", href: "/pricing" },
    { label: "CONTACT", href: "/contact" },
  ];

  const isCurrent = (href: string) => {
    if (href === "/") return currentPath === "" || currentPath === "/";
    return currentPath === href || currentPath.startsWith(href + "/");
  };

  return (
    <header
      className={`gvk-navbar-wrapper fixed top-0 left-0 right-0 z-[10000] flex justify-center pointer-events-none px-[12px] sm:px-[16px] md:px-[24px] pt-[18px] md:pt-[26px] ${className}`}
    >
      <nav
        aria-label="Main Navigation"
        className={`gvk-navbar-pill pointer-events-auto flex items-center justify-between w-full max-w-[1240px] px-[18px] md:px-[28px] py-[8px] md:py-[10px] rounded-full transition-all duration-300 ${
          scrolled
            ? "bg-[#20242b]/95 backdrop-blur-md shadow-2xl border border-white/15"
            : "bg-[#20242b]/90 backdrop-blur-sm shadow-xl border border-white/10"
        }`}
      >
        {/* Brand Logo - Official GVK Resorts Logo (Non-clickable, no border/line) */}
        <div
          className="gvk-navbar-logo flex items-center shrink-0 cursor-default select-none pointer-events-none no-underline py-[2px]"
          aria-label="GVK Resorts Logo"
        >
          <img
            src="/assets/gvk-resorts-logo-white.png"
            alt="GVK Resorts"
            className="h-[36px] sm:h-[40px] md:h-[44px] w-auto object-contain pointer-events-none select-none"
          />
        </div>

        {/* Center Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-[22px] xl:gap-[28px] font-['Lora:Medium'] text-[13px] xl:text-[14px] tracking-[0.5px] uppercase">
          {navLinks.map((link) => {
            const active = isCurrent(link.href);
            return (
              <a
                key={link.href}
                href={link.href}
                className={`transition-colors duration-200 py-[4px] no-underline ${
                  active
                    ? "text-[#ffc881] font-semibold border-b-2 border-[#ffc881]"
                    : "text-white/90 hover:text-[#ffc881]"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        {/* Action Button: Book Now */}
        <div className="flex items-center gap-[12px]">
          <a
            href="/booking"
            className="hidden sm:inline-flex bg-white border border-solid border-white items-center px-[22px] md:px-[28px] py-[10px] md:py-[12px] rounded-[4px] gvk-button-52 no-underline cursor-pointer shadow-md hover:shadow-lg transition-all group"
          >
            <span className="font-['Lora:Medium'] font-medium text-[13px] md:text-[14px] text-[#20242b] group-hover:text-[#7c510a] whitespace-nowrap uppercase tracking-[0.5px] transition-colors">
              BOOK NOW →
            </span>
          </a>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden flex flex-col justify-center items-center w-[38px] h-[38px] rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer border border-white/20 transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <span className={`block w-[18px] h-[2px] bg-white transition-transform duration-200 ${mobileMenuOpen ? "rotate-45 translate-y-[5px]" : "mb-[4px]"}`} />
            <span className={`block w-[18px] h-[2px] bg-white transition-opacity duration-200 ${mobileMenuOpen ? "opacity-0" : "mb-[4px]"}`} />
            <span className={`block w-[18px] h-[2px] bg-white transition-transform duration-200 ${mobileMenuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          className="pointer-events-auto fixed inset-0 top-[72px] bg-black/70 backdrop-blur-md z-[9999] flex flex-col items-center pt-[24px] px-[20px] lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-full max-w-[360px] bg-[#20242b] border border-white/15 rounded-[16px] p-[24px] flex flex-col gap-[16px] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {navLinks.map((link) => {
              const active = isCurrent(link.href);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-[16px] font-['Lora:Medium'] tracking-[1px] uppercase py-[8px] border-b border-white/10 no-underline transition-colors ${
                    active ? "text-[#ffc881] font-semibold" : "text-white hover:text-[#ffc881]"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="/booking"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-[8px] bg-white text-[#20242b] hover:text-[#7c510a] text-center font-['Lora:Medium'] font-medium py-[14px] rounded-[4px] text-[14px] uppercase tracking-[1px] no-underline shadow-md transition-colors"
            >
              BOOK NOW →
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

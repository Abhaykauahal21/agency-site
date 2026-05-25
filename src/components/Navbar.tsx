"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const links = ["Home", "Agency", "Expertise", "Projects", "People", "Blog", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between transition-all duration-300 ${
        scrolled ? "bg-[#FDFDFD]/95 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      {/* Logo — solid dark circle with "a" */}
      <a href="/" className="flex-shrink-0" data-testid="link-logo">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ backgroundColor: "#1D1F22" }}
        >
          <span
            className="text-[#FDFDFD] font-black text-base leading-none"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            a
          </span>
        </div>
      </a>

      {/* Nav links — centered */}
      <div className="hidden md:flex items-center gap-7 absolute left-1/2 -translate-x-1/2">
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="text-[#1D1F22] hover:text-[#6C6F67] text-sm font-medium transition-colors duration-200"
            style={{ fontFamily: "var(--font-body)" }}
            data-testid={`link-nav-${link.toLowerCase()}`}
          >
            {link}
          </a>
        ))}
      </div>

      {/* CTA */}
      <div className="hidden md:block flex-shrink-0">
        <a
          href="#contact"
          className="inline-flex items-center gap-1.5 text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 hover:opacity-80"
          style={{ backgroundColor: "#1D1F22", color: "#FDFDFD", fontFamily: "var(--font-body)" }}
          data-testid="button-cta-nav"
        >
          Hire agency →
        </a>
      </div>

      {/* Mobile toggle */}
      <button
        className="md:hidden text-[#1D1F22]"
        onClick={() => setOpen(!open)}
        data-testid="button-menu-toggle"
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      {open && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#FDFDFD] border-b border-[#E3E7D5] py-6 px-8 flex flex-col gap-5">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-[#6C6F67] hover:text-[#1D1F22] text-base font-medium"
              onClick={() => setOpen(false)}
            >
              {link}
            </a>
          ))}
          <a
            href="#contact"
            className="text-sm font-semibold px-5 py-3 rounded-full text-center mt-2"
            style={{ backgroundColor: "#1D1F22", color: "#FDFDFD" }}
          >
            Hire agency →
          </a>
        </div>
      )}
    </nav>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import logo from "../../public/Bytgate-logo.png"
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, {
        y: -50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });
    });
    return () => ctx.revert();
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "Portfolio", href: "#" },
    { name: "Services", href: "#" },
    { name: "Pricing", href: "#" },
    { name: "Testimonials", href: "#" },
    { name: "Frequently Asked Questions", href: "#" },
    { name: "Contact us", href: "#" },
  ];

  return (
    <>
      <header
        ref={headerRef}
        className="max-w-[1400px] w-full mx-auto relative z-40"
      >
        <div className="md:mt-10 mt-6 mx-4 flex items-center justify-between px-5 py-4 md:px-6 md:w-[70%] border border-[#3D3D3D] bg-black rounded-2xl md:mx-auto">
          <div className="flex items-center gap-2 cursor-pointer">
            <Image src={logo} alt="Bytgate" className="w-28 md:w-32"/>
          </div>

          <nav className="hidden md:flex items-center gap-10 text-lg font-medium text-zinc-300">
            {navLinks.slice(0, 4).map((link) => (
              <a key={link.name} href={link.href} className="hover:text-white transition-colors">
                {link.name}
              </a>
            ))}
          </nav>

          <button className="hidden md:block px-8 py-2 border-2 border-white rounded-full text-base font-semibold text-gray-900 bg-white hover:bg-black hover:text-white transition-colors">
            Contact Us
          </button>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white p-1 hover:text-zinc-300 transition-colors"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open Menu"
          >
            <Menu size={28} />
          </button>
        </div>
      </header>

      {/* Full Screen Mobile Menu */}
      <div 
        className={`fixed inset-0 z-50 flex flex-col bg-[#111] overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        {/* Background Grid */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff1a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff1a_1px,transparent_1px)] bg-[size:60px_60px]"></div>
        </div>

        {/* Mobile Header Bar */}
        <div 
          className={`relative z-10 w-full mt-6 px-4 transition-all duration-700 delay-100 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isMobileMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-12 opacity-0"
          }`}
        >
          <div className="flex items-center justify-between px-5 py-4 border border-[#3D3D3D] bg-black rounded-2xl">
            <div className="flex items-center gap-2">
              <Image src={logo} alt="Bytgate" className="w-28"/>
            </div>
            <button 
              className="text-white p-1 hover:text-zinc-300 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close Menu"
            >
              <X size={28} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Links */}
        <div 
          className={`relative z-10 flex-1 flex flex-col items-center justify-center gap-10 px-4 overflow-y-auto py-10 pb-20 transition-all duration-700 delay-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          }`}
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-zinc-300 hover:text-white text-[17px] font-medium transition-colors text-center tracking-wide"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}

"use client";

import { useEffect, useState } from "react";
import { Search, Menu } from "lucide-react";
import Logo from "../../assets/icons/Sigma Logo Dark.svg";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-md"
          : "sigma-header border-b border-white/20"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="h-[78px] flex items-center justify-between">

          {/* Logo */}
          <img
            src={Logo.src}
            alt="logo"
            className="sigma-logo"
          />

          {/* Menu */}
          <nav className="hidden lg:flex items-center gap-10 sigma-menu-items">
            <a className="text-[13px] font-medium">Services</a>
            <a className="text-[13px] font-medium">Industry</a>
            <a className="text-[13px] font-medium">Competency</a>
            <a className="text-[13px] font-medium">Insights</a>
            <a className="text-[13px] font-medium">Company</a>
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-6">
            <Search size={20} strokeWidth={1.8} className="search-icon" />
            <Menu size={22} strokeWidth={1.8} className="menu-icon" />
          </div>

        </div>
      </div>
    </header>
  );
}
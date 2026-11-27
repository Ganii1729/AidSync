import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Login from "./Login";
import ApplyNow from "./ApplyNow";
import { Link } from "react-router-dom";

const BrandMark = () => (
  <svg
    width="36"
    height="36"
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="shrink-0"
  >
    <defs>
      <linearGradient id="aidSyncNavGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#2563EB" />
        <stop offset="100%" stopColor="#0D9488" />
      </linearGradient>
    </defs>
    <rect width="40" height="40" rx="10" fill="url(#aidSyncNavGrad)" />
    <circle cx="14" cy="15" r="3.2" fill="#FFFFFF" />
    <circle cx="26" cy="15" r="3.2" fill="#FDE68A" />
    <path
      d="M11 26C13.5 21.5 17 20 20 20C23 20 26.5 21.5 29 26"
      stroke="#FFFFFF"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path
      d="M16 29C17.5 27 18.8 26.2 20 26.2C21.2 26.2 22.5 27 24 29"
      stroke="#FDE68A"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isApplyNowOpen, setIsApplyNowOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const navLinks = [
    { name: "About Us", href: "#about" },
    { name: "Programs", href: "#programs" },
    { name: "Impact", href: "#impact" },
    { name: "Our Team", href: "#team" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "bg-white shadow-lg py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a href="#top" className="flex items-center group">
          <BrandMark />
          <span className="ml-2.5 text-lg font-bold text-slate-900 group-hover:text-blue-600 transition duration-300">
            AidSync
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              className="text-slate-600 hover:text-blue-600 transition duration-300 transform hover:scale-105"
              style={{ animation: `fadeIn 0.5s ease-out ${index * 0.1}s both` }}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <Link
            to="/login"
            className="flex items-center gap-2 text-slate-600 hover:text-blue-600 transition duration-300 transform hover:scale-105"
          >
            Login
          </Link>
          <button
            onClick={() => setIsApplyNowOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition"
          >
            Apply Now
          </button>
          {isApplyNowOpen && <ApplyNow onClose={() => setIsApplyNowOpen(false)} />}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-slate-900 transition duration-300 transform hover:scale-110"
          onClick={toggleMobileMenu}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu with Slide Animation */}
      <div
        className={`md:hidden absolute w-full bg-white shadow-lg transition-all duration-500 ${
          mobileMenuOpen ? "opacity-100 max-h-screen py-6" : "opacity-0 max-h-0 overflow-hidden"
        }`}
      >
        <nav className="flex flex-col space-y-4 px-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-slate-700 hover:text-blue-600 py-2 transition duration-300 transform hover:scale-105"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="flex flex-col space-y-3 mt-2">
            <Link
              to="/login"
              className="flex items-center gap-2 text-slate-600 hover:text-blue-600 transition duration-300 transform hover:scale-105"
            >
              Login
            </Link>
            <button
              onClick={() => setIsApplyNowOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition"
            >
              Apply Now
            </button>
          </div>
        </nav>
      </div>

      {/* Modals */}
      {isLoginOpen && <Login onClose={() => setIsLoginOpen(false)} />}
      {isApplyNowOpen && <ApplyNow onClose={() => setIsApplyNowOpen(false)} />}
    </header>
  );
};

export default Navbar;
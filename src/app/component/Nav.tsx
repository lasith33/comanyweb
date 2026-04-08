"use client";
import Link from 'next/link';
import { useState, useEffect } from 'react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Detect scroll to add background or shadow
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 py-4 transition-all duration-300 ${
        scrolled ? "bg-[#0a192f] shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo/Company Name */}
        <Link href="/" className="text-3xl font-bold text-white tracking-wider">
          <span className="text-white">ORIE</span>
          <span className="text-white ml-2">WEBS</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex space-x-8 text-white text-lg">
          <Link href="#home" className="hover:text-purple-400 transition">
            Home
          </Link>
          <Link href="#about" className="hover:text-purple-400 transition">
            About
          </Link>
          <Link href="#feature" className="hover:text-purple-400 transition">
            Feature
          </Link>
          <Link href="#roadmap" className="hover:text-purple-400 transition">
            Roadmap
          </Link>
        </nav>

        {/* Connect Wallet Button */}
        <button className="hidden lg:block bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-6 rounded-full transition duration-300">
          Connect US
        </button>

        {/* Mobile Menu Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile Menu (Optional) */}
      {/* You can add your mobile menu here */}
    </header>
  );
};

export default Header;

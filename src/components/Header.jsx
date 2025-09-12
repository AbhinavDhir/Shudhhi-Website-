import React, { useState } from "react";
import { Link } from "react-router-dom";
import About from "../pages/About";
import Contact from "../pages/Contact";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Link to="/">
              <img
                className="h-8 w-8"
                src="/logo.png"
                alt="Shuddhi Logo"
              />
            </Link>
            <Link to="/" className="text-2xl font-bold text-gray-900">
              Shudhhi
            </Link>
          </div>

          {/* Navigation Links (Desktop) */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/features" className="text-gray-600 hover:text-blue-600">
              Features
            </Link>
            <Link to="/about" className="text-gray-600 hover:text-blue-600">
              About
            </Link>
            <Link to="/contact" className="text-gray-600 hover:text-blue-600">
              Contact
            </Link>
            <Link to="/dash" className="text-gray-600 hover:text-blue-600">
              Dashboard
            </Link>
          </nav>

          {/* Buttons (Desktop) */}
          <div className="hidden md:flex items-center space-x-3">
            <Link
              to="/signup"
              className="px-6 py-2 min-w-[120px] text-center text-white bg-blue-600 border border-blue-600 rounded-3xl hover:bg-blue-900"
            >
              Signup
            </Link>
            <Link
              to="/downloads"
              className="px-6 py-2 min-w-[120px] text-center text-white bg-blue-600 border border-blue-600 rounded-3xl hover:bg-blue-900"
            >
              Download Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden"
          >
            {isMenuOpen ? (
              // Close Icon
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="6" y1="18" x2="18" y2="6" />
              </svg>
            ) : (
              // Hamburger Icon
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="18" x2="20" y2="18" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu (Dropdown) */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 space-y-4">
            <Link
              to="/features"
              onClick={() => setIsMenuOpen(false)}
              className="block text-gray-600 hover:text-blue-600"
            >
              Features
            </Link>
            <Link
              to="/about"
              onClick={() => setIsMenuOpen(false)}
              className="block text-gray-600 hover:text-blue-600"
            >
              About
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="block text-gray-600 hover:text-blue-600"
            >
              Contact
            </Link>
            <div className="flex flex-col space-y-3">
              <Link
                to="/signup"
                onClick={() => setIsMenuOpen(false)}
                className="px-6 py-2 text-center text-white bg-blue-600 border border-blue-600 rounded-3xl hover:bg-blue-900"
              >
                Signup
              </Link>
              <Link
                to="/downloads"
                onClick={() => setIsMenuOpen(false)}
                className="px-6 py-2 text-center text-white bg-blue-600 border border-blue-600 rounded-3xl hover:bg-blue-900"
              >
                Download Now
              </Link>
            </div>
          </div>
        )}

        {/* Hidden About + Contact */}
        <div className="hidden">
          <About />
          <Contact />
        </div>
      </div>
    </header>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import About from '../pages/About';
import Contact from '../pages/Contact';

export default function Header() {
  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Link to="/">
              <img className="h-8 w-8 text-blue-500" src="../public/logo.png" alt="Shuddhi Logo" />
            </Link>
            <Link to="/" className="text-2xl font-bold text-gray-900">
              Shudhhi
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/features"
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              Features
            </Link>
            <Link
              to="/about"
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <Link
              to="/signup"
              className="px-6 py-2 min-w-[120px] text-center text-white bg-blue-600 border border-blue-600 rounded-3xl active:text-blue-500 hover:bg-blue-900"
            >
              Signup
            </Link>
            <Link
              to="/downloads"
              className="px-6 py-2 min-w-[120px] text-center text-white bg-blue-600 border border-blue-600 rounded-3xl active:text-blue-500 hover:bg-blue-900"
            >
              Download Now
            </Link>
          </div>

          {/* Mobile Menu */}
          <button className="md:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
            >
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="6" y2="6" />
              <line x1="4" x2="20" y1="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Hidden About + Contact */}
        <div className="hidden">
          <About />
          <Contact />
        </div>
      </div>
    </header>
  );
}

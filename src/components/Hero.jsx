import React from 'react';
import { Link } from 'react-router';
export default function Hero() {
  return (
    <section className="gradient-bg">
      <div className="container mx-auto px-6 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-4">
              Ultimate Data Erasure.
              <span className="block text-blue-600">Absolute Privacy.</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto md:mx-0">
              Securely wipe drives beyond recovery with our industry-leading software, ensuring your sensitive data is permanently destroyed.
            </p>
            <div className="flex justify-center md:justify-start space-x-4">
              <Link to="/downloads" className="bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                Download for Free
              </Link>
              <Link to="/about" className="bg-white text-gray-700 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 border border-gray-200">
                Learn More
              </Link>
            </div>
          </div>
          <div className="flex justify-center hero-glow">
            {/* SVG Illustration */}
            <svg className="w-full max-w-md" viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="shieldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: '#4f84ff', stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: '#3b71e8', stopOpacity: 1 }} />
                </linearGradient>
              </defs>
              <g transform="translate(20, 10)">
                <circle cx="80" cy="70" r="60" fill="rgba(255,255,255,0.7)" stroke="#dbeafe" strokeWidth="4" />
                <circle cx="80" cy="70" r="15" fill="#a5b4fc" />
                <path d="M 30 40 C 50 20, 110 20, 130 40" stroke="#a5b4fc" strokeWidth="2" fill="none" strokeLinecap="round" />
                <path d="M 25 55 C 45 35, 115 35, 135 55" stroke="#a5b4fc" strokeWidth="2" fill="none" strokeLinecap="round" />
                <path d="M 25 85 C 45 105, 115 105, 135 85" stroke="#a5b4fc" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
                <path d="M 30 100 C 50 120, 110 120, 130 100" stroke="#a5b4fc" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
                <path d="M 130 50 L 130 80 C 130 110, 100 130, 100 130 C 100 130, 70 110, 70 80 L 70 50 L 100 35 Z" fill="url(#shieldGradient)" transform="translate(45, -20) rotate(15 100 82.5)" stroke="#3B82F6" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
                <path d="M85 75 L95 85 L110 70" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" transform="translate(45, -20) rotate(15 100 82.5)" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

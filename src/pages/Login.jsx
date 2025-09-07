import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom"; // ✅ fix import

const images = [
  "https://via.placeholder.com/600x400",
  "https://via.placeholder.com/600x400?text=Image+2",
  "https://via.placeholder.com/600x400?text=Image+3",
];

const Login = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-rotate images every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white rounded-lg shadow-lg flex max-w-4xl w-full">
        {/* Left Section - Image Carousel */}
        <div className="w-1/2 relative hidden md:block">
          <div
            className="h-full rounded-l-lg overflow-hidden bg-cover bg-center flex items-end p-6 transition-all duration-700"
            style={{
              backgroundImage: `url("${images[currentIndex]}")`,
              backgroundRepeat: "no-repeat",
              backgroundSize: "cover",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-70 rounded-l-lg"></div>
            <h2 className="relative z-10 text-white text-3xl font-bold">
              Engage users with vibrant visuals.
            </h2>
          </div>

          {/* Dots Navigation */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
            {images.map((_, index) => (
              <span
                key={index}
                className={`h-2 w-2 rounded-full ${
                  currentIndex === index
                    ? "bg-white"
                    : "bg-white opacity-50"
                }`}
              ></span>
            ))}
          </div>
        </div>

        {/* Right Section - Sign In Form */}
        <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-2">Sign In</h2>
          <p className="text-gray-600 mb-8">
            Don't have an account?{" "}
            <Link to="/signup" className="text-blue-600 hover:underline">
              Sign up
            </Link>
          </p>

          <form>
            <div className="mb-4">
              <input
                type="email"
                placeholder="Email"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="mb-6">
              <input
                type="password"
                placeholder="Password"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;

import React from "react";
import { FaWindows, FaApple, FaAndroid, FaLinux } from "react-icons/fa";

const Downloads = () => {
    const handleNotification = (platform) => () => {
        alert(`Download for ${platform} has started. Stay tuned!`);
    }
  return (
    <>
      <section className="text-center py-12 px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
          <span>Ultimate&nbsp;</span>
          <span className="text-blue-500">Data Erasure.</span>
          <br />
          <span className="text-gray-900">with Absolute Privacy.</span>
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Securely wipe drives beyond recovery with our industry-leading
          software, ensuring your sensitive data is{" "}
          <br className="hidden sm:inline" /> permanently destroyed.
        </p>
        <button
          aria-label="Download Shudhhi"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg inline-flex items-center space-x-2 shadow-md transition duration-300 ease-in-out"
        >
          <FaWindows className="w-5 h-5" />
          <span>Download Now</span>
        </button>
      </section>

      {/* Download Options */}
      <section className="container mx-auto px-4 py-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Windows Card */}
        <div className="bg-blue-600 text-white rounded-lg shadow-lg p-8 flex flex-col justify-between">
          <div>
            <FaWindows className="w-10 h-10 mb-4" />
            <p className="text-sm font-light uppercase opacity-80">Desktop</p>
            <h3 className="text-3xl font-bold mb-4">Windows</h3>
            <p className="text-sm opacity-90 mb-8">
              Stay ahead with quick, adaptable communication strategies for
              evolving business landscapes.
            </p>
          </div>
          <button
            onClick={handleNotification("Windows")}
            aria-label="Download for Windows"
            className="border border-white text-white font-semibold py-3 px-6 rounded-lg inline-flex items-center space-x-2 hover:bg-white hover:text-blue-600 transition duration-300 ease-in-out"
          >
            <FaWindows className="w-5 h-5" />
            <span>Download</span>
          </button>
        </div>

        {/* Mac Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 flex flex-col justify-between">
          <div>
            <FaApple className="w-10 h-10 text-gray-700 mb-4" />
            <p className="text-sm font-light uppercase text-gray-500">Desktop</p>
            <h3 className="text-3xl font-bold text-gray-800 mb-4">Mac</h3>
            <p className="text-sm text-gray-600 mb-8">
              Stay ahead with quick, adaptable communication strategies for
              evolving business landscapes.
            </p>
          </div>
          <button
            onClick={handleNotification("Mac")}
            aria-label="Download for Mac"
            className="bg-gray-800 text-white font-semibold py-3 px-6 rounded-lg inline-flex items-center space-x-2 hover:bg-gray-700 transition duration-300 ease-in-out"
          >
            <FaApple className="w-5 h-5" />
            <span>Download Now</span>
          </button>
        </div>

        {/* Linux Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 flex flex-col justify-between">
          <div>
            <FaLinux className="w-10 h-10 text-gray-700 mb-4" />
            <p className="text-sm font-light uppercase text-gray-500">
              Desktop
            </p>
            <h3 className="text-3xl font-bold text-gray-800 mb-4">Linux</h3>
            <p className="text-sm text-gray-600 mb-8">
              Stay ahead with quick, adaptable communication strategies for
              evolving business landscapes.
            </p>
          </div>
          <button
            onClick={handleNotification("Linux")}
            aria-label="Download for Linux"
            className="bg-gray-800 text-white font-semibold py-3 px-6 rounded-lg inline-flex items-center space-x-2 hover:bg-gray-700 transition duration-300 ease-in-out"
          >
            <FaLinux className="h-5 w-5" />
            <span>Download Now</span>
          </button>
        </div>
      </section>
    </>
  );
};

export default Downloads;

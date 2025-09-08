import React from "react";

export default function Features() {
  const features = [
    {
      title: "Multi-OS Support",
      description: "Works seamlessly on Windows, macOS, and Linux systems.",
      image: "../public/features1.png",
      reverse: false,
    },
    {
      title: "Advanced Algorithms",
      description: "Utilizes DoD 5220.22-M, Gutmann, and other secure wipe methods.",
      image: "../public/features2.png",
      reverse: true,
    },
    {
      title: "Detailed Reports",
      description: "Generate certified, tamper-proof reports for audit and compliance.",
      image: "../public/features3.png",
      reverse: false,
    },
    {
      title: "Simultaneous Wiping",
      description: "Performs data wiping on multiple drives at once, saving time and resources.",
      image: "../public/features4.png",
      reverse: true,
    },
  ];

  return (
    <section className="bg-gray-50 py-16 sm:py-24 lg:py-32"> {/* Adjusted padding */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"> {/* Wider container */}
        <div className="text-center mb-16"> {/* Centered heading with more margin */}
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl"> {/* Larger, bolder heading */}
            Powerful Features
          </h1>
          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto"> {/* Subtitle for context */}
            Explore the core capabilities that make our solution stand out.
          </p>
        </div>

        <div className="space-y-20"> {/* Increased vertical spacing between feature blocks */}
          {features.map((feature, index) => (
            <div
              key={index}
              className={`flex flex-col items-center gap-12 lg:gap-16 ${ // Increased gap
                feature.reverse ? "lg:flex-row-reverse" : "lg:flex-row" // Using lg for reversal
              }`}
            >
              {/* Image */}
              <div className="lg:w-1/2 w-full flex justify-center"> {/* Image takes half width on large screens, centered */}
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full max-w-md rounded-2xl shadow-xl transition-transform duration-500 hover:scale-105" // Larger image, rounded, shadowed, with hover effect
                />
              </div>

              {/* Text */}
              <div className="lg:w-1/2 w-full text-center lg:text-left"> {/* Text takes half width on large screens */}
                <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-6"> {/* Larger, bolder title */}
                  {feature.title}
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed max-w-xl lg:max-w-none mx-auto"> {/* Improved text style */}
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
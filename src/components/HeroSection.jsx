import React from "react";
import assets from "../assets/assets";

const HeroSection = () => {
  return (
    <section className="relative bg-gray-50 py-[80px] md:py-[120px] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col-reverse lg:flex-row items-center gap-10">
        {/* Text Column */}
        <div className="flex-1 text-center lg:text-left space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-3 bg-white px-4 py-2 rounded-full shadow-sm hover:shadow-md transition animate-fadeInDown">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <img
                  key={i}
                  src={assets.group_profile}
                  alt={`user-${i}`}
                  className="w-6 h-6 rounded-full border-2 border-white transition-transform duration-300 hover:scale-110"
                />
              ))}
            </div>
            <span className="text-sm text-gray-700 font-medium">
              Trusted by 10k+ people
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight animate-fadeInLeft">
            Turning imagination into <br />
            <span className="bg-gradient-to-r from-blue-500 to-blue-700 text-transparent bg-clip-text inline-block -rotate-[1deg]">
              digital
            </span>{" "}
            impact.
          </h1>

          {/* Subtext */}
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-md mx-auto lg:mx-0 animate-fadeInLeft delay-150">
            Creating meaningful connections and turning big ideas into interactive digital experiences.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-6 justify-center lg:justify-start animate-fadeInLeft delay-300">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-full font-medium shadow-md hover:bg-blue-700 hover:shadow-lg transition">
              Get Started
            </button>
            <button className="px-6 py-3 bg-white text-blue-600 border border-blue-600 rounded-full font-medium shadow-md hover:bg-blue-50 transition">
              Learn More
            </button>
          </div>
        </div>

        {/* Image Column */}
        <div className="flex-1 relative animate-fadeInRight w-full lg:w-auto">
          <div className="w-full h-64 sm:h-80 md:h-96 lg:h-[500px] rounded-3xl overflow-hidden shadow-lg transform transition-transform duration-700 hover:scale-[1.03] mx-auto lg:mx-0">
            <img
              src={assets.hero_img}
              alt="hero"
              className="w-full h-full object-cover"
            />
            <div className="absolute -bottom-10 right-0 w-32 sm:w-40 h-32 sm:h-40 bg-gradient-to-br from-blue-100 to-transparent rounded-full opacity-30 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes fadeInLeft {
            from { opacity: 0; transform: translateX(-40px); }
            to { opacity: 1; transform: translateX(0); }
          }
          @keyframes fadeInRight {
            from { opacity: 0; transform: translateX(40px); }
            to { opacity: 1; transform: translateX(0); }
          }
          @keyframes fadeInDown {
            from { opacity: 0; transform: translateY(-20px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .animate-fadeInLeft {
            animation: fadeInLeft 0.8s ease forwards;
          }
          .animate-fadeInRight {
            animation: fadeInRight 0.8s ease forwards;
          }
          .animate-fadeInDown {
            animation: fadeInDown 0.8s ease forwards;
          }

          .delay-150 { animation-delay: 0.15s; }
          .delay-300 { animation-delay: 0.3s; }
        `}
      </style>
    </section>
  );
};

export default HeroSection;
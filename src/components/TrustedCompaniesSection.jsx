import React from "react";
import { company_logos } from "../assets/assets";

const TrustedCompaniesSection = () => {
  return (
    <section className="bg-gradient-to-b from-gray-50 to-purple-50 py-20 flex flex-col items-center">
      
      {/* heading */}
      <p className="text-gray-400 text-lg md:text-xl text-center mb-8 font-semibold">
        Trusted by Leading Companies
      </p>

      
      <div className="w-full overflow-hidden relative">
        <div className="flex gap-12 animate-scroll">
          
          {/* logos */}
          {company_logos.map((logo, i) => (
            <div key={i} className="min-w-[100px] flex items-center justify-center">
              <img
                src={logo}
                alt={`company-${i}`}
                className="h-10 opacity-70 hover:opacity-100 transition-opacity"
              />
            </div>
          ))}

          
          {company_logos.map((logo, i) => (
            <div key={`copy-${i}`} className="min-w-[100px] flex items-center justify-center">
              <img
                src={logo}
                alt={`company-copy-${i}`}
                className="h-10 opacity-70 hover:opacity-100 transition-opacity"
              />
            </div>
          ))}

        </div>
      </div>

      
      <style>
        {`
          @keyframes scroll {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }

          .animate-scroll {
            display: flex;
            min-width: max-content;
            animation: scroll 20s linear infinite;
          }
        `}
      </style>
    </section>
  );
};

export default TrustedCompaniesSection;
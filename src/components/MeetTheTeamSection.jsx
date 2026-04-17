import React, { useRef } from "react";
import { teamData } from "../assets/assets";

 
const TeamMemberCard = ({ name, title, image }) => {
  return (
    <div className="relative bg-white/30 backdrop-blur-md border border-gray-200 rounded-2xl flex flex-col items-center text-center p-6 min-w-[200px] md:min-w-[220px] transition-transform duration-500 transform-gpu hover:scale-105 hover:shadow-2xl hover:-translate-y-1 cursor-pointer">
       
      <div className="absolute top-0 left-0 w-full h-1 rounded-t-2xl bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400" />

      <div className="w-24 h-24 md:w-28 md:h-28 mb-3 overflow-hidden rounded-full border-2 border-white shadow-sm">
        <img src={image} alt={name} className="w-full h-full object-cover" />
      </div>

      <h3 className="text-base md:text-lg font-semibold text-gray-900">{name}</h3>
      <p className="text-sm md:text-base text-gray-400">{title}</p>
    </div>
  );
};

const MeetTheTeamSection = () => {
  const carouselRef = useRef(null);

  
  const scroll = (direction) => {
    const container = carouselRef.current;
    if (!container) return;

    const cardWidth = container.querySelector("div").clientWidth + 32; // card width + gap
    const scrollAmount = direction === "left" ? -cardWidth : cardWidth;

    container.scrollBy({
      left: scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-gradient-to-b from-white to-purple-50 py-16 px-4 md:px-12 relative">
      {/* heading */}
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Meet the team</h2>
        <p className="text-sm md:text-base text-gray-600">
          A passionate team of digital experts dedicated to your brand’s success.
        </p>
      </div>

      
      <div className="relative">
        {/* left arrow */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-purple-500 hover:bg-purple-600 text-white p-3 rounded-full shadow-lg z-10 transition hover:scale-110"
        >
          ←
        </button>

        {/* right arrow */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-purple-500 hover:bg-purple-600 text-white p-3 rounded-full shadow-lg z-10 transition hover:scale-110"
        >
          →
        </button>

         
        <div
          ref={carouselRef}
          className="flex gap-6 md:gap-8 overflow-x-auto scroll-smooth no-scrollbar snap-x snap-mandatory cursor-grab"
          style={{ maxWidth: "100%" }}
        >
          {teamData.map((member, i) => (
            <div key={i} className="snap-start flex-shrink-0">
              <TeamMemberCard name={member.name} title={member.title} image={member.image} />
            </div>
          ))}
        </div>
      </div>

       
      <style>
        {`
          .no-scrollbar::-webkit-scrollbar { display: none; }
          .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        `}
      </style>
    </section>
  );
};

export default MeetTheTeamSection;
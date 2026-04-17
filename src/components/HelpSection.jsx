import React, { useEffect, useRef } from "react";

const services = [
  {
    title: "Advertising",
    description:
      "We turn bold ideas into powerful digital solutions that connect, engage...",
  },
  {
    title: "Content Marketing",
    description: "We help you execute your plan and deliver results.",
  },
  {
    title: "Content Writing",
    description: "We help you create a marketing strategy that drives results.",
  },
  {
    title: "Social Media",
    description:
      "We help you build a strong social media presence and engage with your audience.",
  },
];

const HelpSection = () => {
  const refs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.remove("opacity-0", "translate-y-10");
          entry.target.classList.add("opacity-100", "translate-y-0");
        });
      },
      { threshold: 0.2 }
    );

    refs.current.forEach((el) => el && observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-20 px-6 md:px-12">
      {/* heading */}
      <div
        ref={(el) => (refs.current[0] = el)}
        className="max-w-3xl mx-auto text-center mb-12 opacity-0 translate-y-10 transition-all duration-700"
        style={{ transitionDelay: "0.1s" }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          How can we help?
        </h2>
        <p className="text-base md:text-lg text-gray-600">
          From strategy to execution, we craft digital solutions that move your
          business forward.
        </p>
      </div>

      {/* cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((item, i) => (
          <div
            key={i}
            ref={(el) => (refs.current[i + 1] = el)}
            className="relative bg-white/30 backdrop-blur-md border border-gray-200 rounded-2xl p-6 opacity-0 translate-y-10 transition-all duration-700 cursor-pointer transform-gpu perspective-1000 hover:scale-105 hover:shadow-[0_20px_40px_rgba(0,0,0,0.15)]"
            style={{ transitionDelay: `${0.15 * (i + 1)}s` }}
            onMouseMove={(e) => {
              const card = e.currentTarget;
              const rect = card.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              const centerX = rect.width / 2;
              const centerY = rect.height / 2;
              const rotateX = ((y - centerY) / centerY) * 6; // slightly stronger tilt
              const rotateY = ((x - centerX) / centerX) * -6;
              card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
            }}
            onMouseLeave={(e) => {
              const card = e.currentTarget;
              card.style.transform = `rotateX(0deg) rotateY(0deg) scale(1)`;
            }}
          >
            {/* gradient top line */}
            <div className="absolute top-0 left-0 w-full h-1 rounded-t-2xl bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400" />

            <h3 className="mt-4 text-lg md:text-xl font-semibold text-gray-900 mb-2">
              {item.title}
            </h3>
            <p className="text-sm md:text-base text-gray-700">{item.description}</p>

            {/* optional icon / flair */}
            <div className="absolute bottom-4 right-4 w-3 h-3 rounded-full bg-blue-400 animate-bounce" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default HelpSection;
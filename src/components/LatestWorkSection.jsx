import React, { useEffect, useRef } from "react";
import workMobileApp from "../assets/work_mobile_app.png";
import workFitnessApp from "../assets/work_fitness_app.png";
import dashboard from "../assets/work_dashboard_management.png";

const projects = [
  {
    title: "Mobile App Marketing",
    image: workMobileApp,
    desc: "We turn bold ideas into powerful digital solutions that connect, engage, and convert users.",
  },
  {
    title: "Dashboard Management",
    image: dashboard,
    desc: "We help you execute your plan and deliver results efficiently.",
  },
  {
    title: "Fitness App Promotion",
    image: workFitnessApp,
    desc: "We help you create a marketing strategy that drives results.",
  },
];

const LatestWorkSection = () => {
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
    <section className="bg-white py-20 px-6 md:px-12">
      {/* heading */}
      <div
        ref={(el) => (refs.current[0] = el)}
        className="max-w-3xl mx-auto text-center mb-12 opacity-0 translate-y-10 transition-all duration-700"
        style={{ transitionDelay: "0.1s" }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Our Latest Work
        </h2>
        <p className="text-base md:text-lg text-gray-600">
          From strategy to execution, we craft digital solutions that move your business forward.
        </p>
      </div>

      {/* projects */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((item, i) => (
          <div
            key={i}
            ref={(el) => (refs.current[i + 1] = el)}
            className="bg-white rounded-xl shadow-sm overflow-hidden cursor-pointer opacity-0 translate-y-10 transition-all duration-700 transform-gpu perspective-1000 hover:shadow-2xl hover:scale-[1.03]"
            style={{ transitionDelay: `${0.15 * (i + 1)}s` }}
            onMouseMove={(e) => {
              const card = e.currentTarget;
              const rect = card.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              const centerX = rect.width / 2;
              const centerY = rect.height / 2;
              const rotateX = ((y - centerY) / centerY) * 5; // tilt intensity
              const rotateY = ((x - centerX) / centerX) * -5;
              card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
            }}
            onMouseLeave={(e) => {
              const card = e.currentTarget;
              card.style.transform = `rotateX(0deg) rotateY(0deg) scale(1)`;
            }}
          >
            <div className="relative w-full h-56 md:h-64 bg-gray-200 overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 ease-in-out transform hover:scale-[1.05]"
              />
             
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-20 transition-opacity duration-500" />
            </div>

            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-sm md:text-base text-gray-600 flex-1">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LatestWorkSection;
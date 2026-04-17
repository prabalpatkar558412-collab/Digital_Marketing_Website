import React, { useState, useRef, useEffect } from "react";
import assets from "../assets/assets";

const FooterSection = ({ scrollToSection, refs }) => {
  const { heroRef, servicesRef, workRef, contactRef } = refs;

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");  
  const [toast, setToast] = useState({ message: "", type: "" });  
  const footerRef = useRef(null);
  const [activeSection, setActiveSection] = useState("Home");
  const [showTopBtn, setShowTopBtn] = useState(false);

   
  const handleSubscribe = (e) => {
    e.preventDefault();
    setStatus("loading");

    setTimeout(() => {
      if (Math.random() > 0.1) {
        setStatus("success");
        setEmail("");
        setToast({ message: "Subscribed successfully!", type: "success" });
      } else {
        setStatus("error");
        setToast({ message: "Something went wrong.", type: "error" });
      }

      setStatus("");
      setTimeout(() => setToast({ message: "", type: "" }), 4000); // auto dismiss toast
    }, 1500);
  };
 
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        footerRef.current.classList.add("opacity-100", "translate-y-0");
      },
      { threshold: 0.2 }
    );
    if (footerRef.current) observer.observe(footerRef.current);
    return () => observer.disconnect();
  }, []);

  // Highlight nav based on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const sections = [
        { name: "Home", ref: heroRef },
        { name: "Services", ref: servicesRef },
        { name: "Our Work", ref: workRef },
        { name: "Contact", ref: contactRef },
      ];

      for (let sec of sections) {
        if (sec.ref.current) {
          const top = sec.ref.current.offsetTop - 100;
          const bottom = top + sec.ref.current.offsetHeight;
          if (scrollY >= top && scrollY < bottom) {
            setActiveSection(sec.name);
          }
        }
      }

      setShowTopBtn(scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [heroRef, servicesRef, workRef, contactRef]);

  const navLinks = [
    { label: "Home", ref: heroRef },
    { label: "Services", ref: servicesRef },
    { label: "Our Work", ref: workRef },
    { label: "Contact", ref: contactRef },
  ];

  const linkClass = (label) =>
    `relative cursor-pointer text-gray-700 md:text-gray-900 
    before:absolute before:-bottom-1 before:left-0 before:w-0 before:h-[2px] 
    before:bg-purple-500 before:transition-all hover:before:w-full transition-colors ${
      activeSection === label ? "font-semibold" : ""
    }`;

  return (
    <footer
      ref={footerRef}
      className="bg-gray-100 text-gray-900 py-16 px-6 md:px-12 opacity-0 translate-y-6 transition-all duration-700 relative"
    >
      {/* top */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
        {/* logo */}
        <div className="flex items-center cursor-pointer" onClick={() => scrollToSection(heroRef)}>
          <img src={assets.logo} alt="logo" className="w-24 md:w-32 object-contain" />
        </div>

        {/* nav */}
        <nav className="flex flex-wrap gap-4 md:gap-6 md:justify-end">
          {navLinks.map((link, i) => (
            <span
              key={i}
              className={linkClass(link.label)}
              onClick={() => scrollToSection(link.ref)}
            >
              {link.label}
            </span>
          ))}
        </nav>
      </div>

      {/* newsletter */}
      <div className="max-w-4xl mx-auto mb-12">
        <h3 className="text-xl md:text-2xl font-semibold mb-2">Subscribe to our newsletter</h3>
        <p className="text-gray-700 mb-4">
          The latest news, articles, and resources, sent to your inbox weekly.
        </p>

        <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 relative">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 px-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 transition hover:shadow-md"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className={`px-6 py-3 rounded-lg bg-purple-500 hover:bg-purple-600 text-white font-medium transition hover:shadow-lg w-full sm:w-auto ${
              status === "loading" ? "opacity-70 cursor-not-allowed animate-pulse" : ""
            }`}
          >
            {status === "loading" ? "Subscribing..." : "Subscribe →"}
          </button>
        </form>
      </div>

      {/* divider */}
      <div className="border-t border-gray-300 mb-6" />

      {/* bottom */}
      <div className="max-w-6xl mx-auto text-center text-sm text-gray-600">
        © 2025 Prabal Patkar. All rights reserved.
      </div>

      {/* Back to Top */}
      {showTopBtn && (
        <button
          onClick={() => heroRef.current.scrollIntoView({ behavior: "smooth" })}
          className="fixed bottom-8 right-8 bg-purple-500 hover:bg-purple-600 text-white p-3 rounded-full shadow-lg transition hover:scale-110"
        >
          ↑
        </button>
      )}

       
      {toast.message && (
        <div
          className={`fixed bottom-20 right-8 px-6 py-3 rounded-lg shadow-lg text-white font-medium transition-all transform-gpu animate-fadeIn ${
            toast.type === "success" ? "bg-green-500" : "bg-red-500"
          }`}
        >
          {toast.message}
        </div>
      )}

      {/* animations */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeIn { animation: fadeIn 0.5s ease forwards; }
        `}
      </style>
    </footer>
  );
};

export default FooterSection;
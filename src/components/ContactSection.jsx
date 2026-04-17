import React, { useState } from "react";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");  

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("loading");

    setTimeout(() => {
      if (Math.random() > 0.1) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }

      setTimeout(() => setStatus(""), 3000);
    }, 1500);
  };

  return (
    <section className="bg-gradient-to-b from-white to-purple-50 py-20 px-6 md:px-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

        {/* Left Text */}
        <div className="flex flex-col justify-center gap-4 animate-fadeInLeft">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Reach out to us
          </h2>
          <p className="text-base md:text-lg text-gray-600">
            From strategy to execution, we craft digital solutions that move your business forward.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="relative bg-white/30 backdrop-blur-md border border-gray-200 rounded-2xl p-6 md:p-10 flex flex-col gap-6 animate-fadeInUp shadow-lg hover:shadow-2xl transition-shadow"
        >
           
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-300 via-pink-300 to-blue-300 rounded-2xl opacity-20 pointer-events-none animate-pulse-slow"></div>

          {/* Name */}
          <div className="flex flex-col relative z-10">
            <label className="text-gray-700 font-medium mb-2">Your name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition shadow-sm hover:shadow-md bg-white/80 backdrop-blur-sm"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col relative z-10">
            <label className="text-gray-700 font-medium mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition shadow-sm hover:shadow-md bg-white/80 backdrop-blur-sm"
            />
          </div>

          {/* Message */}
          <div className="flex flex-col relative z-10">
            <label className="text-gray-700 font-medium mb-2">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Enter your message"
              required
              className="px-4 py-3 h-36 resize-none border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition shadow-sm hover:shadow-md bg-white/80 backdrop-blur-sm"
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end relative z-10">
            <button
              type="submit"
              disabled={status === "loading"}
              className={`px-6 py-3 rounded-lg text-white font-medium w-full md:w-auto transition-all
                ${status === "loading"
                  ? "bg-purple-600 opacity-70 cursor-not-allowed animate-pulse"
                  : "bg-purple-600 hover:bg-purple-700 shadow-md hover:shadow-lg"
                }`}
            >
              {status === "loading" ? "Sending..." : "Submit →"}
            </button>
          </div>

          {/* Status */}
          {status === "success" && (
            <p className="text-green-600 text-sm animate-fadeIn mt-2 relative z-10">
              Your message has been sent!
            </p>
          )}
          {status === "error" && (
            <p className="text-red-600 text-sm animate-fadeIn mt-2 relative z-10">
              Something went wrong. Try again.
            </p>
          )}
        </form>
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes fadeInLeft {
            from { opacity: 0; transform: translateX(-20px); }
            to { opacity: 1; transform: translateX(0); }
          }

          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }

          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }

          @keyframes pulseSlow {
            0%, 100% { opacity: 0.15; }
            50% { opacity: 0.3; }
          }

          .animate-fadeInLeft { animation: fadeInLeft 0.8s ease forwards; }
          .animate-fadeInUp { animation: fadeInUp 0.8s ease forwards; }
          .animate-fadeIn { animation: fadeIn 0.6s ease forwards; }
          .animate-pulse-slow { animation: pulseSlow 3s ease-in-out infinite; }
        `}
      </style>
    </section>
  );
};

export default ContactSection;
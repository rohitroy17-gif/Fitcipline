import React from "react";

const Banner = () => {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden bg-[#0B1C2D]"
    >
      {/* BACKGROUND IMAGE */}
      <div 
        className="absolute inset-0 z-0 opacity-40"
        style={{
          backgroundImage: "url('/public/ChatGPT Image Dec 29, 2025, 11_38_55 PM(1)(1).png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* LUXURY OVERLAY */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#0B1C2D]/60 via-[#0B1C2D] to-[#0B1C2D]/60"></div>

      {/* MAIN CONTENT GRID */}
      <div className="relative z-20 w-full max-w-[1600px] mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
        
        {/* LEFT IMAGE: Tablet/Dashboard Visual */}
        <div className="hidden lg:flex justify-center items-center animate-pulse-slow">
          <img 
            src="/public/Gemini_Generated_Image_f8mzbjf8mzbjf8mz.png" 
            alt="Dashboard View" 
            className="w-full opacity-45 max-w-sm drop-shadow-[0_20px_50px_rgba(56,189,248,0.3)] transform -rotate-3 hover:rotate-0 transition-transform duration-500"
          />
        </div>

        {/* CENTER CONTENT: Typography & CTAs */}
        <div className="text-center flex flex-col items-center space-y-8 backdrop-blur-sm bg-white/5 p-8 rounded-3xl border border-white/10 shadow-2xl">
          <span className="px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-bold uppercase tracking-widest">
            ✨ Optimize Your Lifestyle
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight tracking-tight">
            Discipline Your <span className="text-sky-400">Time</span>.
            <br />
            Transform Your <span className="text-emerald-400">Body</span>.
          </h1>

          <p className="text-lg text-gray-300 max-w-md leading-relaxed mx-auto">
            Smart routines, discipline scoring, and fitness tracking — 
            one platform built for <span className="text-white font-semibold">absolute consistency.</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
            <button className="bg-emerald-500 hover:bg-emerald-400 text-[#0B1C2D] px-8 py-4 rounded-xl font-bold transition-all transform hover:-translate-y-1 shadow-lg shadow-emerald-500/20">
              Get Started Free
            </button>
            <button className="border border-white/20 hover:bg-white/10 text-white px-8 py-4 rounded-xl font-bold transition-all">
              View Features
            </button>
          </div>

          <div className="flex justify-center gap-6 text-xs font-medium text-gray-400 uppercase tracking-widest pt-4">
            <span className="flex items-center gap-2"><span className="text-emerald-400">✓</span> Productivity</span>
            <span className="flex items-center gap-2"><span className="text-sky-400">✓</span> Fitness</span>
          </div>
        </div>

        {/* RIGHT IMAGE: Dumbbells/Equipment Visual */}
        <div className="hidden lg:flex justify-center items-center">
          <img 
            src="/public/Gemini_Generated_Image_f8mzbjf8mzbjf8mz (1).png" 
            alt="Fitness Equipment" 
            className="w-full opacity-45 max-w-sm drop-shadow-[0_20px_50px_rgba(16,185,129,0.3)] transform rotate-3 hover:rotate-0 transition-transform duration-500"
          />
        </div>

      </div>
    </section>
  );
};

export default Banner;



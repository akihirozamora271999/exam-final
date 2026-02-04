import React from "react";

export default function HomeSection() {
  return (
    <section className="relative w-screen h-screen bg-[#0a0416] flex items-center justify-center px-6 overflow-hidden">
      {}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white rounded-full"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-white rounded-full shadow-[0_0_10px_white]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white rounded-full"></div>
      </div>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between max-w-6xl w-full mx-auto gap-12">
        {}
        <div className="flex-1 text-center md:text-left font-mono">
          <h2 className="text-white text-2xl md:text-3xl mb-4">
            Hi There! <span className="inline-block animate-bounce"></span>
          </h2>
          <h1 className="text-white text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            I'M <span className="text-red-500">Hiro Custodio</span>
          </h1>
          <div className="text-red-400 text-xl md:text-3xl font-bold">
            Frontend Developer
          </div>
        </div>

        {}
        <div className="flex-1 flex justify-center items-center">
          <div className="relative group">
            {}
            <div className="absolute inset-0 bg-red-600/20 blur-[80px] rounded-full"></div>

            <img
              src="/avatar.jpg"
              className="relative w-[70vw] md:w-100 h-auto object-contain z-20 transition-transform duration-500 hover:scale-105"
              alt="Hiro Custodio Avatar"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

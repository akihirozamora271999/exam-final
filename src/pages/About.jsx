import React from "react";

export default function About() {
  return (
    <section className="min-h-screen w-full bg-[#0a0416] flex flex-col items-center justify-center py-20 px-6">
      <div className="max-w-6xl w-full mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        {}
        <div className="flex-1 text-left font-mono">
          <h2 className="text-4xl md:text-5xl text-white mb-10 tracking-tight uppercase">
            LET ME <span className="text-red-500">INTRODUCE</span> MYSELF
          </h2>

          <div className="space-y-8 text-zinc-200 text-lg leading-relaxed">
            <p>
              I am <span className="text-white font-bold">Hiro Custodio</span>,
              a <i className="text-red-400">Web Developer</i> currently studying
              at <span className="text-red-500">AMA College</span>. I love
              building responsive and interactive web applications.
            </p>

            <p>
              I'm proficient in{" "}
              <i className="text-red-400">
                JavaScript, React.js, Next.js, and Tailwind CSS
              </i>{" "}
              and always eager to learn new technologies and improve my skills.
            </p>

            <p>
              My key areas of interest include developing{" "}
              <i className="text-red-400">Web Applications</i>
              and exploring new ways to bridge design and code.
            </p>

            <p>
              Whenever possible, I love building projects with{" "}
              <span className="text-red-400">Node.js</span> and modern
              frameworks like{" "}
              <span className="text-red-400">React.js and Next.js.</span>
            </p>
          </div>
        </div>

        {}
        <div className="shrink-0 relative">
          <div className="w-64 h-64 md:w-80 md:h-80 bg-red-600/20 rounded-full flex items-center justify-center border-4 border-red-500/30 shadow-[0_0_50px_rgba(168,85,247,0.2)]">
            {}
            <img
              src="/avatar.jpg"
              alt="Hiro Custodio Avatar"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

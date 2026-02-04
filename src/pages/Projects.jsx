import React from "react";
import { SiGithub } from "react-icons/si";

const projects = [
  {
    id: 1,
    title: "Crude Blog Page",
    description:
      "A simple CRUD blog page application built with React.js and Tailwind CSS that allows users to create, read, update, and delete blog posts.",
    img: "/project.png",
    github: "https://github.com/akihirozamora271999/Activity-2-Crude",
  },
  {
    id: 2,
    title: "Online Code Editor",
    description:
      "An online code editor built with React.js that supports HTML, CSS, and JavaScript with real-time preview functionality.",
    img: "/project2.png",
    github: "https://github.com/akihirozamora271999/Product2",
  },
];

export default function Projects() {
  return (
    <section className="min-h-screen w-full bg-[#0a0416] py-20 px-6 flex flex-col items-center justify-center">
      <div className="max-w-7xl w-full mx-auto">
        {}
        <div className="text-center mb-16 font-mono">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My Recent <span className="text-red-500">Works</span>
          </h2>
          <p className="text-zinc-400 text-sm tracking-widest uppercase">
            Here are a few projects I've worked on recently.
          </p>
        </div>

        {}
        <div className="flex flex-wrap justify-center gap-10">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group flex flex-col items-center text-center p-6 bg-transparent border border-purple-500/20 rounded-xl shadow-[0_4px_20px_rgba(128,0,128,0.15)] hover:shadow-[0_4px_30px_rgba(128,0,128,0.3)] transition-all duration-300 w-full max-w-sm backdrop-blur-sm"
            >
              {}
              <div className="w-full mb-6 overflow-hidden rounded-lg bg-zinc-900 aspect-video flex items-center justify-center">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-contain opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
              </div>

              {}
              <div className="flex flex-col grow">
                <h3 className="text-2xl font-bold text-white mb-4 tracking-tight font-mono">
                  {project.title}
                </h3>

                <p className="text-zinc-400 text-sm leading-relaxed font-mono mb-8 line-clamp-4">
                  {project.description}
                </p>

                {}
                <div className="mt-auto">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-8 py-2.5 bg-red-700/80 hover:bg-red-600 text-white rounded-md text-sm font-bold transition-all border border-red-400/30 shadow-lg shadow-red-900/20"
                  >
                    <SiGithub className="text-lg" /> GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

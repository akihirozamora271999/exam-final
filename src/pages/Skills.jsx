import {
  SiReact,
  SiTailwindcss,
  SiJavascript,
  SiVite,
  SiFramer,
  SiGithub,
} from "react-icons/si";

const skills = [
  { name: "React.js", icon: <SiReact />, color: "text-[#61DAFB]" },
  { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "text-[#06B6D4]" },
  { name: "JavaScript", icon: <SiJavascript />, color: "text-[#F7DF1E]" },
  { name: "Vite", icon: <SiVite />, color: "text-[#646CFF]" },
  { name: "Framer Motion", icon: <SiFramer />, color: "text-[#0055FF]" },
  { name: "GitHub", icon: <SiGithub />, color: "text-white" },
];

export default function Skills() {
  return (
    <section className="bg-zinc-950 py-20 px-6 min-h-screen flex items-center">
      <div className="max-w-5xl mx-auto w-full">
        {}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Technical Skills
          </h2>
          <div className="h-1 w-20 bg-red-500 mx-auto rounded-full" />
        </div>

        {}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="flex flex-col items-center p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 transition-colors"
            >
              <div className={`text-5xl mb-4 ${skill.color}`}>{skill.icon}</div>
              <h3 className="text-lg font-medium text-zinc-200">
                {skill.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

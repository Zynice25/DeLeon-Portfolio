import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPython,
  FaFigma,
  FaJava,
  FaCode,
} from "react-icons/fa";

import { TbBrandCSharp } from "react-icons/tb";
import { SiTailwindcss, SiMysql, SiFastapi, SiVite } from "react-icons/si";

const skillGroups = [
  {
    title: "Languages",
    skills: [
      { name: "HTML", icon: <FaHtml5 />, color: "text-orange-500" },
      { name: "CSS", icon: <FaCss3Alt />, color: "text-blue-400" },
      { name: "JavaScript", icon: <FaJs />, color: "text-yellow-400" },
      { name: "Python", icon: <FaPython />, color: "text-yellow-300" },
      { name: "Java", icon: <FaJava />, color: "text-red-400" },
      { name: "C#", icon: <TbBrandCSharp />, color: "text-purple-400" },
      { name: "XML", icon: <FaCode />, color: "text-emerald-400" },
    ],
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      { name: "React", icon: <FaReact />, color: "text-cyan-400" },
      { name: "Tailwind", icon: <SiTailwindcss />, color: "text-sky-400" },
      { name: "FastAPI", icon: <SiFastapi />, color: "text-green-400" },
    ],
  },
  {
    title: "Databases",
    skills: [{ name: "MySQL", icon: <SiMysql />, color: "text-blue-500" }],
  },
  {
    title: "Tools & Design",
    skills: [
      { name: "Figma", icon: <FaFigma />, color: "text-pink-400" },
      { name: "Vite", icon: <SiVite />, color: "text-violet-400" },
    ],
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="min-h-screen bg-[#050816] py-24 px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-center text-white mb-5">
          Magical
          <span className="text-cyan-400"> Skills</span>
        </h2>

        <p className="text-center text-slate-400 mb-16">
          Technologies I've learned on my journey.
        </p>

        <div className="grid lg:grid-cols-2 gap-8">
          {skillGroups.map((group) => (
            <div key={group.title} className="contact-card">
              <h3 className="text-2xl font-bold text-cyan-300 text-center mb-8">
                {group.title}
              </h3>

              <div className="flex flex-wrap justify-center gap-x-8 gap-y-8">
                {group.skills.map((skill) => (
                  <div key={skill.name} className="flex flex-col items-center group w-24">
                    {/* Orb */}
                    <div className="relative orb orb-small">
                      <div className="orb-glow"></div>
                      <div className="orb-ring"></div>
                      <div className={`text-4xl ${skill.color} relative z-20`}>
                        {skill.icon}
                      </div>
                    </div>

                    <h4 className="text-white mt-4 font-semibold group-hover:text-cyan-300 transition">
                      {skill.name}
                    </h4>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
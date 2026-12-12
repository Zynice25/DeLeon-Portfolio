import { FaFileAlt, FaGithub } from "react-icons/fa";
import { profile } from "../../data/portfolio";
import LinkButton from "../LinkButton";
import Slime from "./Slime";

function Home() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-[#050816] px-6 pt-24"
    >
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-cyan-400 text-lg mb-3">Hello, I'm</p>

          <h1 className="text-white text-5xl md:text-7xl font-bold leading-tight">
            Alexander
            <br />
            De Leon
          </h1>

          <h2 className="text-2xl md:text-3xl text-cyan-300 mt-5">
            {profile.role}
          </h2>

          <p className="text-slate-400 mt-6 max-w-lg leading-8">{profile.bio}</p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="px-8 py-3 rounded-full bg-cyan-500 text-white font-semibold hover:bg-cyan-400 transition duration-300 shadow-lg shadow-cyan-500/30"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="px-8 py-3 rounded-full border border-cyan-400 text-cyan-300 hover:bg-cyan-500 hover:text-white transition duration-300"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <LinkButton href={profile.github} icon={<FaGithub />} label="GitHub" />
            <LinkButton href={profile.resume} icon={<FaFileAlt />} label="Resume" />
          </div>
        </div>

        <div className="flex justify-center">
          <div className="relative w-full max-w-96">
            <div className="absolute inset-0 bg-cyan-400 blur-3xl opacity-20 rounded-full"></div>

            <Slime />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
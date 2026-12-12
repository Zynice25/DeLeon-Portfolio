import profile from "../../assets/profile.jpg";

function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-[#050816] flex items-center px-6 py-20"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">
          About <span className="text-cyan-400">Me</span>
        </h2>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side */}
          <div className="flex justify-center">
            <div className="relative">
              {/* Glow */}
              <div className="absolute inset-0 bg-cyan-400 blur-3xl opacity-20 rounded-full"></div>

              <img
                src={profile}
                alt="Alexander De Leon"
                className="relative w-80 h-80 object-cover rounded-3xl border-4 border-cyan-400 shadow-2xl shadow-cyan-500/30"
              />
            </div>
          </div>

          {/* Right Side */}
          <div>
            <div className="bg-slate-900/60 backdrop-blur-lg border border-cyan-500/20 rounded-3xl p-8">
              <h3 className="text-3xl font-bold text-white mb-6">Who am I?</h3>

              <p className="text-slate-300 leading-8 mb-6">
                Hello! I'm{" "}
                <span className="text-cyan-400 font-semibold">
                  Alexander David J. De Leon
                </span>
                , a BSIT student passionate about web and software
                development. I enjoy creating clean, responsive, and interactive
                web applications while continuously learning modern
                technologies.
              </p>

              <p className="text-slate-300 leading-8 mb-8">
                My current tech stack includes React, Tailwind CSS, FastAPI,
                Python, and MySQL. I love designing user-friendly interfaces and
                building projects that improve my skills as a future Full Stack
                Developer.
              </p>

              {/* Timeline */}

              <div className="space-y-6">
                {/* Programming */}
                <div className="flex gap-4">
                  <div className="w-4 h-4 rounded-full bg-cyan-400 mt-2"></div>

                  <div>
                    <h4 className="text-white font-semibold">
                      Started Programming
                    </h4>

                    <p className="text-slate-400">
                      Learned the fundamentals of programming and
                      problem-solving using Python.
                    </p>
                  </div>
                </div>

                {/* Web Development */}
                <div className="flex gap-4">
                  <div className="w-4 h-4 rounded-full bg-cyan-400 mt-2"></div>

                  <div>
                    <h4 className="text-white font-semibold">
                      Web Development
                    </h4>

                    <p className="text-slate-400">
                      Built responsive websites using HTML, CSS, and JavaScript.
                    </p>
                  </div>
                </div>

                {/* Database */}
                <div className="flex gap-4">
                  <div className="w-4 h-4 rounded-full bg-cyan-400 mt-2"></div>

                  <div>
                    <h4 className="text-white font-semibold">
                      Database Management
                    </h4>

                    <p className="text-slate-400">
                      Learned MySQL and database design, including creating
                      tables, writing SQL queries, and managing relational
                      databases.
                    </p>
                  </div>
                </div>

                {/* React & FastAPI */}
                <div className="flex gap-4">
                  <div className="w-4 h-4 rounded-full bg-cyan-400 mt-2"></div>

                  <div>
                    <h4 className="text-white font-semibold">
                      React & FastAPI
                    </h4>

                    <p className="text-slate-400">
                      Currently building modern full-stack web applications
                      using React, Tailwind CSS, FastAPI, and MySQL.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

function Footer() {
  return (
    <footer className="bg-[#050816] border-t border-cyan-500/20 py-8">

      <div className="max-w-7xl mx-auto px-6">

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">

          <div>

            <h2 className="text-white text-2xl font-bold">
              Alexander
              <span className="text-cyan-400"> De Leon</span>
            </h2>

            <p className="text-slate-400 mt-2">
              BSIT Student | Aspiring Full Stack Developer
            </p>

          </div>

          <div className="text-slate-400 text-center md:text-right">

            <p className="flex items-center justify-center md:justify-end gap-2">
              Made using React & Tailwind CSS
            </p>

            <p className="mt-2">
              © {new Date().getFullYear()} Alexander De Leon.
              All Rights Reserved.
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
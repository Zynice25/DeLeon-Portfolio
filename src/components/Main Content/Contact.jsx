import { FaEnvelope, FaFacebookF } from "react-icons/fa";
import { profile } from "../../data/portfolio";

function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-[#050816] py-24 px-6 flex items-center"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Title */}
        <h2 className="text-center text-5xl font-bold text-white">
          Contact <span className="text-cyan-400">Me</span>
        </h2>

        <p className="text-center text-slate-400 mt-5 mb-20">
          Have a project or an idea? I'd love to hear from you.
        </p>

        <div className="max-w-2xl mx-auto">
          <div className="contact-card">
            <h3 className="text-3xl font-bold text-white mb-8">
              Contact Information
            </h3>

            <p className="text-slate-400 leading-7 mb-10">
              Feel free to contact me through the information below. I'll get
              back to you as soon as possible.
            </p>

            {/* Email */}

            <div className="flex items-center gap-5 mb-8">
              <div className="contact-circle shrink-0">
                <FaEnvelope />
              </div>

              <div className="min-w-0">
                <h4 className="text-white font-semibold">Email</h4>

                <a
                  href={`mailto:${profile.email}`}
                  className="text-slate-400 hover:text-cyan-300 break-all"
                >
                  {profile.email}
                </a>
              </div>
            </div>

            {/* Facebook */}

            <a
              href={profile.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-5 group"
            >
              <div className="contact-circle group-hover:bg-cyan-400 transition duration-300">
                <FaFacebookF className="group-hover:text-[#050816] transition duration-300" />
              </div>

              <div>
                <h4 className="text-white font-semibold group-hover:text-cyan-300 transition duration-300">
                  Facebook
                </h4>

                <p className="text-slate-400 group-hover:text-white transition duration-300">
                  Alexander J. De Leon
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
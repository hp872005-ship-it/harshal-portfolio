import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <div>
          <span className="border border-blue-500 text-blue-400 px-4 py-2 rounded-full">
            Welcome to my portfolio
          </span>

          <h1 className="text-6xl font-bold mt-6">
            Hello, I'm <br />
            <span className="text-blue-500">Harshal Patil</span>
          </h1>

          <h2 className="text-3xl mt-4 font-semibold">
            Full Stack Developer
          </h2>

          <p className="text-gray-400 mt-6 max-w-xl">
            I build modern web applications using React, Next.js,
            Node.js, MongoDB and PHP. Passionate about creating
            responsive and user-friendly websites.
          </p>

          <div className="flex gap-4 mt-8">
            <a
              href="#contact"
              className="bg-blue-600 px-6 py-3 rounded-lg"
            >
              Hire Me
            </a>

            <a
              href="#projects"
              className="border border-blue-500 px-6 py-3 rounded-lg"
            >
              View Work
            </a>
          </div>

          <div className="flex gap-6 text-2xl mt-8">
            <FaGithub />
            <FaLinkedin />
            <FaEnvelope />
          </div>
        </div>

        {/* Right Side */}
        <div className="flex justify-center">
          <img
            src="/profile.jpg"
            alt="Harshal"
            className="w-96 h-96 rounded-full object-cover border-4 border-blue-500 shadow-[0_0_50px_rgba(59,130,246,0.5)]"
          />
        </div>

      </div>
    </section>
  );
}
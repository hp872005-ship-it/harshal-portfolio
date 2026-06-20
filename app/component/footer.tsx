import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#07142b] border-t border-blue-900/40 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8">

        {/* Logo */}
        <div>
          <h2 className="text-2xl font-bold text-white">
            HARSHAL.DEV
          </h2>
          <p className="text-gray-400 mt-4">
            Professional full stack solutions for modern businesses.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-bold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-bold mb-4">Services</h3>
          <ul className="space-y-2 text-gray-400">
            <li>Web Development</li>
            <li>React / Next.js</li>
            <li>PHP Projects</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="font-bold mb-4">Connect With Me</h3>

          <div className="flex gap-4 text-2xl text-blue-400">
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaWhatsapp /></a>
          </div>
        </div>

      </div>

      <div className="border-t border-blue-900/40 text-center py-4 text-gray-400">
        © 2026 Harshal Patil. All Rights Reserved.
      </div>
    </footer>
  );
}
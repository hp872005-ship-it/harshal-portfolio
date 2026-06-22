export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md text-white px-4 md:px-10 py-4 flex justify-between items-center border-b border-zinc-800 z-50">

      <h1 className="text-xl md:text-2xl font-bold text-blue-400">
        HARSHAL.DEV
      </h1>

      {/* Desktop Menu */}
      <div className="hidden md:flex gap-6">
        <a href="#home" className="hover:text-blue-400">Home</a>
        <a href="#about" className="hover:text-blue-400">About</a>
        <a href="#skills" className="hover:text-blue-400">Skills</a>
        <a href="#projects" className="hover:text-blue-400">Projects</a>
        <a href="#contact" className="hover:text-blue-400">Contact</a>
      </div>

      {/* Mobile Menu Text */}
      <div className="md:hidden text-sm text-gray-300">
        Portfolio
      </div>

    </nav>
  );
}
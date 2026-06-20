export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Card */}
        <div className="bg-[#07142b] border border-blue-900 rounded-2xl p-10 text-center">
          <h1 className="text-8xl font-bold text-blue-500">06</h1>
          <p className="mt-4 text-gray-300">
            Semester of Experience
          </p>

          <div className="mt-8 bg-[#0b1d3a] rounded-xl p-4">
            <h3 className="text-3xl font-bold text-blue-400">3+</h3>
            <p>Completed Projects</p>
          </div>
        </div>

        {/* Right Content */}
        <div>
          <span className="text-blue-400">About Me</span>

          <h2 className="text-5xl font-bold mt-3">
            Professional Focus
          </h2>

          <p className="text-gray-400 mt-6">
            I am a BCA Final Year Student passionate about Full Stack Web
            Development. I have experience in PHP, MySQL, React,
            Next.js, Node.js and MongoDB.
          </p>

          <p className="text-gray-400 mt-4">
            I build responsive websites, e-commerce platforms and
            management systems with clean UI and good performance.
          </p>

          <div className="grid grid-cols-2 gap-4 mt-8">
            <div>✓ Frontend + Backend</div>
            <div>✓ Clean UI Systems</div>
            <div>✓ Performance Focused</div>
            <div>✓ Client Friendly Delivery</div>
          </div>
        </div>

      </div>
    </section>
  );
}
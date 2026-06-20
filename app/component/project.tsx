import { FaStore, FaShoppingCart, FaLaptopCode } from "react-icons/fa";

export default function Project() {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-blue-400 uppercase tracking-widest">
            Portfolio
          </p>

          <h2 className="text-5xl font-bold mt-2">
            Recent Projects
          </h2>

          <div className="w-20 h-1 bg-blue-500 mx-auto mt-4"></div>

          <p className="text-gray-400 mt-6">
            Selected projects showcasing my web development skills.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {/* Bakery */}
          <div className="bg-[#07142b] border border-blue-900 rounded-2xl p-8 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">
            <div className="text-5xl text-blue-400 mb-6">
              <FaStore />
            </div>

            <h3 className="text-2xl font-bold mb-4">
              Bakery Management System
            </h3>

            <p className="text-gray-400">
              Bakery management project with product,
              order and customer management features.
            </p>

            <div className="flex gap-2 mt-6">
              <span className="bg-blue-900 px-3 py-1 rounded-full text-sm">
                React
              </span>

              <span className="bg-blue-900 px-3 py-1 rounded-full text-sm">
                MongoDB
              </span>

              <span className="bg-blue-900 px-3 py-1 rounded-full text-sm">
                Node.js
              </span>
            </div>
          </div>

          {/* Ecommerce */}
          <div className="bg-[#07142b] border border-blue-900 rounded-2xl p-8 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">
            <div className="text-5xl text-yellow-400 mb-6">
              <FaShoppingCart />
            </div>

            <h3 className="text-2xl font-bold mb-4">
              E-Commerce Website
            </h3>

            <p className="text-gray-400">
              Full-featured e-commerce website with cart,
              login, products and admin panel.
            </p>

            <div className="flex gap-2 mt-6">
              <span className="bg-blue-900 px-3 py-1 rounded-full text-sm">
                PHP
              </span>

              <span className="bg-blue-900 px-3 py-1 rounded-full text-sm">
                MySQL
              </span>
            </div>
          </div>

          {/* Portfolio */}
          <div className="bg-[#07142b] border border-blue-900 rounded-2xl p-8 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">
            <div className="text-5xl text-green-400 mb-6">
              <FaLaptopCode />
            </div>

            <h3 className="text-2xl font-bold mb-4">
              Portfolio Website
            </h3>

            <p className="text-gray-400">
              Modern portfolio website built using Next.js
              and Tailwind CSS.
            </p>

            <div className="flex gap-2 mt-6">
              <span className="bg-blue-900 px-3 py-1 rounded-full text-sm">
                Next.js
              </span>

              <span className="bg-blue-900 px-3 py-1 rounded-full text-sm">
                Tailwind
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
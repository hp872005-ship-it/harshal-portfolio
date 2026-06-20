import {
    FaReact,
    FaNodeJs,
    FaHtml5,
    FaCss3Alt,
    FaGithub,
} from "react-icons/fa";

import {
    SiJavascript,
    SiMongodb,
} from "react-icons/si";
export default function Skill() {
    return (
        <section id="skills" className="py-24">

            <div className="text-center mb-16">
                <p className="text-blue-400 uppercase tracking-widest">
                    Technical Skills
                </p>

                <h2 className="text-5xl font-bold mt-2">
                    Technology Stack
                </h2>

                <div className="w-20 h-1 bg-blue-500 mx-auto mt-4"></div>

                <p className="text-gray-400 mt-6">
                    Technologies I use for web development and modern applications.
                </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">

                <div className="bg-[#07142b] p-8 rounded-xl text-center border border-blue-900 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">
                    <FaHtml5 className="text-6xl text-orange-500 mx-auto" />
                    <h3 className="mt-4 text-xl font-semibold">HTML</h3>
                </div>

                <div className="bg-[#07142b] p-8 rounded-xl text-center border border-blue-900 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">
                    <FaCss3Alt className="text-6xl text-blue-500 mx-auto" />
                    <h3 className="mt-4 text-xl font-semibold">CSS</h3>
                </div>

                <div className="bg-[#07142b] p-8 rounded-xl text-center border border-blue-900 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">
                    <SiJavascript className="text-6xl text-yellow-400 mx-auto" />
                    <h3 className="mt-4 text-xl font-semibold">JavaScript</h3>
                </div>

                <div className="bg-[#07142b] p-8 rounded-xl text-center border border-blue-900 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">
                    <FaReact className="text-6xl text-cyan-400 mx-auto" />
                    <h3 className="mt-4 text-xl font-semibold">React</h3>
                </div>

                <div className="bg-[#07142b] p-8 rounded-xl text-center border border-blue-900 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">
                    <div className="bg-[#07142b] p-8 rounded-xl text-center border border-blue-900 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">
                        <div className="text-6xl font-bold text-white mx-auto">
                        </div>
                        <h3 className="mt-4 text-xl font-semibold">Next.js</h3>
                    </div>
                    <h3 className="mt-4 text-xl font-semibold">Next.js</h3>
                </div>

                <div className="bg-[#07142b] p-8 rounded-xl text-center border border-blue-900 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">
                    <FaNodeJs className="text-6xl text-green-500 mx-auto" />
                    <h3 className="mt-4 text-xl font-semibold">Node.js</h3>
                </div>

                <div className="bg-[#07142b] p-8 rounded-xl text-center border border-blue-900 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">
                    <SiMongodb className="text-6xl text-green-400 mx-auto" />
                    <h3 className="mt-4 text-xl font-semibold">MongoDB</h3>
                </div>

                <div className="bg-[#07142b] p-8 rounded-xl text-center border border-blue-900 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">
                    <FaGithub className="text-6xl mx-auto" />
                    <h3 className="mt-4 text-xl font-semibold">GitHub</h3>
                </div>

            </div>
        </section>
    );
}
"use client";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export default function Contact() {
    return (
        <section
            id="contact"
            className="max-w-7xl mx-auto px-8 py-24"
        >
            <div className="grid md:grid-cols-2 gap-8">

                {/* Left Side Form */}
                <div className="bg-[#07142b] border border-blue-900/40 rounded-2xl p-8">

                    <h2 className="text-5xl font-bold text-center mb-10">
                        Get In Touch
                    </h2>

                    <div className="grid md:grid-cols-2 gap-6">
                        <input
                            type="text"
                            placeholder="Your Name"
                            className="bg-transparent border-b border-gray-600 py-3 outline-none"
                        />

                        <input
                            type="email"
                            placeholder="Your Email"
                            className="bg-transparent border-b border-gray-600 py-3 outline-none"
                        />
                    </div>

                    <input
                        type="text"
                        placeholder="Your Phone"
                        className="w-full bg-transparent border-b border-gray-600 py-4 mt-6 outline-none"
                    />

                    <select
                        className="w-full bg-transparent border-b border-gray-600 py-4 mt-6 outline-none"
                    >
                        <option className="text-black">
                            Choose a Service
                        </option>

                        <option className="text-black">
                            Website Design
                        </option>

                        <option className="text-black">
                            Web Development
                        </option>

                    </select>

                    <textarea
                        rows={2}
                        placeholder="Message"
                        className="w-full bg-transparent border-b border-gray-600 py-4 mt-6 outline-none"
                    />

                    <button
                        onClick={() => alert("Thank You! Your message has been submitted.")}
                        className="mt-8 bg-blue-500 hover:bg-blue-600 px-8 py-3 rounded-full"
                    >
                        Submit Now →
                    </button>
                </div>

                {/* Right Side Cards */}
                <div className="space-y-6">

                    <div className="bg-[#07142b] border border-blue-900/40 rounded-2xl p-6 flex items-center gap-5">
                        <div className="bg-blue-500/20 p-5 rounded-full">
                            <FaMapMarkerAlt className="text-3xl text-blue-400" />
                        </div>

                        <div>
                            <h3 className="text-2xl font-bold">
                                Office Address
                            </h3>

                            <p className="text-gray-400">
                                Surat, Gujarat, India
                            </p>
                        </div>
                    </div>

                    <div className="bg-[#07142b] border border-blue-900/40 rounded-2xl p-6 flex items-center gap-5">
                        <div className="bg-blue-500/20 p-5 rounded-full">
                            <FaPhoneAlt className="text-3xl text-blue-400" />
                        </div>

                        <div>
                            <h3 className="text-2xl font-bold">
                                Call Us
                            </h3>
                            <p className="text-gray-400">
                                +91 9265498656
                            </p>
                        </div>
                    </div>

                    <div className="bg-[#07142b] border border-blue-900/40 rounded-2xl p-6 flex items-center gap-5">
                        <div className="bg-blue-500/20 p-5 rounded-full">
                            <FaEnvelope className="text-3xl text-blue-400" />
                        </div>

                        <div>
                            <h3 className="text-2xl font-bold">
                                Personal Mail
                            </h3>

                            <p className="text-gray-400">
                                hp872005@gmail.com
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
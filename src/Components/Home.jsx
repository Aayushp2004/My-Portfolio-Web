
import React from "react";
import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";

function Home() {
    return (
        <section id="home" className="min-h-screen w-screen flex flex-col justify-center items-center text-center bg-gradient-to-r from-blue-100 to-purple-200 px-6">
            {/* Name */}
            <motion.h1
                className="text-4xl md:text-6xl font-bold mb-3"
                initial={{ opacity: 0, y: -40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
            >
                <span className="text-gray-500">Hi, I'm </span><span className="w-full text-blue-600">Aayush Prajapati</span> 👋
            </motion.h1>

            {/* Typing Animation */}
            <motion.div
                className="text-xl md:text-3xl font-semibold text-gray-700 h-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.2}}
            >
                <Typewriter
                    options={{
                        strings: [
                            "Java Developer",
                            "Spring Boot Backend Developer",
                            "Full-Stack Developer",
                            "React.js Developer",
                        ],
                        autoStart: true,
                        loop: true,
                    }}
                />
            </motion.div>

            {/* Short tagline */}
            <motion.p
                className="text-lg text-gray-600 mt-4 max-w-2xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.7 }}
            >
                I build scalable backend systems with Spring Boot and modern frontends with React.js — turning ideas into real full-stack applications.
            </motion.p>

            {/* Buttons */}
            <motion.div
                className="mt-8 flex gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.7 }}
            >
                <a
                    href="/Resume/Resume.pdf"
                    target="_blank"
                    className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition"
                >
                    📄 Download Resume
                </a>
            </motion.div>
        </section>
    )
};

export default Home;
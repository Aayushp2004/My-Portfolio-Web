import { div } from "framer-motion/client";
import React from "react";
import { motion } from "framer-motion";


function About() {
    return (
        <section id="about" className="min-h-screen w-screen flex flex-col justify-center items-center text-center bg-gradient-to-r from-blue-100 to-purple-200 px-6 ">
            <motion.div
                className="max-w-3xl text-center"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            > <></>
                <motion.h1
                    className="text-4xl font-bold text-blue-600 mb-8 mt-6"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                >
                    About Me
                </motion.h1>

                <motion.p
                    className="text-lg text-gray-700 leading-relaxed mb-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                >
                    I am Aayush Prajapati, a passionate Java Developer with strong
                    experience in backend development using Spring Boot and modern UI
                    building with React.js. I love converting ideas into real
                    full-stack applications that solve real-world problems.
                </motion.p>

                <motion.p
                    className="text-lg text-gray-700 leading-relaxed mb-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.6 }}
                >
                    I have hands-on experience with REST APIs, MySQL, Tailwind CSS,
                    Material UI, and Postman. I ensure that my applications are fast,
                    scalable, and user friendly — balancing performance with beautiful UI.
                </motion.p>

                <motion.p
                    className="text-lg text-gray-700 leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9, duration: 0.6 }}
                >
                    I completed projects including AI Research Assistant(Chrome Extention), AI Email Assistant (Chrome Extention). I aim to become a professional Full-Stack Java
                    Developer and contribute to real industry-based software development.
                </motion.p>

                <motion.div
                    className="mt-10 flex justify-center gap-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.1, duration: 0.7 }}
                >
                    <a
                        href="#projects"
                        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                    >
                        🚀 View Projects
                    </a>
                    <a
                        href="contact"
                        className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition"
                    >
                        📩 Contact Me
                    </a>
                </motion.div>
            </motion.div>
        </section>
    )

};
export default About;
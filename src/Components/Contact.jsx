import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaInstagram, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="min-h-screen w-screen flex flex-col justify-center items-center text-center bg-gradient-to-r from-blue-100 to-purple-200 px-4">

      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold text-blue-800 mb-6"
      >
        Let's Connect 🤝
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="text-gray-800 text-lg max-w-2xl text-center mb-10"
      >
        I’m always open to new opportunities, collaborations, and tech discussions.
        Feel free to reach out via any platform below 👇
      </motion.p>

      {/* Social Buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="flex flex-wrap justify-center gap-6"
      >
        <a
          href="https://www.linkedin.com/in/aayushprajapati2004/"
          target="_blank"
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 rounded-lg text-white font-semibold hover:bg-blue-700 transition"
        >
          <FaLinkedin className="text-2xl" /> LinkedIn
        </a>

        <a
          href="https://github.com/Aayushp2004?tab=repositories"
          target="_blank"
          className="flex items-center gap-2 px-6 py-3 bg-gray-800 rounded-lg text-white font-semibold hover:bg-gray-900 transition"
        >
          <FaGithub className="text-2xl" /> GitHub
        </a>

        <a
          href="mailto:aayushprajapati12064@gmail.com"
          className="flex items-center gap-2 px-6 py-3 bg-red-600 rounded-lg text-white font-semibold hover:bg-red-700 transition"
        >
          <FaEnvelope className="text-2xl" /> Email
        </a>
      </motion.div>
    </section>
  );
};

export default Contact;

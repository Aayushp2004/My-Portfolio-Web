import { motion } from "framer-motion";

function Skills() {
  const skills = [
    "Java",
    "Spring Boot",
    "MySQL",
    "REST API Development",
    "HTML & CSS",
    "JavaScript",
    "React.js",
    "Git & GitHub",
    "Postman API Testing",
  ];

  const certificates = [
    "Spring Boot and Hibernate – Udemy",
    "HTML, CSS & JavaScript Web Development – Udemy",
    "Bootstrap "

  ];

  return (
    <section id="skills" className="min-h-screen w-screen flex flex-col justify-center items-center text-center bg-gradient-to-r from-blue-100 to-purple-200 px-4 py-24">

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold mb-8 text-blue-600"
      >
        My Skills
      </motion.h1>

      {/* Summary */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="max-w-3xl text-center text-lg leading-8 mb-12 text-gray-700"
      >
        I have a strong foundation in backend and full-stack development.
        I mainly work with Java and Spring Boot for API development and MySQL for database solutions.
        On the frontend, I use HTML, CSS, JavaScript, and React.js to create clean and responsive interfaces.
      </motion.p>

      {/* Skills List */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-semibold mb-6  text-blue-600"
      >
        Technical Skills
      </motion.h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mb-16">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            viewport={{ once: true }}
            className="bg-gray-600 px-6 py-3 rounded-xl text-center shadow-md hover:scale-105 transition-transform duration-300"
          >
            ⚡ {skill}
          </motion.div>
        ))}
      </div>

      {/* Certificates List */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-semibold mb-6  text-blue-600"
      >
        Certificates
      </motion.h2>

      <div className="flex flex-col gap-4 max-w-2xl">
        {certificates.map((certificate, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="bg-gray-600 rounded-xl px-6 py-3 text-lg shadow-md hover:scale-[1.03] transition-transform duration-300"
          >
            {certificate}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;

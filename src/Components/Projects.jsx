import { motion } from "framer-motion";

const projects = [
  {
    title: "AI Email Chrome Extension",
    description:
      "An AI-powered Chrome Extension that helps users write professional and context-aware emails automatically. The system analyzes intent and tone and generates complete email responses to improve productivity.",
    frontend: "React.js, JavaScript, Tailwind CSS",
    backend: "Java, Spring Boot, REST API, Google Gemini API",
    tools: "IntelliJ IDEA, VS Code, Postman",
    link: "https://bit.ly/4pHwJJR"
  },
  {
    title: "AI Research Assistant ",
    description:
      "A smart AI Assistant integrated into the browser to answer queries, summarize webpages, extract key points, and perform quick tasks using natural language interaction.",
    frontend: "React.js, Material UI, JavaScript",
    backend: "Java, Spring Boot, Google Gemini API",
    tools: "IntelliJ IDEA, VS Code, Postman",
    link: "https://bit.ly/4pDpCly"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="min-h-screen w-screen flex flex-col justify-center items-center text-center bg-gradient-to-r from-blue-100 to-purple-200 px-4 py-6">
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold mb-12 mt-8 text-blue-600"
      >
        🚀 Projects
      </motion.h1>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2 w-full max-w-6xl">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-700 hover:shadow-white/20 transition"
          >
            <h2 className="text-2xl font-semibold mb-3  text-blue-600">{project.title}</h2>
            <p className="text-gray-300 mb-4">{project.description}</p>

            <p className="text-gray-400">
              <span className="font-semibold text-white">Frontend:</span> {project.frontend}
            </p>
            <p className="text-gray-400">
              <span className="font-semibold text-white">Backend:</span> {project.backend}
            </p>
            <p className="text-gray-400 mb-6">
              <span className="font-semibold text-white">Tools:</span> {project.tools}
            </p>
            <p className="text-gray-400 mb-6">
              <span className="font-semibold text-white">Link:</span> {project.link}
            </p>

            <a
              href={project.link}
              className="inline-block bg-white text-black px-4 py-2 rounded-lg font-semibold hover:bg-gray-300 transition"
            >
              View Project
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;

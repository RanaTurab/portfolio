import { motion } from "framer-motion";

const projects = [
  {
    title: "AI Chat App",
    desc: "Smart chatbot built with React + OpenAI API.",
    tech: "React, AI, Tailwind",
  },
  {
    title: "Portfolio Website",
    desc: "Modern animated portfolio with smooth UI.",
    tech: "React, Framer Motion",
  },
  {
    title: "E-Commerce UI",
    desc: "Frontend design for online store.",
    tech: "React, Tailwind",
  },
];

export default function Projects() {
  return (
    <section className="bg-black text-white py-20 px-6">
      
      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center text-4xl font-bold mb-12"
      >
        My Projects
      </motion.h2>

      {/* Grid */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
            className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-md hover:border-indigo-400 transition"
          >
            <h3 className="text-xl font-semibold mb-2">
              {project.title}
            </h3>

            <p className="text-sm text-gray-400 mb-4">
              {project.desc}
            </p>

            <span className="text-xs text-indigo-300">
              {project.tech}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
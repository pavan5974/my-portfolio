import { projects } from "../data/projects";
import { motion } from "framer-motion";

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-8 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200">
      <h2 className="text-4xl font-bold mb-10 text-center">Projects</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {projects.map((project) => (
          <motion.div 
            key={project.id} 
            className="bg-white dark:bg-gray-900 rounded-lg shadow-lg overflow-hidden"
            whileHover={{ scale: 1.05 }}
          >
            <img src={project.image} alt={project.name} className="w-full h-48 object-cover" />
            <div className="p-5">
              <h3 className="text-xl font-bold mb-2">{project.name}</h3>
              <p className="mb-4">{project.description}</p>
              <div className="flex gap-4">
                <a href={project.github} target="_blank" className="text-blue-500 font-semibold hover:underline">GitHub</a>
                <a href={project.live} target="_blank" className="text-green-500 font-semibold hover:underline">Live Demo</a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;

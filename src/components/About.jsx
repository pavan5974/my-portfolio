import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="py-20 px-8 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200"
    >
      <h2 className="text-4xl font-bold mb-6 text-center">About Me</h2>
      <motion.div
        className="flex flex-col md:flex-row items-center md:gap-10 max-w-5xl mx-auto"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <img
          src="/myimg.jpg"
          alt="Profile"
          className="w-60 rounded-full mb-6 md:mb-0 shadow-lg"
        />
        <p className="text-lg leading-relaxed">
          I am a passionate frontend developer specializing in React.js and
          modern web technologies. I love building interactive and beautiful
          user interfaces.
        </p>
      </motion.div>
    </section>
  );
};

export default About;

import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section id="hero" className="h-screen flex flex-col justify-center items-center bg-gradient-to-r from-blue-400 to-purple-500 text-white">
      <motion.h1
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-5xl font-bold mb-4"
      >
        Hi, I'm Pavan Sai
      </motion.h1>
      <motion.p
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="text-xl mb-6"
      >
        Frontend Developer | React.js | Tailwind CSS
      </motion.p>
      <motion.a
        href="/resume.pdf"
        className="px-6 py-3 bg-white text-blue-500 font-bold rounded shadow-lg hover:bg-blue-500 hover:text-white transition"
        whileHover={{ scale: 1.1 }}
      >
        Download Resume
      </motion.a>
    </section>
  );
};

export default Hero;
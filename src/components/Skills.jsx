import { FaReact, FaHtml5, FaCss3Alt, FaJs } from "react-icons/fa";

const skills = [
  { name: "React.js", icon: <FaReact className="text-blue-400 w-10 h-10" /> },
  { name: "HTML5", icon: <FaHtml5 className="text-orange-500 w-10 h-10" /> },
  { name: "CSS3", icon: <FaCss3Alt className="text-blue-600 w-10 h-10" /> },
  { name: "JavaScript", icon: <FaJs className="text-yellow-400 w-10 h-10" /> },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-8 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <h2 className="text-4xl font-bold mb-10 text-center">Skills</h2>
      <div className="flex flex-wrap justify-center gap-8">
        {skills.map((skill, index) => (
          <div key={index} className="flex flex-col items-center gap-2 p-4 rounded shadow-lg hover:scale-105 transition transform">
            {skill.icon}
            <p className="text-lg font-semibold">{skill.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;

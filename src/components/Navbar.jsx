import { Link } from "react-scroll";
import { useState } from "react";
import { FaSun, FaMoon } from "react-icons/fa";

const Navbar = () => {
  const [dark, setDark] = useState(false);
  const toggleDark = () => {
    setDark(!dark);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <nav className="fixed w-full bg-white dark:bg-gray-900 shadow-md px-8 py-4 flex justify-between items-center z-50">
      <div className="text-2xl font-bold text-blue-500">Pavan Sai</div>
      <div className="flex items-center gap-6">
        <Link to="about" smooth={true} className="cursor-pointer">About</Link>
        <Link to="skills" smooth={true} className="cursor-pointer">Skills</Link>
        <Link to="projects" smooth={true} className="cursor-pointer">Projects</Link>
        <Link to="contact" smooth={true} className="cursor-pointer">Contact</Link>
        <button onClick={toggleDark}>
          {dark ? <FaSun /> : <FaMoon />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="py-6 bg-gray-800 text-gray-200 flex justify-center gap-6">
      <a href="https://github.com/username" target="_blank"><FaGithub size={24} /></a>
      <a href="https://linkedin.com/in/username" target="_blank"><FaLinkedin size={24} /></a>
      <a href="https://twitter.com/username" target="_blank"><FaTwitter size={24} /></a>
    </footer>
  );
};

export default Footer;

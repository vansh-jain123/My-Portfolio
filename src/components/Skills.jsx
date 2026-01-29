import React from "react";
import { motion } from "framer-motion";
import { 
  FaHtml5, 
  FaCss3Alt, 
  FaReact, 
  FaBootstrap 
} from "react-icons/fa";

import { 
  SiJavascript, 
  SiTailwindcss, 
  SiNextdotjs 
} from "react-icons/si";

import { FiFigma } from "react-icons/fi";
import { GiNinjaHeroicStance } from "react-icons/gi";

export default function Skills() {
  const skills = [
    { name: "HTML", icon: <FaHtml5 className="text-orange-500 text-4xl" /> },
    { name: "CSS", icon: <FaCss3Alt className="text-blue-500 text-4xl" /> },
    { name: "JavaScript", icon: <SiJavascript className="text-yellow-400 text-4xl" /> },
    { name: "React", icon: <FaReact className="text-cyan-400 text-4xl" /> },
    { name: "Tailwind", icon: <SiTailwindcss className="text-cyan-300 text-4xl" /> },
    { name: "Next.js", icon: <SiNextdotjs className="text-white text-4xl" /> },
    { name: "Bootstrap", icon: <FaBootstrap className="text-purple-500 text-4xl" /> },
    { name: "Figma", icon: <FiFigma className="text-pink-500 text-4xl" /> },
    
  ];

  return (
    <section
      id="skills"
      className="px-6 md:px-20 py-24 dark:bg-gray-900 text-center scroll-mt-24"
    >
      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold">
          Tools & {" "}
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
            Technology
          </span>
        </h2>
        <div className="w-28 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto mt-3"></div>
      </div>

      <br></br>
      <br></br>
      <br></br>
      <br></br>
      <br></br>

      {/* Skills Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {skills.map((skill, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-[#111827] border border-gray-700 p-6 rounded-xl shadow-md hover:shadow-blue-500/20 hover:border-blue-400 transition cursor-pointer text-white flex flex-col items-center gap-3"
          >
            {skill.icon}
            <p className="text-lg font-medium">{skill.name}</p>
          </motion.div>
        ))}
      </div>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
    </section>
  );
}
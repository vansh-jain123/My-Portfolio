import React from "react";
import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    { 
      img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEw6y_4rGrgWYHENBWhmJmh6UBV78wulk8BA&s", 
      title:"EZ Website", 
      tag:"React js, tailwind css, API",
      link: "https://lustrous-duckanoo-0a2caa.netlify.app/" 
    },
    { img:"https://www.artify360.com/wp-content/uploads/2022/12/Employee-Management-Software-in-Bahrain.jpg", title:"Employee Management System", tag:"React js, Tailwind" },
    { img:"https://www.figma.com/community/resource/22a87903-9889-4d1d-a650-bd31ec526f94/thumbnail", title:"Fitness App", tag:"CSS, JS, Express" },
    { img:"https://img.freepik.com/premium-photo/travel-traveling-symbolic-picture-vacation-background-15_1032298-2376.jpg?semt=ais_incoming&w=740&q=80", title:"Travel Website", tag:"Bootstrap, JS" },
  ];

  return (
    <section id="projects" className="px-10 py-20 bg-[#020817] text-center scroll-mt-24">
      
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold">
          My {" "}
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
            Projects
          </span>
        </h2>
        <div className="w-28 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto mt-3"></div>
      </div>

       <br></br>
      <br></br>
      <br></br>

      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5 max-w-7xl mx-auto">
        {projects.map((work, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.2 }}
            className="rounded-xl overflow-hidden shadow hover:shadow-lg transition"
          >
            <img src={work.img} className="w-full h-48 object-cover" />

            <div className="p-3 bg-white/90 dark:bg-gray-900 text-left">
              <a href={work.link} target="_blank" rel="noopener noreferrer">
                <h4 className="font-semibold dark:text-white hover:text-blue-400 transition cursor-pointer">
                  {work.title}
                </h4>
              </a>
              <p className="text-sm text-gray-600 dark:text-gray-300">{work.tag}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <br></br>
      <br></br>
      <br></br>

      <a href="https://github.com/vansh-jain123?tab=repositories" target="_blank">
        <button className="mt-8 border px-6 py-2 rounded-full bg-gradient-to-r cursor-pointer from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transition duration-300 shadow-lg shadow-purple-500/3">
          Show More Projects →
        </button>
      </a>
    </section>
  );
}

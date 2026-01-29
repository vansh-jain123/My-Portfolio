import React from "react";
import { motion } from "framer-motion";
import myImage from "/src/assets/images/imgg.jpg";

export default function About() {
  const experiences = [
    {
      side: "left",
      title: "Frontend Developer",
      company: "Prodesk IT",
      duration: "June 2025 - July 2025",
      description:
        "I built responsive user interfaces using React, JavaScript, and Tailwind CSS. Improved UI performance, optimized components, and collaborated with the development team to enhance overall user experience.",
    },
    {
      side: "right",
      title: "Search Engine Optimization",
      company: "SysBolt",
      duration: "May 2024 - June 2024",
      description:
        "Worked as an SEO Intern at Sysbolt, where I performed keyword research, optimized content for better rankings, created SEO-friendly articles, and assisted in boosting website visibility using tools like Semrush and Surfer SEO.",
    },
  ];

  return (
    <section
      id="about"
      className="px-6 md:px-20 py-24 bg-[#020817] text-white scroll-mt-24"
    >
      {/* ======================== ABOUT ME HEADER ======================== */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold">
          About{" "}
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
            Me
          </span>
        </h2>
        <div className="w-28 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto mt-3"></div>
      </div>

      {/* ======================== ABOUT ME SECTION ======================== */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <div className="rounded-3xl overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.6)] border border-gray-700">
            <img
              src={myImage}
              className="w-[300px] md:w-[360px] h-[360px] object-cover"
              alt="Profile"
            />
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-semibold mb-4">Who am I?</h3>

          <p className="text-gray-300 leading-relaxed mb-6">
            Hello! I'm{" "}
            <span className="text-blue-400 font-semibold">
              Vansh Jain
            </span>{" "}
            a final-year Computer Science student with a
            strong interest in full-stack development, data structures, and
            algorithms. This website is my personal portfolio where I write
            about my journey and about my developing world. I’ve worked on
            multiple personal projects. I enjoy learning new technologies and contributing to
            open-source communities. 
          </p>
<br></br>
          {/* Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 text-gray-300 mb-8">
            <p>
              <span className="font-semibold text-white">Name:</span> Vansh Jain
            </p>
            <p>
              <span className="font-semibold text-white">Age:</span> 21
            </p>

            <p>
              <span className="font-semibold text-white">Email:</span>{" "}
              jainankurvansh@gmail.com
            </p>
            <p>
              <span className="font-semibold text-white">Experience:</span>{" "}
              Fresher
            </p>

            <p>
              <span className="font-semibold text-white">Location:</span> Baghpat, UP
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <a href="/src/assets/resume.pdf" download="Vansh-Jain-CV">
              <button className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold shadow-lg hover:opacity-90 transition">
                Download CV
              </button>
            </a>

            <a href="#contact">
              <button className="px-6 py-3 rounded-full border border-blue-400 text-blue-400 hover:bg-blue-500 hover:text-white transition">
                Contact Me
              </button>
            </a>
          </div>
        </motion.div>
      </div>

      {/* ======================== EXPERIENCE SECTION ======================== */}
      <div className="mt-32">
        <h2 className="text-center text-4xl font-bold mb-16">
          My{" "}
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
            Experience/Trainings
          </span>
        </h2>

        <div className="relative max-w-6xl mx-auto px-6 md:px-10">
          {/* Vertical Line */}
          <div className="absolute left-1/2 top-0 h-full w-[2px] bg-gray-600 transform -translate-x-1/2"></div>

          {/* Starting Dot */}
          <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"></div>

          {/* Cards */}
          <div className="space-y-20 mt-10">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: exp.side === "right" ? 80 : -80 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className={`relative w-full md:w-[45%] ${
                  exp.side === "right"
                    ? "ml-auto text-left"
                    : "mr-auto text-left"
                }`}
              >
                <div className="bg-[#111827] border border-gray-700 p-6 rounded-xl shadow-md">
                  <h3 className="text-xl font-semibold">{exp.title}</h3>
                  <p className="text-blue-400 font-medium mt-1">
                    {exp.company} • {exp.duration}
                  </p>
                  <p className="text-gray-300 mt-3 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
 
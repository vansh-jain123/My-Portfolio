import React from "react";
import { motion } from "framer-motion";
import myImage from "/src/assets/images/imgg.jpg";
import resumeFile from "/src/assets/resume.pdf";

export default function Home() {
  return (
    <section
      id="home"
      className="text-center py-16 scroll-mt-24 dark:bg-gray-900  transition-colors duration-300"
    >
      <motion.img
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.6 }}
        src={myImage}
        alt="Profile"
        className="w-32 h-32 rounded-full mx-auto mb-6"
      />

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-5xl dark:text-white"
      >
        Hi! I'm <span className="font-semibold">Vansh Jain</span>
      </motion.p>
<br></br>
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-2xl font-bold mt-3 dark:text-white"
      >
        Frontend Web Developer <br /> based in India.
      </motion.h2>
<br></br>
      <p className="mt-4 text-gray-700 text-lg dark:text-gray-300 max-w-xl mx-auto">
        I’m a passionate Web Developer and DSA Enthusiast who loves turning
        ideas into responsive and interactive websites. Currently pursuing
        B.Tech in Computer Science. I actively solve coding problems and build
        real-world projects.
      </p>
<br></br>
{/* Buttons */}
<div className="mt-8 flex justify-center gap-4">
  {/* Hire Me Button */}
  <motion.a
    href="#contact"
    whileHover={{ scale: 1.05 }}
    className="px-6 py-3 rounded-full text-white font-semibold 
      bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg"
  >
    Hire Me
  </motion.a>

  {/* View Work Button */}
  <motion.a
    href="#work"
    whileHover={{ scale: 1.05 }}
    className="px-6 py-3 rounded-full font-semibold border 
      border-blue-400 text-blue-400 hover:bg-blue-500 
      hover:text-white transition"
  >
    View Work
  </motion.a>
</div>

{/* Social Icons */}
<div className="mt-8 flex justify-center gap-5">
  {/* GitHub */}
  <a
    href="https://github.com/vansh-jain123"
    target="_blank"
    className="w-12 h-12 rounded-full bg-[#1a1f2e] flex items-center justify-center 
      hover:bg-[#242b3d] transition"
  >
    <i className="text-white text-xl">
      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" width="24" height="24" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577v-2.234c-3.338.728-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.757-1.333-1.757-1.089-.745.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.776.418-1.305.762-1.604-2.665-.305-5.466-1.334-5.466-5.931 0-1.31.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23a11.52 11.52 0 013.003-.404 11.48 11.48 0 013.003.404c2.292-1.552 3.298-1.23 3.298-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.804 5.624-5.475 5.921.43.372.823 1.102.823 2.222v3.293c0 .322.218.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
    </i>
  </a>

  {/* LinkedIn */}
  <a
    href="https://www.linkedin.com/in/vansh-jain-89501825a/"
    target="_blank"
    className="w-12 h-12 rounded-full bg-[#1a1f2e] flex items-center justify-center 
      hover:bg-[#242b3d] transition"
  >
    <i className="text-white text-2xl">
      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" width="23" height="23" viewBox="0 0 24 24"><path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8h4.56v13.78H.22V8zM8.78 8h4.37v1.88h.06c.61-1.15 2.1-2.36 4.32-2.36 4.62 0 5.47 3.04 5.47 6.99v8.27h-4.56v-7.34c0-1.75-.03-4-2.44-4-2.44 0-2.82 1.9-2.82 3.87v7.47H8.78V8z"/></svg>
    </i>
  </a>

  {/* Instagram */}
  <a
    href="https://www.instagram.com/_v.j001/"
    target="_blank"
    className="w-12 h-12 rounded-full bg-[#1a1f2e] flex items-center justify-center 
      hover:bg-[#242b3d] transition"
  >
    <i className="text-white text-xl">
      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" width="20" height="20" viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.584.012 4.85.07 1.17.055 1.97.24 2.43.403a4.92 4.92 0 011.77 1.153 4.93 4.93 0 011.15 1.77c.16.46.35 1.26.4 2.43.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.24 1.97-.4 2.43a4.93 4.93 0 01-1.15 1.77 4.92 4.92 0 01-1.77 1.15c-.46.16-1.26.35-2.43.4-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.97-.24-2.43-.4a4.92 4.92 0 01-1.77-1.15 4.93 4.93 0 01-1.15-1.77c-.16-.46-.35-1.26-.4-2.43C2.21 15.78 2.2 15.4 2.2 12.2s.01-3.58.07-4.85c.05-1.17.24-1.97.4-2.43a4.93 4.93 0 011.15-1.77A4.92 4.92 0 015.59 2.43c.46-.16 1.26-.35 2.43-.4C9.29 2.23 9.68 2.2 12 2.2m0-2.2C8.735 0 8.332.015 7.052.072 5.772.13 4.84.312 4.068.6a7.13 7.13 0 00-2.57 1.67A7.16 7.16 0 00.6 4.068C.312 4.84.13 5.772.072 7.052.015 8.332 0 8.735 0 12s.015 3.668.072 4.948c.058 1.28.24 2.212.528 2.984a7.13 7.13 0 001.67 2.57 7.13 7.13 0 002.57 1.67c.77.29 1.7.47 2.98.53 1.28.06 1.68.07 4.95.07s3.67-.01 4.95-.07c1.28-.06 2.21-.24 2.98-.53a7.13 7.13 0 002.57-1.67 7.13 7.13 0 001.67-2.57c.29-.77.47-1.7.53-2.98.06-1.28.07-1.68.07-4.95s-.01-3.67-.07-4.95c-.06-1.28-.24-2.21-.53-2.98a7.13 7.13 0 00-1.67-2.57A7.13 7.13 0 0019.94.6c-.77-.29-1.7-.47-2.98-.53A82.8 82.8 0 0012 0z"/><circle cx="12" cy="12" r="3.2"/><circle cx="18.5" cy="5.5" r="1.5"/></svg>
    </i>
  </a>

</div>

     
    </section>
  );
}

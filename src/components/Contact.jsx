import React from "react";
import { motion } from "framer-motion";
import { 
  MapPin,
  Mail,
  Phone,
  Github,
  Linkedin,
  Instagram
} from "lucide-react";

export default function Contact() {

  const contactInfo = {
    location: "Baghpat, UP",
    email: "jainankurvansh@gmail.com",
    phone: "+91-9760743159",
  };

  
  return (
    <section 
      id="contact" 
      className="px-6 md:px-20 py-24 scroll-mt-24 dark:bg-gray-900 text-white"
    >
      {/* Heading */}
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-5xl font-extrabold mb-2"
        >
          Get in 
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
            {" "}Touch
          </span>
        </motion.h2>
        <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto rounded-full"></div>
      </div>

      {/* GRID → Swapped Left & Right */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-48 lg:gap-60">

        {/* LEFT SIDE → Send Me a Message */}
        <div className="space-y-6">
          <h3 className="text-3xl font-bold mb-8">Send Me a Message</h3>

          <motion.form
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Name + Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-left mb-2 text-gray-300">Your Name</label>
                <input 
                  id="name"
                  className="dark:bg-gray-900 border border-gray-700 p-4 rounded-xl w-full text-white placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500 transition" 
                  type="text" 
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-left mb-2 text-gray-300">Your Email</label>
                <input 
                  id="email"
                  className="dark:bg-gray-900 border border-gray-700 p-4 rounded-xl w-full text-white placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500 transition" 
                  type="email" 
                />
              </div>
            </div>
            
            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-left mb-2 text-gray-300">Message</label>
              <textarea 
                id="message"
                className="dark:bg-gray-900 border border-gray-700 p-4 rounded-xl w-full text-white placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500 transition resize-y" 
                rows="6" 
              ></textarea>
            </div>
            
            {/* Button */}
            <button 
              type="submit" 
              className="mt-6 w-full sm:w-auto px-8 py-3 cursor-pointer rounded-full text-lg font-semibold bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transition duration-300 shadow-lg shadow-purple-500/30"
            >
              Send Message →
            </button>
          </motion.form>
        </div>

        {/* RIGHT SIDE → Contact Information */}
        <div className="space-y-12">
          <h3 className="text-3xl font-bold mb-4">Contact Information</h3>

          <p className="text-gray-400 leading-relaxed max-w-lg">
            Feel free to reach out to me for any questions or opportunities. I'm always open to discussing new projects, creative ideas or opportunities to be part of your vision.
          </p>

          <div className="space-y-6">
            
            {/* Location */}
            <div className="flex items-start space-x-4">
              <MapPin className="text-blue-400 text-xl mt-1 flex-shrink-0" />
              <div>
                <p className="font-semibold text-lg">Location</p>
                <p className="text-gray-400">{contactInfo.location}</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start space-x-4">
              <Mail className="text-blue-400 text-xl mt-1 flex-shrink-0" />
              <div>
                <p className="font-semibold text-lg">Email</p>
                <p className="text-gray-400">{contactInfo.email}</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start space-x-4">
              <Phone className="text-blue-400 text-xl mt-1 flex-shrink-0" />
              <div>
                <p className="font-semibold text-lg">Phone</p>
                <p className="text-gray-400">{contactInfo.phone}</p>
              </div>
            </div>
          </div>

          {/* Social Icons */}
          <div className="pt-6">
  <h4 className="text-xl font-semibold mb-4">Follow Me</h4>

  <div className="flex space-x-6">

    {/* GitHub */}
    <a
      href="https://github.com/vansh-jain123"
      className="w-12 h-12 rounded-full bg-[#293452] flex items-center justify-center 
                 hover:bg-[#242b3d] transition"
    >
      <Github className="text-white text-xl" />
    </a>

    {/* LinkedIn */}
    <a
      href="https://www.linkedin.com/in/vansh-jain-89501825a/"
      className="w-12 h-12 rounded-full bg-[#293452] flex items-center justify-center 
                 hover:bg-[#242b3d] transition"
    >
      <Linkedin className="text-white text-xl" />
    </a>

    {/* Instagram */}
    <a
      href="https://www.instagram.com/_v.j001/"
      className="w-12 h-12 rounded-full bg-[#293452] flex items-center justify-center 
                 hover:bg-[#242b3d] transition"
    >
      <Instagram className="text-white text-xl" />
    </a>

  </div>
</div>


        </div>

      </div>
    </section>
  );
}

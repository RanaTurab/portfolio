import { motion } from "framer-motion";
import {
  FiGithub,
  FiTwitter,
  FiInstagram,
  FiFacebook,
  FiMail,
} from "react-icons/fi";


export default function Footer() {
  return (
    <footer className="bg-black text-white px-6 py-16 border-t border-white/10">
      
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
        
        {/* Left Text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center md:text-left"
        >
          <h2 className="text-2xl font-bold">
            Let’s build something amazing 🚀
          </h2>
          <p className="text-gray-400 text-sm mt-2">
            Designed & built with React + Framer Motion
          </p>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex gap-5 text-xl"
        >
          <SocialIcon icon={<FiGithub />} link="https://github.com/RanaTurab" />
          <SocialIcon icon={<FiTwitter />} link="https://wa.me/message/KZUQ2QJNLU3GO1" />
          <SocialIcon icon={<FiInstagram />} link="https://www.instagram.com/rana.turab/" />
          <SocialIcon icon={<FiFacebook />} link="https://www.facebook.com/public/Hafiz-Rana-Turab" />
          <SocialIcon icon={<FiMail />} link="turabhafiz@gmail.com" />
        </motion.div>
      </div>

      {/* Bottom line */}
      <div className="text-center text-gray-500 text-xs mt-10">
        © {new Date().getFullYear()} My Portfolio. All rights reserved.
      </div>
    </footer>
  );
}

/* Reusable Icon Button */
function SocialIcon({ icon, link }) {
  return (
    <motion.a
      href={link}
      target="_blank"
      whileHover={{ scale: 1.2, rotate: 5 }}
      whileTap={{ scale: 0.9 }}
      className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-indigo-500/20 hover:border-indigo-400 transition"
    >
      {icon}
    </motion.a>
  );
}


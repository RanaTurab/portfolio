import { motion } from "framer-motion";
import { FiMail, FiPhone, FiSend } from "react-icons/fi";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  return (
    <section className="bg-black text-white py-24 px-6">
      
      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-center text-4xl font-bold mb-12"
      >
        Get In Touch
      </motion.h2>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
        
        {/* LEFT INFO */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <h3 className="text-2xl font-semibold">
            Let’s talk about your project 🚀
          </h3>

          <p className="text-gray-400">
            I’m available for freelance work and collaborations. 
            Feel free to reach out anytime.
          </p>

          <div className="space-y-3 text-gray-300">
            <p className="flex items-center gap-2">
              <FiMail /> turabhafiz@email.com
            </p>
            <p className="flex items-center gap-2">
              <FiPhone /> +92 318 8095904
            </p>
          </div>
        </motion.div>

        {/* RIGHT FORM */}
        <motion.form
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <input
            type="text"
            placeholder="Your Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            className="w-full p-3 rounded bg-white/5 border border-white/10 focus:border-indigo-400 outline-none"
          />

          <input
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            className="w-full p-3 rounded bg-white/5 border border-white/10 focus:border-indigo-400 outline-none"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            value={form.message}
            onChange={(e) =>
              setForm({ ...form, message: e.target.value })
            }
            className="w-full p-3 rounded bg-white/5 border border-white/10 focus:border-indigo-400 outline-none"
          />

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center justify-center gap-2 w-full bg-indigo-600 hover:bg-indigo-500 py-3 rounded font-medium"
          >
           <link rel="stylesheet" href="https://wa.me/message/KZUQ2QJNLU3GO1" /> Send Message <FiSend />
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
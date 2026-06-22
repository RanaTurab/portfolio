import { motion } from "framer-motion";
import { useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import captureImage from "../assets/Capture.PNG";

const TOGGLE_CLASSES =
  "text-sm font-medium flex items-center gap-2 px-4 py-2 relative z-10";

export default function Light() {
  const [selected, setSelected] = useState("light");

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-cover opacity-70"
        style={{ backgroundImage: `url(${captureImage})`, backgroundPosition: "center 35%" }}
        animate={{ scale: [1, 1.03, 1], rotate: [0, 1.2, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />

      <div
        className={`absolute inset-0 transition-colors duration-500 ${
          selected === "light"
            ? "bg-white/50 bg-blend-screen"
            : "bg-slate-950/40 bg-blend-color"
        }`}
      />

      <div className="relative z-10 grid min-h-screen place-content-center px-6 text-center">
        <div className="mx-auto max-w-4xl space-y-6">
          <h1 className="text-5xl font-bold text-white drop-shadow-lg">
            {selected === "light" ? "Bright Ideas" : "Deep Ideas"}
          </h1>
          <p className="text-xl text-white drop-shadow-lg">
           Welcome! Let's turn ideas into applications
          </p>
          <div className="mt-10 flex justify-center">
            <SliderToggle selected={selected} setSelected={setSelected} />
          </div>
        </div>
      </div>
    </div>
  );
}

function SliderToggle({ selected, setSelected }) {
  return (
    <div className="relative flex w-fit items-center rounded-full bg-white/20 p-1 backdrop-blur-sm shadow-lg">
      
      {/* SLIDER BACKGROUND */}
      <motion.div
        layout
        className="absolute top-0 bottom-0 w-1/2 rounded-full bg-linear-to-r from-violet-600 to-indigo-600"
        animate={{
          x: selected === "light" ? 0 : "100%",
        }}
        transition={{ type: "spring", damping: 18, stiffness: 250 }}
      />

      {/* LIGHT */}
      <button
        className={`${TOGGLE_CLASSES} ${
          selected === "light" ? "text-white" : "text-white/60"
        }`}
        onClick={() => setSelected("light")}
      >
        <FiMoon />
        Light
      </button>

      {/* DARK */}
      <button
        className={`${TOGGLE_CLASSES} ${
          selected === "dark" ? "text-white" : "text-white/60"
        }`}
        onClick={() => setSelected("dark")}
      >
        <FiSun />
        Dark
      </button>
    </div>
  );
}
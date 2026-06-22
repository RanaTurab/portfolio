import { Stars } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useEffect } from "react";
import { FiArrowRight } from "react-icons/fi";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  animate,
} from "framer-motion";

const COLORS_TOP = ["#13FFAA", "#1E67C6", "#CE84CF", "#DD335C"];

export const AuroraHero = () => {
  const color = useMotionValue(COLORS_TOP[0]);

  useEffect(() => {
    animate(color, COLORS_TOP, {
      ease: "easeInOut",
      duration: 10,
      repeat: Infinity,
      repeatType: "mirror",
    });
  }, [color]);

  const backgroundImage = useMotionTemplate`
    radial-gradient(125% 125% at 50% 0%, #020617 50%, ${color})
  `;

  const border = useMotionTemplate`1px solid ${color}`;
  const boxShadow = useMotionTemplate`0px 4px 24px ${color}`;

  return (
    <motion.section
      style={{ backgroundImage }}
      className="relative grid min-h-screen place-content-center overflow-hidden px-4 py-24 text-gray-200"
    >
      {/* CONTENT */}
      <div className="relative z-10 flex flex-col items-center">
        <span className="mb-2 rounded-full bg-white/10 px-3 py-1 text-sm">
        🔥 Available for New Projects 
        </span>

        <h1 className="max-w-3xl text-center text-4xl font-semibold sm:text-4xl">
          ⚡ Crafting fast, scalable web applications 
        </h1>

        <p className="my-6 max-w-xl text-center text-gray-300">
       With React,Tailwind and node.js.
        </p>

        <motion.button
          style={{ border, boxShadow }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 rounded-full bg-black/30 px-5 py-2"
        >
      Let's Work Together
          <FiArrowRight />
        </motion.button>
      </div>

      {/* STARS BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <Canvas>
          <Stars radius={50} count={2000} factor={4} fade speed={5} />
        </Canvas>
      </div>
    </motion.section>
  );
};
export default AuroraHero;
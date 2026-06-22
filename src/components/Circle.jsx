import { motion } from "framer-motion";

export const Circle = () => {
  return (
    <div className="grid place-content-center bg-black px-6 py-24 text-white">
      <h1 className="text-center text-5xl font-bold leading-snug">
        Build{" "}
        <span className="relative inline-block">
          Amazing

          <svg
            viewBox="0 0 300 80"
            className="absolute left-0 top-0 w-full h-full"
          >
            <motion.path
              d="M20 60 C 60 10, 120 10, 160 60 S 260 110, 280 40"
              fill="transparent"
              stroke="#00ffcc"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"

              /* ✍️ DRAW ANIMATION */
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{
                duration: 1.8,
                ease: "easeInOut",
              }}
            />
          </svg>
        </span>{" "}
        Experiences
      </h1>
    </div>
  );
};
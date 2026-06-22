import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FiArrowUpRight } from "react-icons/fi";

/* ---------------- MAIN COMPONENT ---------------- */
export const Hero = () => {
  return (
    <div className="bg-black text-white">
      <TextParallaxContent
        imgUrl="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2671"
        subheading="Collaborate"
        heading="

Ideas. Code. Innovation. Together."
      >
        <ExampleContent />
      </TextParallaxContent>

      <TextParallaxContent
        imgUrl="https://images.unsplash.com/photo-1530893609608-32a9af3aa95c?q=80&w=2564"
        subheading="Quality"
        heading="Never compromise."
      >
        <ExampleContent />
      </TextParallaxContent>

      <TextParallaxContent
        imgUrl="https://images.unsplash.com/photo-1504610926078-a1611febcad3?q=80&w=2416"
        subheading="Modern"
        heading="Dress for the best."
      >
        <ExampleContent />
      </TextParallaxContent>
    </div>
  );
};

/* ---------------- SECTION WRAPPER ---------------- */
const TextParallaxContent = ({ imgUrl, subheading, heading, children }) => {
  return (
    <div className="px-3 md:px-6">
      <div className="relative h-[150vh]">
        <StickyImage imgUrl={imgUrl} />
        <OverlayCopy subheading={subheading} heading={heading} />
      </div>
      {children}
    </div>
  );
};

/* ---------------- STICKY IMAGE ---------------- */
const StickyImage = ({ imgUrl }) => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <motion.div
      ref={ref}
      className="sticky top-0 h-screen w-full overflow-hidden rounded-3xl"
      style={{
        scale,
        backgroundImage: `url(${imgUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <motion.div
        className="absolute inset-0 bg-black/60"
        style={{ opacity }}
      />
    </motion.div>
  );
};

/* ---------------- OVERLAY TEXT ---------------- */
const OverlayCopy = ({ subheading, heading }) => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [200, -200]);
  const opacity = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0, 1, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ y, opacity }}
      className="absolute inset-0 flex flex-col items-center justify-center text-white text-center"
    >
      <p className="text-xl md:text-3xl mb-2">{subheading}</p>
      <h2 className="text-4xl md:text-7xl font-bold">{heading}</h2>
    </motion.div>
  );
};

/* ---------------- CONTENT ---------------- */
const ExampleContent = () => (
  <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 px-4 py-20 md:grid-cols-12">
    <h2 className="col-span-1 text-1xl font-bold md:col-span-4">
Full-stack solutions with modern technologies
    </h2>

    <div className="col-span-1 md:col-span-8">
      <p className="mb-4 text-xl text-neutral-600 md:text-2xl">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi
        blanditiis soluta eius quam modi aliquam.
      </p>

      <p className="mb-8 text-xl text-neutral-600 md:text-2xl">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium
        reiciendis blanditiis.
      </p>

      <button className="rounded bg-neutral-900 px-8 py-4 text-white hover:bg-neutral-700">
        Learn more <FiArrowUpRight className="inline" />
      </button>
    </div>
  </div>
);
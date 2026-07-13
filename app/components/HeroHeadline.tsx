"use client";

import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.15 },
  },
};

const word = {
  hidden: { y: "110%" },
  show: {
    y: "0%",
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function HeroHeadline({ lines }: { lines: string[] }) {
  return (
    <motion.h1
      className="max-w-4xl font-display text-5xl leading-[1.05] text-ivory md:text-7xl"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-1">
          <motion.span className="inline-block" variants={word}>
            {line}
          </motion.span>
        </span>
      ))}
    </motion.h1>
  );
}

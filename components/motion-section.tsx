"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type MotionSectionProps = HTMLMotionProps<"section"> & {
  children: ReactNode;
  delay?: number;
};

export function MotionSection({ children, className, delay = 0, ...props }: MotionSectionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
      className={cn("mx-auto w-full max-w-7xl px-6 py-16 sm:py-20 lg:px-8", className)}
      {...props}
    >
      {children}
    </motion.section>
  );
}

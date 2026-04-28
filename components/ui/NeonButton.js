"use client";
import { motion } from "framer-motion";
import { twMerge } from "tailwind-merge";

export default function NeonButton({ children, onClick, className, color = "cyan", ...props }) {
  const colorMap = {
    cyan: "neon-text-cyan neon-box-cyan border-cyan-400 hover:bg-cyan-900/30",
    magenta: "neon-text-magenta neon-box-magenta border-fuchsia-400 hover:bg-fuchsia-900/30",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={twMerge(
        "px-6 py-3 rounded-md border text-lg font-semibold tracking-wider uppercase transition-colors duration-300",
        colorMap[color],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}

import { twMerge } from "tailwind-merge";

export default function GlassCard({ children, className, glowColor = "cyan", ...props }) {
  const glowMap = {
    cyan: "border-cyan-500/30 hover:border-cyan-400/60 shadow-[0_0_15px_rgba(0,255,255,0.1)] hover:shadow-[0_0_20px_rgba(0,255,255,0.3)]",
    magenta: "border-fuchsia-500/30 hover:border-fuchsia-400/60 shadow-[0_0_15px_rgba(255,0,255,0.1)] hover:shadow-[0_0_20px_rgba(255,0,255,0.3)]",
    none: "border-white/10 hover:border-white/20",
  };

  return (
    <div
      className={twMerge(
        "glass-panel rounded-xl p-6 transition-all duration-300",
        glowMap[glowColor],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

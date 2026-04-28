"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import NeonButton from "../components/ui/NeonButton";
import GlassCard from "../components/ui/GlassCard";
import { ShieldCheck, Activity, Eye, ArrowRight } from "lucide-react";

export default function LandingPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } }
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Background glowing effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-fuchsia-600/20 rounded-full blur-[120px] pointer-events-none" />
      
      <main className="container mx-auto px-6 py-20 flex flex-col items-center justify-center relative z-10">
        <motion.div 
          className="text-center max-w-4xl mx-auto"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="mb-6 inline-block">
            <span className="px-4 py-1.5 rounded-full border border-cyan-500/50 bg-cyan-950/30 text-cyan-400 text-sm font-semibold tracking-widest uppercase shadow-[0_0_15px_rgba(0,255,255,0.2)]">
              Next-Gen AI Ethics
            </span>
          </motion.div>
          
          <motion.h1 
            variants={itemVariants}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8"
          >
            Build Fair AI. <br />
            <span className="neon-text-cyan">Detect Bias</span> Before It Matters.
          </motion.h1>
          
          <motion.p 
            variants={itemVariants}
            className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            An advanced, real-time platform to analyze datasets, simulate model outcomes, 
            and eliminate hidden disparities in your AI decision pipelines.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-center gap-6">
            <Link href="/dashboard">
              <NeonButton color="cyan" className="flex items-center gap-2">
                Analyze Dataset <ArrowRight size={20} />
              </NeonButton>
            </Link>
            <Link href="#how-it-works">
              <NeonButton color="magenta" className="bg-transparent text-fuchsia-400">
                How It Works
              </NeonButton>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full mt-32 grid md:grid-cols-3 gap-8"
          id="how-it-works"
        >
          <GlassCard glowColor="cyan" className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-cyan-900/50 flex items-center justify-center mb-6 neon-box-cyan">
              <Eye className="text-cyan-400" size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Analyze Data</h3>
            <p className="text-gray-400">
              Upload your dataset and instantly detect hidden patterns that could lead to unfair outcomes based on sensitive attributes.
            </p>
          </GlassCard>

          <GlassCard glowColor="magenta" className="flex flex-col items-center text-center md:-translate-y-4">
            <div className="w-16 h-16 rounded-full bg-fuchsia-900/50 flex items-center justify-center mb-6 neon-box-magenta">
              <Activity className="text-fuchsia-400" size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Simulate Decisions</h3>
            <p className="text-gray-400">
              Run real-time simulations to see how your ML model would distribute approvals vs. rejections across different demographics.
            </p>
          </GlassCard>

          <GlassCard glowColor="cyan" className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-cyan-900/50 flex items-center justify-center mb-6 neon-box-cyan">
              <ShieldCheck className="text-cyan-400" size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Ensure Fairness</h3>
            <p className="text-gray-400">
              Receive actionable insights and real-time alerts to mitigate bias and improve your Disparate Impact Ratio (DIR).
            </p>
          </GlassCard>
        </motion.div>
      </main>
    </div>
  );
}

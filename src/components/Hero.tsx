import { motion } from 'motion/react';
import { ArrowRight, Download, Code2, Settings } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-blue/20 rounded-full blur-[128px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[128px] animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-white/10 text-xs font-mono text-brand-blue mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-blue opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-blue"></span>
            </span>
            Available for Freelance & Remote Work
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
          >
            Building transitions through <br />
            <span className="text-gradient">Engineering & Software.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400 mb-10 leading-relaxed px-4"
          >
            Mechanical Engineer evolving into a Full Stack Developer. 
            Blending physical precision with digital scalability to solve 
            complex real-world problems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4"
          >
            <a
              href="#projects"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-brand-blue font-bold blue-glow transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
            >
              View Projects <ArrowRight size={20} />
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/5 border border-white/10 font-bold backdrop-blur-sm transition-all hover:bg-white/10 hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
            >
              Hire Me
            </a>
            <button
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/5 border border-white/10 font-bold backdrop-blur-sm transition-all hover:bg-white/10 hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
            >
              <Download size={20} /> CV
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8 opacity-50"
          >
            <div className="flex items-center justify-center gap-2 font-mono text-xs">
              <Settings size={16} /> PRECISION ENGINEER
            </div>
            <div className="flex items-center justify-center gap-2 font-mono text-xs">
              <Code2 size={16} /> FULL STACK DEV
            </div>
            <div className="flex items-center justify-center gap-2 font-mono text-xs">
              <span className="w-4 h-4 border border-white/40 rounded-sm"></span> PROBLEM SOLVER
            </div>
            <div className="flex items-center justify-center gap-2 font-mono text-xs">
              <span className="w-4 h-4 border border-white/40 rounded-sm"></span> RESEARCHER
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1"
      >
        <div className="w-1 h-2 bg-brand-blue rounded-full" />
      </motion.div>
    </section>
  );
}

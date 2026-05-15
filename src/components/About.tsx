import { motion } from 'motion/react';
import { User, Rocket, Target, Award } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-mono text-brand-blue uppercase tracking-widest mb-4 flex items-center gap-2">
              <User size={16} /> About Me
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              An Engineer's Mindset, <br />
              <span className="text-gradient">A Developer's Craft.</span>
            </h3>
            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
              With a strong background in Mechanical Engineering, I’ve spent years mastering the art of designing systems that work reliably and efficiently. My experience with CAD modeling at Alpha Engineering and manufacturing floor optimization has taught me the value of precision, technical documentation, and critical analysis.
            </p>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Now, I am channeling that same analytical rigor into Full Stack Software Development. I see code as the ultimate engineering material—infinitely versatile and globally scalable. My passion lies in building digital solutions that solve real-world problems, combining engineering principles with modern tech stacks like React, Node.js, and TypeScript.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: <Rocket size={20} />, label: 'Fast Learner' },
                { icon: <Target size={20} />, label: 'Result Oriented' },
                { icon: <Award size={20} />, label: 'Analytical Thinker' },
                { icon: <Award size={20} />, label: 'Team Leader' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-sm font-medium">
                  <div className="text-brand-blue">{item.icon}</div>
                  {item.label}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden relative group">
              <img 
                src="https://images.unsplash.com/photo-1544256718-3bcb237f3974?auto=format&fit=crop&q=80&w=1000" 
                alt="Portrait" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-blue/20 mix-blend-overlay group-hover:bg-transparent transition-colors duration-500" />
            </div>
            
            {/* Stats floating on image */}
            <div className="absolute -bottom-10 -right-10 glass p-8 rounded-2xl hidden md:block">
              <div className="flex gap-8">
                <div>
                  <div className="text-3xl font-bold">4+</div>
                  <div className="text-xs text-gray-400 font-mono">YEARS IN ENG</div>
                </div>
                <div className="w-[1px] bg-white/10" />
                <div>
                  <div className="text-3xl font-bold">10+</div>
                  <div className="text-xs text-gray-400 font-mono">PROJECTS DONE</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

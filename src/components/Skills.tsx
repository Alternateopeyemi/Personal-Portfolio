import { motion } from 'motion/react';
import { SKILLS } from '../constants';
import { Layers } from 'lucide-react';

export default function Skills() {
  const categories = [
    { id: 'engineering' as const, label: 'Mechanical Engineering', icon: 'Settings' },
    { id: 'software' as const, label: 'Software Development', icon: 'Code2' },
    { id: 'tools' as const, label: 'Dev Tools', icon: 'Tool' },
    { id: 'soft' as const, label: 'Soft Skills', icon: 'MessageCircle' },
  ];

  return (
    <section id="skills" className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
          <h2 className="text-sm font-mono text-brand-blue uppercase tracking-widest mb-4 flex items-center justify-center gap-2">
            <Layers size={16} /> Expertise
          </h2>
          <h3 className="text-4xl font-bold">Comprehensive Skillset</h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-3xl group hover:border-brand-blue/30 transition-all"
            >
              <h4 className="text-xl font-bold mb-6 flex items-center gap-2 group-hover:text-brand-blue transition-colors">
                {cat.label}
              </h4>
              <div className="flex flex-wrap gap-2">
                {SKILLS.filter(s => s.category === cat.id).map((skill) => (
                  <span 
                    key={skill.name}
                    className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-xs font-medium text-gray-300 hover:bg-brand-blue/10 hover:text-white hover:border-brand-blue/30 transition-all cursor-default"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

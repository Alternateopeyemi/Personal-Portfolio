import { motion } from 'motion/react';
import { EXPERIENCE } from '../constants';
import { Calendar, Building2, GraduationCap, Code } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
          <h2 className="text-sm font-mono text-brand-blue uppercase tracking-widest mb-4 flex items-center justify-center gap-2">
            <Calendar size={16} /> Roadmap
          </h2>
          <h3 className="text-4xl font-bold">The Journey So Far</h3>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-blue/80 via-white/10 to-transparent transform -translate-x-1/2" />

          <div className="space-y-16">
            {EXPERIENCE.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`relative flex items-center justify-between flex-col md:flex-row gap-8 ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 top-1 w-4 h-4 bg-brand-blue rounded-full transform -translate-x-1/2 blue-glow z-10" />

                <div className="w-full md:w-[45%] pl-12 md:pl-0">
                   <div className="glass p-8 rounded-3xl relative overflow-hidden group hover:border-brand-blue/30 transition-all">
                      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                         {exp.type === 'software' ? <Code size={64} /> : exp.type === 'engineering' ? <Building2 size={64} /> : <GraduationCap size={64} />}
                      </div>

                      <div className="text-xs font-mono text-brand-blue mb-2">{exp.period}</div>
                      <h4 className="text-xl font-bold mb-1">{exp.role}</h4>
                      <div className="text-sm text-gray-400 mb-6 flex items-center gap-2">
                        {exp.company}
                      </div>
                      <ul className="space-y-3">
                        {exp.description.map((item, i) => (
                          <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue mt-1.5 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                   </div>
                </div>
                <div className="hidden md:block w-[45%]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

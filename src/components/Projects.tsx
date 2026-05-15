import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { PROJECTS } from '../constants';
import { Github, ExternalLink, Grid } from 'lucide-react';

export default function Projects() {
  const [filter, setFilter] = useState<'all' | 'engineering' | 'software'>('all');

  const filteredProjects = PROJECTS.filter(p => filter === 'all' || p.category === filter);

  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-mono text-brand-blue uppercase tracking-widest mb-4 flex items-center gap-2">
              <Grid size={16} /> Showcase
            </h2>
            <h3 className="text-4xl font-bold">Featured Projects</h3>
          </motion.div>

          <div className="flex p-1 rounded-2xl glass border-white/5 space-x-1">
            {['all', 'engineering', 'software'].map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category as any)}
                className={`px-6 py-2 rounded-xl text-sm font-medium capitalize transition-all duration-300 ${
                  filter === category ? 'bg-brand-blue text-white blue-glow' : 'text-gray-400 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group glass rounded-3xl overflow-hidden flex flex-col hover:border-brand-blue/30 transition-all"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                  <div className="absolute top-4 right-4 flex gap-2">
                    {project.githubUrl && (
                      <a href={project.githubUrl} className="p-2 rounded-full glass hover:bg-brand-blue transition-colors text-white">
                        <Github size={18} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} className="p-2 rounded-full glass hover:bg-brand-blue transition-colors text-white">
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>

                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex gap-2 mb-4 flex-wrap">
                    {project.techStack.map(tech => (
                      <span key={tech} className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-1 bg-white/5 rounded-md text-gray-400">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <h4 className="text-xl font-bold mb-3">{project.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-3">
                    {project.description}
                  </p>
                  <div className="mt-auto pt-6 border-t border-white/5">
                    <a href="#" className="text-sm font-bold text-brand-blue flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                      Learn More <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

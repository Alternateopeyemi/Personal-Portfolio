import { motion } from 'motion/react';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';

export default function Testimonials() {
  return (
    <section className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-mono text-brand-blue uppercase tracking-widest mb-4">Feedback</h2>
            <h3 className="text-4xl font-bold mb-8">What Professionals Say About My Work</h3>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Working with a multidisciplinary approach means I bring perspectives from both physical engineering and digital development to every project.
            </p>
            <div className="flex -space-x-3">
              {TESTIMONIALS.map((t) => (
                <img 
                  key={t.id} 
                  src={t.avatar} 
                  alt={t.name}
                  className="w-12 h-12 rounded-full border-2 border-[var(--bg-dark)] object-cover"
                  referrerPolicy="no-referrer"
                />
              ))}
              <div className="w-12 h-12 rounded-full border-2 border-[var(--bg-dark)] bg-brand-blue flex items-center justify-center text-xs font-bold">
                +5
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="glass p-8 rounded-3xl relative"
              >
                <Quote className="absolute top-8 right-8 text-brand-blue opacity-20" size={40} />
                <p className="text-gray-300 italic mb-8 relative z-10 leading-relaxed">
                  "{t.content}"
                </p>
                <div className="flex items-center gap-4">
                  <img 
                    src={t.avatar} 
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-bold">{t.name}</h4>
                    <p className="text-sm text-gray-500">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

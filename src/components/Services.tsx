import { motion } from 'motion/react';
import { SERVICES } from '../constants';
import { Code2, Settings, FileText, Layout, ArrowUpRight } from 'lucide-react';

const iconMap: Record<string, any> = {
  Code2: Code2,
  Settings: Settings,
  FileText: FileText,
  Layout: Layout,
};

export default function Services() {
  return (
    <section id="services" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
          <h2 className="text-sm font-mono text-brand-blue uppercase tracking-widest mb-4 flex items-center justify-center gap-2">
            <ArrowUpRight size={16} /> Solutions
          </h2>
          <h3 className="text-4xl font-bold">What I Offer</h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, idx) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group glass p-8 rounded-3xl hover:bg-brand-blue transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:bg-white group-hover:text-brand-blue transition-all">
                  <Icon size={28} className="transition-transform group-hover:rotate-12" />
                </div>
                <h4 className="text-xl font-bold mb-4 group-hover:text-white">{service.title}</h4>
                <p className="text-gray-400 group-hover:text-white/80 leading-relaxed text-sm">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

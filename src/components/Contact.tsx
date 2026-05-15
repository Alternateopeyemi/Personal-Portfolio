import { motion } from 'motion/react';
import { Mail, Linkedin, Github, Send, ExternalLink } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass p-8 sm:p-16 rounded-[3rem] overflow-hidden relative">
          {/* Accent backgrounds */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/10 blur-[80px] -z-10" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/5 blur-[60px] -z-10" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-sm font-mono text-brand-blue uppercase tracking-widest mb-4">Get In Touch</h2>
              <h3 className="text-4xl sm:text-5xl font-bold mb-8 leading-tight">
                Let's Build Something <br />
                <span className="text-gradient">Exceptional Together.</span>
              </h3>
              <p className="text-gray-400 text-lg mb-12 leading-relaxed max-w-md">
                I'm currently looking for new opportunities in Full Stack Development, Freelance Engineering projects, or Remote Software roles.
              </p>

              <div className="space-y-6">
                {[
                  { icon: <Mail size={20} />, label: 'Email', value: 'hello@opeyemi.dev', href: 'mailto:hello@opeyemi.dev' },
                  { icon: <Linkedin size={20} />, label: 'LinkedIn', value: 'linkedin.com/in/opeyemi-daodu', href: '#' },
                  { icon: <Github size={20} />, label: 'GitHub', value: 'github.com/opeyemi-daodu', href: '#' },
                ].map((item, i) => (
                  <a
                    key={i}
                    href={item.href}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-all">
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-xs font-mono text-gray-500 uppercase">{item.label}</div>
                      <div className="font-bold group-hover:text-brand-blue transition-colors flex items-center gap-2">
                        {item.value} <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                  </a>
                ))}
              </div>
              
              <div className="mt-12 flex gap-4">
                 <a href="#" className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-sm font-bold hover:bg-white/10 transition-all flex items-center gap-2">
                    Upwork <ExternalLink size={14} />
                 </a>
                 <a href="#" className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-sm font-bold hover:bg-white/10 transition-all flex items-center gap-2">
                    Fiverr <ExternalLink size={14} />
                 </a>
              </div>
            </div>

            <motion.form
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6 bg-white/[0.02] p-4 sm:p-8 rounded-3xl border border-white/5"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-gray-400 uppercase tracking-wider ml-1">Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-brand-blue transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono text-gray-400 uppercase tracking-wider ml-1">Email</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-brand-blue transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono text-gray-400 uppercase tracking-wider ml-1">Subject</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-brand-blue transition-colors appearance-none">
                  <option className="bg-neutral-900">Software Project</option>
                  <option className="bg-neutral-900">Engineering Consultation</option>
                  <option className="bg-neutral-900">Job Opportunity</option>
                  <option className="bg-neutral-900">General Inquiry</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono text-gray-400 uppercase tracking-wider ml-1">Message</label>
                <textarea 
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-brand-blue transition-colors resize-none"
                ></textarea>
              </div>
              <button 
                className="w-full py-5 rounded-2xl bg-brand-blue font-bold blue-glow flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all group"
              >
                Send Message <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}

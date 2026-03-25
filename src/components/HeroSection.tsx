import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center relative px-6 pt-20">
      <div className="max-w-4xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-primary font-mono text-sm mb-4"
        >
          Hello, I'm
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="font-display text-5xl md:text-7xl font-bold mb-6"
        >
          Vivek{' '}
          <span className="text-primary">Chaurasiya</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-8"
        >
          Computer Science & Design undergraduate at MITS-DU, Gwalior. Passionate about
          building scalable applications, AI, and data-driven systems.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex items-center justify-center gap-4 mb-12"
        >
          <a href="https://github.com/VivekChaurasiya95" target="_blank" rel="noreferrer" className="p-3 rounded-full border border-border hover:border-primary hover:text-primary transition-colors text-muted-foreground">
            <Github size={20} />
          </a>
          <a href="https://linkedin.com/in/vivek-chaurasiya-722037315" target="_blank" rel="noreferrer" className="p-3 rounded-full border border-border hover:border-primary hover:text-primary transition-colors text-muted-foreground">
            <Linkedin size={20} />
          </a>
          <a href="mailto:vivekchaurasiya943@gmail.com" className="p-3 rounded-full border border-border hover:border-primary hover:text-primary transition-colors text-muted-foreground">
            <Mail size={20} />
          </a>
        </motion.div>
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm"
        >
          Scroll down <ArrowDown size={16} className="animate-bounce" />
        </motion.a>
      </div>
    </section>
  );
}

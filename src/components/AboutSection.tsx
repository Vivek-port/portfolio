import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Code } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-4xl font-bold mb-12 text-center"
        >
          About <span className="text-primary">Me</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-muted-foreground text-lg leading-relaxed mb-10 text-center max-w-3xl mx-auto"
        >
          Computer Science and Design undergraduate at Madhav Institute of Technology and Science (MITS-DU), Gwalior
          with strong foundations in programming and problem solving. Proficient in C++, Python, and JavaScript with
          growing experience in full-stack web development and software engineering principles. Passionate about building
          scalable applications and exploring artificial intelligence and data-driven systems to solve real-world problems.
        </motion.p>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: GraduationCap, title: 'Education', desc: 'B.Tech CSE & Design, MITS-DU (2024–2028) — CGPA: 8.38/10' },
            { icon: MapPin, title: 'Location', desc: 'Gwalior, Madhya Pradesh, India' },
            { icon: Code, title: 'Focus', desc: 'Full-Stack Development, AI & Data Science' },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-card border border-border rounded-2xl p-6 text-center"
            >
              <item.icon className="mx-auto mb-3 text-primary" size={28} />
              <h3 className="font-display font-semibold text-foreground mb-1">{item.title}</h3>
              <p className="text-muted-foreground text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

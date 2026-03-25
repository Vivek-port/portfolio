import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Languages',
    skills: ['Python', 'C', 'C++', 'JavaScript', 'SQL'],
  },
  {
    title: 'Frameworks & Libraries',
    skills: ['React', 'FastAPI', 'Flask', 'NumPy', 'Pandas', 'Matplotlib', 'Tailwind CSS'],
  },
  {
    title: 'Tools & Platforms',
    skills: ['Git & GitHub', 'VS Code', 'Jupyter Notebook', 'MS Excel', 'Canva'],
  },
  {
    title: 'CS Fundamentals',
    skills: ['DSA', 'OOPS', 'System Design', 'DBMS', 'Operating Systems'],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-4xl font-bold mb-12 text-center"
        >
          Tech <span className="text-primary">Stack</span>
        </motion.h2>
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.1 }}
              className="bg-card border border-border rounded-2xl p-6"
            >
              <h3 className="font-display text-lg font-semibold text-foreground mb-4">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-sm rounded-lg bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors border border-border"
                  >
                    {skill}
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

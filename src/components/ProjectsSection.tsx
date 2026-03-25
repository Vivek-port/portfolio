import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'HSER – Human Skill Extinction Radar',
    period: 'Dec 2025 – Jan 2025',
    stack: ['Python', 'React.js', 'FastAPI', 'Data Analysis'],
    points: [
      'Predictive intelligence platform identifying software skills at risk of extinction due to AI and automation.',
      'Risk analysis engine calculating Extinction Risk (%), Replacement Force, and Skill Half-Life.',
      'Interactive web dashboard for exploring and comparing extinction risk across software skills.',
    ],
    live: 'https://hser-project.vercel.app/',
  },
  {
    title: 'Student Saarthi – AI Scholarship Portal',
    period: 'Aug 2025 – Dec 2025',
    stack: ['React.js', 'HTML', 'CSS', 'JavaScript', 'Python (Flask)', 'MySQL'],
    points: [
      'Web portal helping students find scholarships using filters like GPA, degree, income, category, and skills.',
      'AI-based scholarship recommendation system using OpenAI API.',
      'Admin dashboard for managing scholarship listings with notification and reminder system.',
    ],
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 px-6 bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-4xl font-bold mb-12 text-center"
        >
          Featured <span className="text-primary">Projects</span>
        </motion.h2>
        <div className="grid gap-8">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-card border border-border rounded-2xl p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground">{p.title}</h3>
                  <p className="text-muted-foreground text-sm font-mono">{p.period}</p>
                </div>
                <div className="flex gap-2">
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noreferrer" className="p-2 rounded-lg border border-border hover:border-primary hover:text-primary transition-colors text-muted-foreground">
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                {p.stack.map((t) => (
                  <span key={t} className="text-xs font-mono px-2 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                    {t}
                  </span>
                ))}
              </div>
              <ul className="space-y-2">
                {p.points.map((pt, j) => (
                  <li key={j} className="text-muted-foreground text-sm flex items-start gap-2">
                    <span className="text-primary mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-primary" />
                    {pt}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

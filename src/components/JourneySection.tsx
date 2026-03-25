import { motion } from 'framer-motion';

const milestones = [
  {
    year: '2026',
    title: 'Data Science & Web Development',
    description: 'Deep diving into data science libraries and advanced web development. CGPA: 8.38/10.',
    tags: ['JavaScript', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn'],
  },
  {
    year: '2025',
    title: 'B.Tech – Building Real Projects',
    description: 'Developed HSER and Student Saarthi. Earned certifications from IBM, Google Cloud, and Udemy. CGPA: 8.38/10.',
    tags: ['React', 'FastAPI', 'Flask', 'MySQL', 'OpenAI API'],
  },
  {
    year: '2024',
    title: 'B.Tech Begins at MITS-DU',
    description: 'Started B.Tech in Computer Science and Design at Madhav Institute of Technology and Science, Gwalior.',
    tags: ['DSA', 'OOPS', 'System Design', 'DBMS', 'OS'],
  },
  {
    year: '2023',
    title: 'Core Programming',
    description: 'Strengthened fundamentals with core programming languages and problem-solving.',
    tags: ['Python', 'C'],
  },
  {
    year: '2022',
    title: 'The Beginning',
    description: 'Started the journey into the world of programming and web basics.',
    tags: ['HTML', 'CSS'],
  },
];

export default function JourneySection() {
  return (
    <section id="journey" className="py-24 px-6 bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-4xl font-bold mb-16 text-center"
        >
          My <span className="text-primary">Journey</span>
        </motion.h2>
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[22px] md:left-1/2 top-0 bottom-0 w-px bg-border" />

          {milestones.map((m, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative flex items-start mb-12 ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-row`}
              >
                {/* Dot */}
                <div className="absolute left-[18px] md:left-1/2 md:-translate-x-1/2 w-3 h-3 rounded-full bg-primary border-2 border-background z-10 mt-2" />

                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                  <span className="font-mono text-primary text-sm font-semibold">{m.year}</span>
                  <h3 className="font-display text-xl font-bold text-foreground mt-1">{m.title}</h3>
                  <p className="text-muted-foreground text-sm mt-2">{m.description}</p>
                  <div className={`flex flex-wrap gap-2 mt-3 ${isLeft ? 'md:justify-end' : ''}`}>
                    {m.tags.map((tag) => (
                      <span key={tag} className="text-xs font-mono px-2 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

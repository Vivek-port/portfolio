import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const certs = [
  'Introduction to Generative AI – IBM SkillsBuild (2025)',
  'Diploma in Digital Transformation and Operational Excellence – Udemy (2025)',
  'Get Started with Pub/Sub Skill Badge – Google Cloud (2025)',
  'Get Started with API Gateway Skill Badge – Google Cloud (2025)',
  'Get Started with Cloud Storage Skill Badge – Google Cloud (2025)',
  'Get Started with Looker Skill Badge – Google Cloud (2025)',
  'GFG - CodeRush – GeeksforGeeks (2025)',
];

export default function CertificationsSection() {
  return (
    <section id="certifications" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-4xl font-bold mb-12 text-center"
        >
          Certifi<span className="text-primary">cations</span>
        </motion.h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {certs.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-card border border-border rounded-xl p-4 flex items-start gap-3"
            >
              <Award className="text-primary shrink-0 mt-0.5" size={18} />
              <p className="text-sm text-muted-foreground">{c}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

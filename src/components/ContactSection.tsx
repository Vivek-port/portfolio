import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 px-6 bg-secondary/30">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-4xl font-bold mb-6"
        >
          Get In <span className="text-primary">Touch</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-muted-foreground mb-12 max-w-lg mx-auto"
        >
          I'm always open to discussing new projects, opportunities, or collaborations.
        </motion.p>
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { icon: Mail, label: 'Email', value: 'vivekchaurasiya943@gmail.com', href: 'mailto:vivekchaurasiya943@gmail.com' },
            { icon: Phone, label: 'Phone', value: '+91-9589062061', href: 'tel:+919589062061' },
            { icon: MapPin, label: 'Location', value: 'Gwalior, MP, India', href: undefined },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-2xl p-6"
            >
              <item.icon className="mx-auto mb-3 text-primary" size={24} />
              <h3 className="font-display font-semibold text-foreground text-sm mb-1">{item.label}</h3>
              {item.href ? (
                <a href={item.href} className="text-muted-foreground text-sm hover:text-primary transition-colors break-all">
                  {item.value}
                </a>
              ) : (
                <p className="text-muted-foreground text-sm">{item.value}</p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

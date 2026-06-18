import { motion } from 'framer-motion';
import { Code2, MapPin, CalendarCheck, ShieldCheck } from 'lucide-react';

const features = [
  { icon: <Code2 size={20} />, title: 'Custom Coded', desc: 'No templates or page builders' },
  { icon: <MapPin size={20} />, title: 'Google Maps SEO', desc: 'Rank higher in local search' },
  { icon: <CalendarCheck size={20} />, title: 'Patient Booking', desc: 'Online scheduling built-in' },
  { icon: <ShieldCheck size={20} />, title: 'Secure SSL', desc: 'HTTPS encryption included' },
];

export default function Features() {
  return (
    <section className="features">
      <div className="features-inner">
        {features.map((f, i) => (
          <motion.div
            key={i}
            className="feature-item"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
          >
            <div className="feature-icon">{f.icon}</div>
            <div className="feature-text">
              <h4>{f.title}</h4>
              <span>{f.desc}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

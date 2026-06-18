import { motion } from 'framer-motion';
import { Globe, Search, Zap } from 'lucide-react';

const pitchCards = [
  {
    icon: <Globe size={22} />,
    title: 'Website Build',
    desc: 'Get a fully custom-coded dental website designed around your practice — your branding, your services, your patient journey. No cookie-cutter templates.',
  },
  {
    icon: <Search size={22} />,
    title: 'Google Maps SEO',
    desc: 'We optimize your site to rank on Google Maps and local search so patients in your area find you first. Structured data, geo meta tags, and review integration.',
  },
  {
    icon: <Zap size={22} />,
    title: 'Hosting & SSL',
    desc: 'Fast, reliable hosting with secure HTTPS encryption. Your site loads in under 2 seconds and builds patient trust with the padlock icon.',
  },
];

export default function CorePitch() {
  return (
    <section id="services" className="core-pitch">
      <div className="core-pitch-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">
            <span className="section-label-line" />
            What We Build
          </span>
          <h2 className="section-title">Built for dentists. Designed to grow your practice.</h2>
          <p className="section-subtitle">
            Premium design, clean code, and strategic structure — built to help your dental clinic
            look more professional, rank higher on Google, and convert more patients.
          </p>
        </motion.div>

        <div className="core-pitch-grid">
          {pitchCards.map((card, i) => (
            <motion.div
              key={i}
              className="pitch-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <div className="pitch-card-icon">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';

const specializations = [
  { emoji: '🦷', title: 'General Dentistry', desc: 'Cleanings, fillings, checkups' },
  { emoji: '😁', title: 'Orthodontics', desc: 'Braces, aligners, retainers' },
  { emoji: '👶', title: 'Pediatric Dental', desc: 'Kids & family practices' },
  { emoji: '✨', title: 'Cosmetic Dentistry', desc: 'Veneers, whitening, bonding' },
  { emoji: '🔩', title: 'Dental Implants', desc: 'Implant clinics & specialists' },
  { emoji: '🚑', title: 'Emergency Dental', desc: 'Walk-in & urgent care clinics' },
];

const values = [
  { icon: '🛡️', title: 'Trust', desc: 'Professional, Credible, Trusted' },
  { icon: '💎', title: 'Brand', desc: 'Refined, Polished, Memorable' },
  { icon: '🚀', title: 'Action', desc: 'Bookings, Calls, Patient Leads' },
];

export default function BuiltFor() {
  return (
    <section className="built-for">
      <div className="built-for-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">
            <span className="section-label-line" />
            Built For Dentists
          </span>
          <h2 className="section-title">Built to make dental practices look better online.</h2>
          <p className="section-subtitle">
            Whether you're a solo practitioner or a multi-location clinic, we build websites
            tailored to your dental specialty.
          </p>
        </motion.div>

        <div className="built-for-grid">
          {specializations.map((item, i) => (
            <motion.div
              key={i}
              className="built-for-item"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
            >
              <span className="built-for-item-icon">{item.emoji}</span>
              <div>
                <h4>{item.title}</h4>
                <span>{item.desc}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="values-strip">
          {values.map((v, i) => (
            <motion.div
              key={i}
              className="value-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div className="value-item-icon">{v.icon}</div>
              <h4>{v.title}</h4>
              <p>{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

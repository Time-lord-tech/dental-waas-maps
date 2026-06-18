import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero grid-bg">
      <div className="hero-orb" />

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          Now Accepting Dental Clients
        </div>

        <h1>
          Premium websites<br />
          built for <em className="text-shimmer">dental clinics.</em>
        </h1>

        <p className="hero-subtitle">
          Fully custom-coded websites designed to make dental practices look premium,
          rank on Google Maps, and convert visitors into booked patients. No templates.
          No page builders.
        </p>

        <div className="hero-actions">
          <a href="#contact" className="btn-primary">
            Start Your Project <ArrowRight size={16} />
          </a>
          <a href="#packages" className="btn-outline">
            View Packages <ChevronDown size={16} />
          </a>
        </div>

        <div className="hero-stats">
          {[
            { value: '10+', label: 'Projects Launched' },
            { value: '100%', label: 'Custom Coded' },
            { value: '5★', label: 'Client Rating' },
            { value: '24/7', label: 'Inquiry Support' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="hero-stat"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1, duration: 0.6 }}
            >
              <span className="hero-stat-value">{stat.value}</span>
              <span className="hero-stat-label">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

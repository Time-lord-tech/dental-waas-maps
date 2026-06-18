import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function CtaBanner() {
  return (
    <div className="cta-banner-wrap">
      <motion.div
        className="cta-banner"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2>Ready to grow your dental practice?</h2>
        <p>
          Get a premium, custom-coded website that makes your clinic stand out on Google Maps
          and converts visitors into booked patients.
        </p>
        <a href="#contact" className="btn-primary">
          Start Your Project <ArrowRight size={16} />
        </a>
      </motion.div>
    </div>
  );
}

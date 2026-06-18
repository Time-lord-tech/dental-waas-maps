import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { siteData } from '../config/siteData';

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-inner">
        <motion.div
          className="about-visual"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="about-image-frame">
            <span className="about-image-placeholder">JRG</span>
          </div>
          <div className="about-badge">
            <span>Since {siteData.brand.foundedYear}</span>
            <span>{siteData.location.city}, {siteData.location.province}</span>
          </div>
        </motion.div>

        <motion.div
          className="about-text"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.15 }}
        >
          <span className="section-label">
            <span className="section-label-line" />
            About the Developer
          </span>
          <h2 className="section-title">Built for business. Held to a premium standard.</h2>
          <p>
            I'm Jame Reahl Gumahad — a web developer based in {siteData.location.city}, {siteData.location.province}.
            I specialize in building custom-coded websites for dental clinics and local businesses
            that need a stronger, more credible online presence.
          </p>
          <p>
            Every website I build is coded from scratch — no templates, no page builders, no
            outsourcing. I work directly with each client to ensure their site reflects their
            practice, attracts the right patients, and converts visitors into appointments.
          </p>
          <p>
            My focus is on quality over quantity. I take on a limited number of projects to ensure
            every client receives dedicated attention and premium results.
          </p>
          <a href={siteData.contact.portfolio} target="_blank" rel="noreferrer" className="about-link">
            View Full Portfolio <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

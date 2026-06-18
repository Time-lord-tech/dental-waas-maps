import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'Dr. Faye-Ann Tan',
    badge: 'Dental Clinic Owner',
    rating: 5,
    text: "Our online presence went from zero to fully professional in under two weeks. Patients now find us on Google Maps and book directly from the site. The design is stunning.",
    highlights: ['Google Maps Ranking', 'Custom-built'],
  },
  {
    name: 'Cody Gibbons',
    badge: 'Business Owner',
    rating: 5,
    text: "Amazing work and price was better than I thought it would be. The transfer was flawless and the site is fully custom-built. Highly recommend.",
    highlights: ['Transfer was flawless', 'Custom-built'],
  },
  {
    name: 'Ashlyn Woods',
    badge: 'Small Business',
    rating: 5,
    text: "Went above and beyond to deliver exactly what I wanted. The site looks premium, loads fast, and I've already seen an increase in inquiries.",
    highlights: ['Went above and beyond', 'Exactly what I wanted'],
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="testimonials">
      <div className="testimonials-inner">
        <motion.div
          className="testimonials-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="google-rating">
            <div className="google-rating-stars">
              {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="#facc15" />)}
            </div>
            <span>5.0 on Google</span>
          </div>
          <span className="section-label" style={{ justifyContent: 'center' }}>
            <span className="section-label-line" />
            Client Stories
            <span className="section-label-line" />
          </span>
          <h2 className="section-title" style={{ margin: '0 auto' }}>
            Verified reviews from real clients
          </h2>
        </motion.div>

        <div className="testimonials-grid">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              className="testimonial-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <span className="testimonial-badge">{r.badge}</span>
              <div className="testimonial-stars">
                {[...Array(r.rating)].map((_, j) => <Star key={j} size={14} fill="#facc15" />)}
              </div>
              <p className="testimonial-text">"{r.text}"</p>
              <div className="testimonial-highlights">
                {r.highlights.map((h, j) => (
                  <span key={j} className="testimonial-highlight">{h}</span>
                ))}
              </div>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{r.name.charAt(0)}</div>
                <div className="testimonial-author-info">
                  <h5>{r.name}</h5>
                  <span>Verified Client</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

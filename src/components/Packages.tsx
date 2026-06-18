import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const packages = [
  {
    emoji: '🛠️',
    name: 'Starter',
    price: 'Custom Quote',
    features: [
      'Fully custom-coded website (up to 5 pages)',
      'Mobile-responsive design',
      'Google Maps SEO basics',
      'Contact form integration',
      'SSL certificate setup',
      '1 round of revisions',
    ],
    featured: false,
  },
  {
    emoji: '🚀',
    name: 'Growth',
    price: 'Custom Quote',
    features: [
      'Everything in Starter',
      'Unlimited pages',
      'Advanced Google Maps SEO',
      'Online patient booking system',
      'Google Reviews integration',
      'Facebook Messenger chat widget',
      '3 rounds of revisions',
      'Priority support',
    ],
    featured: true,
  },
  {
    emoji: '💎',
    name: 'Premium WaaS',
    price: 'Monthly Plan',
    features: [
      'Everything in Growth',
      'Monthly hosting & maintenance',
      'Ongoing SEO optimization',
      'Performance monitoring',
      'Content updates (2/month)',
      'Analytics dashboard',
      'Unlimited revisions',
      'Dedicated account manager',
    ],
    featured: false,
  },
];

export default function Packages() {
  return (
    <section id="packages" className="packages">
      <div className="packages-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">
            <span className="section-label-line" />
            Packages
          </span>
          <h2 className="section-title">Professional projects, organized the right way.</h2>
          <p className="section-subtitle">
            Choose the package that fits your practice. Every project is custom — pricing depends on
            scope, pages, and features.
          </p>
        </motion.div>

        <div className="packages-grid">
          {packages.map((pkg, i) => (
            <motion.div
              key={i}
              className={`package-card ${pkg.featured ? 'featured' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <span className="package-emoji">{pkg.emoji}</span>
              <h3 className="package-name">{pkg.name}</h3>
              <span className="package-price">{pkg.price}</span>
              <ul className="package-features">
                {pkg.features.map((f, j) => (
                  <li key={j}>
                    <Check size={14} className="package-check" />
                    {f}
                  </li>
                ))}
              </ul>
              <button className={`package-btn ${pkg.featured ? 'package-btn-primary' : 'package-btn-outline'}`}>
                {pkg.featured ? 'Get Started' : 'Learn More'}
              </button>
            </motion.div>
          ))}
        </div>

        <p className="packages-note">
          <span>🎯 Why this works:</span> One clear setup. No confusing pricing. Custom quote based on your needs.
        </p>
      </div>
    </section>
  );
}

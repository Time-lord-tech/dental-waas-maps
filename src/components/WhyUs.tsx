import { motion } from 'framer-motion';

const standards = [
  {
    num: '01',
    title: 'Custom Structure',
    desc: 'Every section is planned and coded around your dental practice — not pulled from a library. Your site reflects your brand, your services, your location.',
  },
  {
    num: '02',
    title: 'Local SEO Engine',
    desc: 'Google Maps ranking, structured data, geo meta tags, and review schema. We build every page to be discoverable by patients searching in your area.',
  },
  {
    num: '03',
    title: 'Premium Design',
    desc: 'The design is built to make your practice feel established, trustworthy, and modern — the kind of site that makes patients choose you over the competition.',
  },
  {
    num: '04',
    title: 'Patient Conversion',
    desc: 'Clear CTAs, booking integration, WhatsApp/Messenger chat, and mobile-first design. Every element is designed to turn visitors into booked appointments.',
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="why-us">
      <div className="why-us-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">
            <span className="section-label-line" />
            Why Choose Us
          </span>
          <h2 className="section-title">Built with purpose. Custom designed to impress.</h2>
          <p className="section-subtitle">
            Every project follows our premium standard — no shortcuts, no templates, no outsourcing.
          </p>
        </motion.div>

        <div className="why-us-grid">
          {standards.map((item, i) => (
            <motion.div
              key={i}
              className="why-us-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <span className="why-us-num">{item.num}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Discovery',
    desc: 'We learn about your dental practice, target patients, location, and goals to build a clear strategy.',
  },
  {
    num: '02',
    title: 'Strategy & Design',
    desc: 'We map out the site structure, write conversion-focused copy, and design the visual direction.',
  },
  {
    num: '03',
    title: 'Build & Refine',
    desc: 'We code your site from scratch, integrate booking tools, and refine until every detail is perfect.',
  },
  {
    num: '04',
    title: 'Launch & Grow',
    desc: 'We deploy your site, set up Google Maps SEO, and hand over everything — ready to convert patients.',
  },
];

export default function Process() {
  return (
    <section id="process" className="process">
      <div className="process-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">
            <span className="section-label-line" />
            Our Process
          </span>
          <h2 className="section-title">A clear process from first conversation to launch.</h2>
          <p className="section-subtitle">
            No guesswork. Every project follows a proven 4-step workflow that keeps things simple,
            organized, and on schedule.
          </p>
        </motion.div>

        <div className="process-grid">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              className="process-step"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <span className="process-step-num">{step.num}</span>
              <h4>{step.title}</h4>
              <p>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';

const faqs = [
  {
    question: 'How much does it cost to get started?',
    answer: 'Every project is custom-quoted based on your practice size, pages, and features needed. We offer flexible pricing — reach out for a free consultation and transparent quote.',
  },
  {
    question: 'Is the website custom or built from a template?',
    answer: "Every single line of code is written from scratch. No templates, no WordPress themes, no page builders. Your website is 100% unique to your dental practice.",
  },
  {
    question: 'How long does it take to build?',
    answer: "Most dental websites are completed in 1–3 weeks depending on scope. We move fast without cutting corners — you'll have a live, professional site before you know it.",
  },
  {
    question: 'Do you handle Google Maps SEO?',
    answer: "Absolutely. We optimize your site with structured data (JSON-LD), geo meta tags, Google Business Profile integration, and review schema so patients find you on Google Maps.",
  },
  {
    question: 'What does the monthly hosting plan include?',
    answer: "Our WaaS plan includes fast hosting, SSL certificate, monthly maintenance, content updates, SEO monitoring, performance optimization, and priority support.",
  },
  {
    question: 'Do I need to have a domain name already?',
    answer: "No — we can help you choose and register a domain name that's perfect for your practice. We'll handle the entire setup so you don't have to worry about the technical details.",
  },
  {
    question: 'Can you add online patient booking?',
    answer: "Yes! We integrate booking systems so patients can schedule appointments directly from your website. We can work with your existing system or set up a new one.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="faq">
      <div className="faq-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}
        >
          <span className="section-label" style={{ justifyContent: 'center' }}>
            <span className="section-label-line" />
            FAQ
            <span className="section-label-line" />
          </span>
          <h2 className="section-title" style={{ margin: '0 auto' }}>Questions? We've got answers.</h2>
        </motion.div>

        <div className="faq-list">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              className="faq-item"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
            >
              <button
                className="faq-question"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                {faq.question}
                <Plus size={18} className={`faq-icon ${openIndex === i ? 'open' : ''}`} />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    className="faq-answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <p>{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

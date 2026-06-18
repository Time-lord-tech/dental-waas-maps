import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { siteData } from '../config/siteData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', inquiry: '', referral: '', message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', inquiry: '', referral: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-inner">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">
            <span className="section-label-line" />
            Get In Touch
          </span>
          <h2 className="section-title">Let's talk about your dental website.</h2>
          <p className="section-subtitle">
            Ready to upgrade your online presence? Fill out the form or reach out
            directly — I respond within 24 hours.
          </p>

          <div className="contact-info-list">
            {[
              { icon: <Phone size={18} />, label: 'Phone / SMS', value: siteData.contact.phone, link: siteData.contact.phoneLink },
              { icon: <Mail size={18} />, label: 'Email', value: siteData.contact.email, link: `mailto:${siteData.contact.email}` },
              { icon: <MessageCircle size={18} />, label: 'Facebook', value: siteData.contact.facebook.label, link: siteData.contact.facebook.link },
              { icon: <MapPin size={18} />, label: 'Location', value: `${siteData.location.city}, ${siteData.location.province}`, link: siteData.location.mapLink },
              { icon: <Clock size={18} />, label: 'Response Time', value: 'Within 24 hours, 7 days a week' },
            ].map((item, i) => (
              <div key={i} className="contact-info-item">
                <div className="contact-info-icon">{item.icon}</div>
                <div>
                  <label>{item.label}</label>
                  {item.link ? (
                    <a href={item.link} target={item.link.startsWith('http') ? '_blank' : '_self'} rel="noreferrer" className="contact-info-link">{item.value}</a>
                  ) : (
                    <span>{item.value}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="contact-map">
            <iframe
              src={`https://maps.google.com/maps?q=${siteData.location.coordinates.lat},${siteData.location.coordinates.lng}&z=14&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Our Location"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
        >
          <div className="contact-form-card">
            <h3>Send an Inquiry</h3>
            {status === 'success' ? (
              <div style={{ padding: '2rem', textAlign: 'center', background: 'var(--accent-soft)', borderRadius: '12px' }}>
                <h4 style={{ color: 'var(--accent)', marginBottom: '0.5rem', fontFamily: 'var(--font-ui)' }}>Message Sent!</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9375rem' }}>Thank you for reaching out. I'll get back to you within 24 hours.</p>
                <button onClick={() => setStatus('idle')} style={{ marginTop: '1.5rem', background: 'var(--text-primary)', color: 'var(--bg-primary)', padding: '0.6rem 1.5rem', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 600, fontFamily: 'var(--font-ui)' }}>Send Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Full Name</label>
                  <input required type="text" className="form-input" placeholder="Your name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input required type="email" className="form-input" placeholder="email@example.com" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="text" className="form-input" placeholder="(000) 000-0000" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Website Inquiry</label>
                  <select className="form-select" value={formData.inquiry} onChange={e => setFormData({ ...formData, inquiry: e.target.value })}>
                    <option value="">Select an option</option>
                    <option value="new">New Dental Website</option>
                    <option value="redesign">Website Redesign</option>
                    <option value="seo">Google Maps SEO</option>
                    <option value="hosting">Monthly Hosting & Maintenance</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Where did you hear about us?</label>
                  <select className="form-select" value={formData.referral} onChange={e => setFormData({ ...formData, referral: e.target.value })}>
                    <option value="">Select an option</option>
                    <option value="google">Google Search</option>
                    <option value="maps">Google Maps</option>
                    <option value="facebook">Facebook</option>
                    <option value="referral">Referral / Word of Mouth</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea className="form-input" placeholder="Tell me about your dental practice, what you're looking for, or how I can help." value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} />
                </div>
                <button type="submit" disabled={status === 'loading'} className="form-submit">
                  {status === 'loading' ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import { siteData } from '../config/siteData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <h3>{siteData.brand.shortName}<span>.</span></h3>
            <p>
              Premium, custom-coded dental websites built in {siteData.location.city}, {siteData.location.province}.
              Helping dental clinics look more professional, rank higher on Google Maps,
              and convert more patients.
            </p>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#services">Services</a></li>
              <li><a href="#why-us">Why Us</a></li>
              <li><a href="#packages">Packages</a></li>
              <li><a href="#process">Process</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Connect</h4>
            <ul>
              <li><a href={siteData.contact.portfolio} target="_blank" rel="noreferrer">Portfolio</a></li>
              <li><a href={siteData.contact.facebook.link} target="_blank" rel="noreferrer">Facebook</a></li>
              <li><a href={siteData.location.mapLink} target="_blank" rel="noreferrer">Google Maps</a></li>
              <li><a href={`mailto:${siteData.contact.email}`}>Email</a></li>
              <li><a href={siteData.contact.phoneLink}>Call / SMS</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {siteData.brand.name}. All rights reserved.</span>
          <span>{siteData.location.city}, {siteData.location.province}, {siteData.location.country}</span>
        </div>
      </div>
    </footer>
  );
}

import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer>
      <div className="ft-grid">
        <div className="ft-brand">
          <a href="#" className="logo">
            <div className="logo-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2C9 2 7 4 7 7c0 2 1 3.5 1 5.5 0 3-1 6-1 8.5 0 1 .5 1 1 1s1-1.5 2-1.5 1.5 1.5 2 1.5 1.5-1.5 2-1.5 1 1.5 2 1.5.5 0 .5-1c0-2.5-1-5.5-1-8.5 0-2 1-3.5 1-5.5C17 4 15 2 12 2z"
                  fill="white"
                />
              </svg>
            </div>
            <span className="logo-name" style={{ color: 'white' }}>
              Bright<span style={{ color: 'var(--coral)' }}>Smile</span>
            </span>
          </a>
          <p>
            Bringing excellence and comfort to dental care since 2012. Your
            smile is our life's work.
          </p>
          <div className="socials">
            <a href="#" className="sbtn s1">
              f
            </a>
            <a href="#" className="sbtn s2">
              in
            </a>
            <a href="#" className="sbtn s3">
              ig
            </a>
          </div>
        </div>
        <div className="ft-col">
          <h5>Services</h5>
          <a href="#">Teeth Whitening</a>
          <a href="#">Dental Implants</a>
          <a href="#">Orthodontics</a>
          <a href="#">Smile Makeover</a>
          <a href="#">Emergency Care</a>
        </div>
        <div className="ft-col">
          <h5>Clinic</h5>
          <a href="#">About Us</a>
          <a href="#">Our Doctors</a>
          <a href="#">Patient Reviews</a>
          <a href="#">Dental Blog</a>
          <a href="#">Careers</a>
        </div>
        <div className="ft-col">
          <h5>Contact</h5>
          <a href="#" className="ft-contact-link"><MapPin size={14} /> 123 Dental Ave, Rawalpindi</a>
          <a href="#" className="ft-contact-link"><Phone size={14} /> +92 51 123 4567</a>
          <a href="#" className="ft-contact-link"><Mail size={14} /> hello@brightsmile.pk</a>
          <a href="#" className="ft-contact-link"><Clock size={14} /> Mon–Sat, 9am – 7pm</a>
        </div>
      </div>
      <div className="ft-bottom">
        © 2025 BrightSmile Dental Clinic · All rights reserved · Crafted with care
        for every smile
      </div>
    </footer>
  );
}

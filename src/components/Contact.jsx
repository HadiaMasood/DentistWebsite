import { useState } from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    notes: ''
  });

  const [errors, setErrors] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({ title: '', message: '' });

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[0-9+\-\s()]+$/.test(formData.phone)) {
      newErrors.phone = 'Invalid phone number format';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.service) newErrors.service = 'Please select a service';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Show success modal
      setModalContent({
        title: 'Booking Confirmed!',
        message: 'Thank you for booking a consultation. Our team will contact you shortly to confirm your time slot.'
      });
      setIsModalOpen(true);
      // Reset form
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: '',
        notes: ''
      });
    }
  };

  return (
    <>
      <section className="cta-sec" id="contact">
        <div className="cta-grid">
          <div className="cta-text">
            <div className="slabel coral">Get In Touch</div>
            <h2>
              Ready for Your
              <br />
              Best Smile?
            </h2>
            <p>
              Your first consultation is completely free. Book today and take the
              first step toward the smile you've always deserved.
            </p>
            <div className="cinfo">
              <div className="ci">
                <div className="ci-icon ci-coral">
                  <MapPin size={20} color="#FF6B6B" />
                </div>
                <div>
                  <div className="ci-t">Location</div>
                  <div className="ci-v">123 Dental Avenue, Rawalpindi</div>
                </div>
              </div>
              <div className="ci">
                <div className="ci-icon ci-teal">
                  <Phone size={20} color="#4ECDC4" />
                </div>
                <div>
                  <div className="ci-t">Phone</div>
                  <div className="ci-v">+92 51 123 4567</div>
                </div>
              </div>
              <div className="ci">
                <div className="ci-icon ci-yellow">
                  <Clock size={20} color="#FFD166" />
                </div>
                <div>
                  <div className="ci-t">Hours</div>
                  <div className="ci-v">Mon – Sat · 9:00 AM – 7:00 PM</div>
                </div>
              </div>
            </div>
          </div>
          <div className="form-box">
            <h3>Book Your Free Consultation</h3>
            <form onSubmit={handleSubmit}>
              <div className="frow">
                <div>
                  <input
                    className="finput"
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                  {errors.name && <span className="error-msg">{errors.name}</span>}
                </div>
                <div>
                  <input
                    className="finput"
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                  {errors.phone && <span className="error-msg">{errors.phone}</span>}
                </div>
              </div>
              <span className="fmb">
                <input
                  className="finput"
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  style={{ width: '100%' }}
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && <span className="error-msg">{errors.email}</span>}
              </span>
              <span className="fmb">
                <select
                  className="finput"
                  name="service"
                  style={{ width: '100%', appearance: 'none', cursor: 'pointer' }}
                  value={formData.service}
                  onChange={handleChange}
                >
                  <option value="" disabled>
                    Select a Service
                  </option>
                  <option value="Dental Check-Up">Dental Check-Up</option>
                  <option value="Teeth Whitening">Teeth Whitening</option>
                  <option value="Dental Implants">Dental Implants</option>
                  <option value="Orthodontics / Braces">Orthodontics / Braces</option>
                  <option value="Smile Makeover">Smile Makeover</option>
                  <option value="Children's Dentistry">Children's Dentistry</option>
                  <option value="Emergency Care">Emergency Care</option>
                </select>
                {errors.service && <span className="error-msg">{errors.service}</span>}
              </span>
              <span className="fmb">
                <textarea
                  className="finput"
                  name="notes"
                  rows="3"
                  placeholder="Any concerns or questions?"
                  style={{ width: '100%', resize: 'vertical' }}
                  value={formData.notes}
                  onChange={handleChange}
                ></textarea>
              </span>
              <button className="fsub" type="submit">
                Book My Free Consultation →
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Custom Modal replacing native alert */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>{modalContent.title}</h3>
            <p>{modalContent.message}</p>
            <button className="modal-btn" onClick={() => setIsModalOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}

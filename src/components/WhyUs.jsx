import { HeartPulse, BadgeDollarSign, ClipboardList, Siren } from 'lucide-react';

export default function WhyUs() {
  return (
    <section className="sec why-bg" id="why">
      <div className="why-grid">
        <div className="why-vis">
          <div className="why-box why-box-img">
            <img
              src={`${import.meta.env.BASE_URL}images/why-us.png`}
              alt="Modern dental operating room"
              className="why-img"
            />
          </div>
          <div className="why-chip">
            <div className="wc-stars">★★★★★</div>
            <div className="wc-num">4.9</div>
            <div className="wc-lbl">from 5,000+ reviews</div>
          </div>
        </div>
        <div>
          <div className="slabel teal">Why Choose Us</div>
          <h2>
            Dental Care That
            <br />
            Actually Feels Good
          </h2>
          <p className="sdesc" style={{ marginBottom: '8px' }}>
            We combine cutting-edge equipment with genuine warmth to make every
            visit comfortable, transparent, and worth smiling about.
          </p>
          <div className="why-list">
            <div className="witem">
              <div className="wicon wi-coral">
                <HeartPulse size={26} color="#FF6B6B" />
              </div>
              <div>
                <h4>Pain-Free Technology</h4>
                <p>
                  Our latest laser and digital tools ensure treatments are far more
                  comfortable — most patients are genuinely surprised.
                </p>
              </div>
            </div>
            <div className="witem">
              <div className="wicon wi-teal">
                <BadgeDollarSign size={26} color="#2AAFA9" />
              </div>
              <div>
                <h4>Transparent Pricing</h4>
                <p>
                  No surprises on your bill. All costs are explained upfront with
                  flexible installment options available.
                </p>
              </div>
            </div>
            <div className="witem">
              <div className="wicon wi-purple">
                <ClipboardList size={26} color="#7C3AED" />
              </div>
              <div>
                <h4>Personalized Treatment Plans</h4>
                <p>
                  Every smile is unique. We design care plans around your specific
                  goals, timeline, and budget — never a template.
                </p>
              </div>
            </div>
            <div className="witem">
              <div className="wicon wi-yellow">
                <Siren size={26} color="#F97316" />
              </div>
              <div>
                <h4>Emergency Care Available</h4>
                <p>
                  Dental pain doesn't keep business hours. We reserve daily slots
                  for urgent cases and true emergencies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

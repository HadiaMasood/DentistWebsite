import { ShieldCheck, Sparkles, Award } from 'lucide-react';

export default function Hero() {
  const handleScroll = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero">
      <div className="blob b1"></div>
      <div className="blob b2"></div>
      <div className="blob b3"></div>

      <div className="hero-text">
        <div className="pill">
          <span className="pdot"></span> Open Today · 9am – 7pm
        </div>
        <h1>
          Your <span className="tc">Healthiest</span>
          <br />
          Most <span className="ts">Beautiful</span>
          <br />
          Smile Ever
        </h1>
        <p className="hdesc">
          Award-winning dental care in Rawalpindi. Gentle, modern, and designed
          around you — because every smile tells a story worth protecting.
        </p>
        <div className="hbtns">
          <button className="btn-main" onClick={() => handleScroll('contact')}>
            Book Free Consult →
          </button>
          <a href="#services" className="btn-out" onClick={(e) => { e.preventDefault(); handleScroll('services'); }}>
            Our Services
          </a>
        </div>
        <div className="stats">
          <div>
            <div className="st-num">12+</div>
            <div className="st-lbl">Years of Excellence</div>
          </div>
          <div>
            <div className="st-num">5k+</div>
            <div className="st-lbl">Happy Patients</div>
          </div>
          <div>
            <div className="st-num">98%</div>
            <div className="st-lbl">Satisfaction Rate</div>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-illus">
          <img
            src={`${import.meta.env.BASE_URL}images/hero.png`}
            alt="Modern dental clinic"
            className="hero-img"
          />

          {/* Floating cards */}
          <div className="fcard fc1">
            <div className="fcard-icon fi-teal">
              <ShieldCheck size={22} color="#2AAFA9" />
            </div>
            <div>
              <div className="fcard-t">Painless Care</div>
              <div className="stars-row">★★★★★</div>
            </div>
          </div>
          <div className="fcard fc2">
            <div className="fcard-icon fi-red">
              <Sparkles size={22} color="#FF6B6B" />
            </div>
            <div>
              <div className="fcard-t">Teeth Whitening</div>
              <div className="fcard-s">Results in 1 visit</div>
            </div>
          </div>
          <div className="fcard fc3">
            <div className="fcard-icon fi-yellow">
              <Award size={22} color="#F97316" />
            </div>
            <div>
              <div className="fcard-t">Award-Winning</div>
              <div className="fcard-s">Since 2012</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

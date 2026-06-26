export default function Navbar() {
  const handleScroll = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav>
      <a href="#" className="logo">
        <div className="logo-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2C9 2 7 4 7 7c0 2 1 3.5 1 5.5 0 3-1 6-1 8.5 0 1 .5 1 1 1s1-1.5 2-1.5 1.5 1.5 2 1.5 1.5-1.5 2-1.5 1 1.5 2 1.5.5 0 .5-1c0-2.5-1-5.5-1-8.5 0-2 1-3.5 1-5.5C17 4 15 2 12 2z"
              fill="white"
            />
          </svg>
        </div>
        <span className="logo-name">
          Bright<span>Smile</span>
        </span>
      </a>
      <ul className="nav-links">
        <li>
          <a href="#services" onClick={(e) => { e.preventDefault(); handleScroll('services'); }}>Services</a>
        </li>
        <li>
          <a href="#why" onClick={(e) => { e.preventDefault(); handleScroll('why'); }}>Why Us</a>
        </li>
        <li>
          <a href="#team" onClick={(e) => { e.preventDefault(); handleScroll('team'); }}>Team</a>
        </li>
        <li>
          <a href="#reviews" onClick={(e) => { e.preventDefault(); handleScroll('reviews'); }}>Reviews</a>
        </li>
      </ul>
      <button className="nav-btn" onClick={() => handleScroll('contact')}>
        Book Appointment
      </button>
    </nav>
  );
}

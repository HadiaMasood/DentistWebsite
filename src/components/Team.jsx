export default function Team() {
  const team = [
    {
      id: 1,
      name: 'Dr. Aisha Khalid',
      role: 'Lead Dentist & Cosmetic Specialist',
      avatar: `${import.meta.env.BASE_URL}images/dr-aisha.png`,
      topClass: 'tc-coral',
      barClass: 'bar-coral',
      roleClass: 'coral',
      tags: ['Veneers', 'Whitening', 'Makeovers'],
    },
    {
      id: 2,
      name: 'Dr. Omar Farooq',
      role: 'Orthodontist & Implant Surgeon',
      avatar: `${import.meta.env.BASE_URL}images/dr-omar.png`,
      topClass: 'tc-teal',
      barClass: 'bar-teal',
      roleClass: 'teal',
      tags: ['Implants', 'Braces', 'Aligners'],
    },
    {
      id: 3,
      name: 'Dr. Fatima Noor',
      role: 'Pediatric Dentist',
      avatar: `${import.meta.env.BASE_URL}images/dr-fatima.png`,
      topClass: 'tc-purple',
      barClass: 'bar-purple',
      roleClass: 'purple',
      tags: ['Kids', 'Preventive', 'Sealants'],
    },
    {
      id: 4,
      name: 'Dr. Bilal Hassan',
      role: 'Endodontist',
      avatar: `${import.meta.env.BASE_URL}images/dr-bilal.png`,
      topClass: 'tc-orange',
      barClass: 'bar-orange',
      roleClass: 'orange',
      tags: ['Root Canal', 'Pain Relief', 'Surgery'],
    },
  ];

  return (
    <section className="sec team-bg" id="team">
      <div className="cen">
        <div className="slabel purple">Meet the Experts</div>
        <h2>Doctors You Can Trust</h2>
        <p className="sdesc">
          Highly qualified and genuinely caring — our team brings expertise and
          empathy to every single appointment.
        </p>
      </div>
      <div className="team-grid">
        {team.map((doc) => (
          <div className="tcard" key={doc.id}>
            <div className={`tcard-top ${doc.topClass}`}>
              <img
                src={doc.avatar}
                alt={doc.name}
                className="doc-avatar-img"
              />
            </div>
            <div className={`tcard-bar ${doc.barClass}`}></div>
            <div className="tcard-info">
              <h4>{doc.name}</h4>
              <div className={`trole ${doc.roleClass}`}>{doc.role}</div>
              {doc.tags.map((tag) => (
                <span className="ttag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

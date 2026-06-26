import { Stethoscope, Sparkles, Wrench, SmilePlus, Gem, Baby } from 'lucide-react';

export default function Services() {
  const services = [
    {
      id: 1,
      title: 'Dental Check-Up',
      desc: 'Full mouth exam with digital X-rays. Catch problems early, stay healthy, prevent bigger issues down the road.',
      icon: <Stethoscope size={52} color="#FF6B6B" />,
      badge: 'Most Popular',
      badgeClass: 'sb-coral',
      topClass: 'st-coral',
    },
    {
      id: 2,
      title: 'Teeth Whitening',
      desc: 'Professional in-chair whitening that delivers visibly brighter, whiter teeth — often in a single 60-minute session.',
      icon: <Sparkles size={52} color="#2AAFA9" />,
      badge: 'Top Rated',
      badgeClass: 'sb-teal',
      topClass: 'st-teal',
    },
    {
      id: 3,
      title: 'Dental Implants',
      desc: 'Permanent, natural-looking replacement teeth that restore your ability to eat, speak, and smile with total confidence.',
      icon: <Wrench size={52} color="#7C3AED" />,
      badge: 'Premium',
      badgeClass: 'sb-purple',
      topClass: 'st-purple',
    },
    {
      id: 4,
      title: 'Orthodontics',
      desc: 'Traditional braces and invisible clear aligners to straighten your teeth gently and effectively at any age.',
      icon: <SmilePlus size={52} color="#F97316" />,
      badge: 'Trending',
      badgeClass: 'sb-orange',
      topClass: 'st-orange',
    },
    {
      id: 5,
      title: 'Smile Makeover',
      desc: 'Veneers, bonding, whitening, and shaping — combined in a custom plan designed just for your dream smile.',
      icon: <Gem size={52} color="#06D6A0" />,
      badge: 'Transform',
      badgeClass: 'sb-green',
      topClass: 'st-green',
    },
    {
      id: 6,
      title: "Children's Dentistry",
      desc: 'A gentle, playful environment that makes kids feel safe — building lifelong healthy dental habits from day one.',
      icon: <Baby size={52} color="#EC4899" />,
      badge: 'Kid-Friendly',
      badgeClass: 'sb-pink',
      topClass: 'st-pink',
    },
  ];

  return (
    <section className="sec svc-bg" id="services">
      <div className="cen">
        <div className="slabel coral">What We Offer</div>
        <h2>
          Complete Dental Services,
          <br />
          All Under One Roof
        </h2>
        <p className="sdesc">
          From your first check-up to a full smile transformation — our team covers
          everything your smile needs.
        </p>
      </div>
      <div className="svc-grid">
        {services.map((svc) => (
          <div className="scard" key={svc.id}>
            <div className={`scard-top ${svc.topClass}`}>
              <span className="scard-icon">{svc.icon}</span>
              <span className={`sbadge ${svc.badgeClass}`}>{svc.badge}</span>
            </div>
            <div className="scard-body">
              <h3>{svc.title}</h3>
              <p>{svc.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

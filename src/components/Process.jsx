import { CalendarPlus, MessageCircle, Activity, Smile } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      id: 1,
      title: 'Book Online',
      desc: 'Choose your service and preferred time slot — takes under 2 minutes.',
      icon: <CalendarPlus size={42} color="#FF6B6B" />,
      cClass: 'pc1',
      nClass: 'pn1',
    },
    {
      id: 2,
      title: 'Free Consultation',
      desc: 'Meet your dentist, share your goals, and get a custom treatment plan.',
      icon: <MessageCircle size={42} color="#2AAFA9" />,
      cClass: 'pc2',
      nClass: 'pn2',
    },
    {
      id: 3,
      title: 'Treatment',
      desc: 'Relax while our team delivers gentle, high-quality dental care.',
      icon: <Activity size={42} color="#7C3AED" />,
      cClass: 'pc3',
      nClass: 'pn3',
    },
    {
      id: 4,
      title: 'Smile!',
      desc: 'Walk out with a healthier, more beautiful smile and full aftercare support.',
      icon: <Smile size={42} color="#06D6A0" />,
      cClass: 'pc4',
      nClass: 'pn4',
    },
  ];

  return (
    <section className="sec proc-bg">
      <div className="cen">
        <div className="slabel coral">Your Journey</div>
        <h2>How It Works</h2>
        <p className="sdesc">
          Getting your perfect smile is simpler than you think. Four easy steps
          and we take care of the rest.
        </p>
      </div>
      <div className="proc-grid">
        {steps.map((step) => (
          <div className="pstep" key={step.id}>
            <div className={`pcirc ${step.cClass}`}>
              <span>{step.icon}</span>
              <div className={`pnum ${step.nClass}`}>{step.id}</div>
            </div>
            <h4>{step.title}</h4>
            <p>{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

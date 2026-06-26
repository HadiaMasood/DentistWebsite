import { User } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    {
      id: 1,
      name: 'Ayesha Malik',
      role: 'Teeth Whitening Patient',
      text: "I used to hate smiling in photos. After one whitening session here, I literally can't stop smiling! The staff were so gentle and reassuring the whole time.",
      avClass: 'av1',
    },
    {
      id: 2,
      name: 'Tariq Hussain',
      role: 'Dental Implant Patient',
      text: "Dr. Omar did both my implants and the process was smoother than I ever expected. I feel like I have my natural teeth back. Absolutely life-changing.",
      avClass: 'av2',
    },
    {
      id: 3,
      name: 'Zainab Qureshi',
      role: "Children's Dentistry",
      text: "My 6-year-old used to scream at the thought of the dentist. Dr. Fatima turned it into a fun adventure. Now my kid actually asks when we're going back!",
      avClass: 'av3',
    },
  ];

  return (
    <section className="sec testi-bg" id="reviews">
      <div className="cen">
        <div className="slabel teal">Patient Stories</div>
        <h2>Real Smiles, Real Stories</h2>
        <p className="sdesc">
          Don't just take our word for it — here's what our patients say after
          their transformations.
        </p>
      </div>
      <div className="testi-grid">
        {reviews.map((rev) => (
          <div className="tcard2" key={rev.id}>
            <div className="t2-top">
              <div className={`t2-avatar ${rev.avClass}`}>
                <User size={26} color="#fff" />
              </div>
              <div>
                <div className="t2-name">{rev.name}</div>
                <div className="t2-lbl">{rev.role}</div>
              </div>
            </div>
            <div className="t2-stars">★★★★★</div>
            <p className="t2-text">
              <span className="qmark">"</span>
              {rev.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

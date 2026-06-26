import { Hospital, Users, Zap, Syringe, CalendarCheck, CreditCard } from 'lucide-react';

export default function Trust() {
  return (
    <div className="trust">
      <div className="trust-item"><Hospital size={18} /> Certified Clinic</div>
      <div className="trust-item"><Users size={18} /> 8 Specialist Doctors</div>
      <div className="trust-item"><Zap size={18} /> Latest Technology</div>
      <div className="trust-item"><Syringe size={18} /> Painless Procedures</div>
      <div className="trust-item"><CalendarCheck size={18} /> Same-Day Slots</div>
      <div className="trust-item"><CreditCard size={18} /> Flexible Payments</div>
    </div>
  );
}

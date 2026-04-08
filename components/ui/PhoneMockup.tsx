import { ConsultantCardMini } from './ConsultantCardMini';
import { FloatingBadge } from './FloatingBadge';

export function PhoneMockup() {
  return (
    <div className="relative">
      <div className="w-[300px] h-[600px] bg-dark-card border-2 border-white/[0.08] rounded-[40px] p-6 shadow-glow-phone mx-auto">
        <div className="space-y-4">
          <div className="text-center">
            <h3 className="text-lg font-bold text-white">Find Your Mentor</h3>
          </div>
          <div className="bg-dark-elevated rounded-lg px-3 py-2">
            <input
              type="text"
              placeholder="Search by college, exam..."
              className="w-full bg-transparent text-sm text-gray-400 outline-none"
              disabled
            />
          </div>
          <div className="space-y-3">
            <ConsultantCardMini
              name="Arjun Khanna"
              college="IIM Ahmedabad · PGP '25"
              initials="AK"
              color="#FFD700"
              status="online"
              exam="CAT · 99.5%ile"
              rate="₹25/min"
              ctaLabel="Connect Now"
              ctaVariant="primary"
            />
            <ConsultantCardMini
              name="Priya Sharma"
              college="ISB Hyderabad · '24"
              initials="PS"
              color="#0068FF"
              status="busy"
              exam="GMAT · 740"
              rate="₹30/min"
              ctaLabel="Book Slot"
              ctaVariant="secondary"
            />
          </div>
        </div>
      </div>
      <FloatingBadge
        icon="🎯"
        title="IIM-A Admit"
        subtitle="Best ₹500 I spent"
        position="top-left"
      />
      <FloatingBadge
        icon="⭐"
        title="4.9 rated session"
        subtitle="Just now · XLRI mentor"
        position="bottom-right"
      />
    </div>
  );
}

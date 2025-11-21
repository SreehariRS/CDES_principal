const loyaltyStats = [
  { label: "Repeat Customers", value: "23", color: "bg-[#F3E9FE]", icon: "🧑‍🤝‍🧑" },
  { label: "Invites Sent", value: "18", color: "bg-[#FFF7E6]", icon: "✉️" },
  { label: "Activated", value: "11", color: "bg-[#E8F9EE]", icon: "✅" },
];

export function LoyaltyProgram() {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-[#9D4EDD1a] bg-white p-6 shadow-[0px_10px_15px_rgba(0,0,0,0.08)]">
      <div className="flex items-center justify-between">
        <h3 className="font-heading text-xl font-bold text-[#2D2A32]">
          Loyalty Program Activity
        </h3>
        <span className="text-2xl" aria-hidden="true">
          ❤️
        </span>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {loyaltyStats.map((stat) => (
          <div key={stat.label} className={`rounded-2xl p-4 ${stat.color}`}>
            <span className="text-2xl">{stat.icon}</span>
            <p className="mt-3 text-sm text-[#6C6A73]">{stat.label}</p>
            <p className="font-heading text-3xl font-bold text-[#2D2A32]">{stat.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] p-4 text-center">
        <p className="text-sm text-[#6C6A73]">Conversion Rate</p>
        <p className="font-heading text-3xl font-bold text-[#2D2A32]">61.1%</p>
        <p className="text-xs text-[#9CA3AF]">Activated ÷ Invites × 100</p>
      </div>
      <div className="mt-4 rounded-2xl border border-[#F3E9FE] bg-[#FAF5FF] p-4">
        <div className="flex items-center gap-2 pb-3 text-sm font-semibold text-[#5A189A]">
          <span className="text-[#9D4EDD]">📊</span>
          Audit Insights – Based on Loyalty Program Activity
        </div>
        <div className="rounded-xl bg-white p-4 text-sm text-[#2D2A32]">
          <span className="mb-2 inline-flex rounded-full bg-[#E8F9EE] px-3 py-1 text-xs font-semibold text-[#3CB371]">
            Excellent
          </span>
          Excellent retention activity! Loyalty conversion rate is{" "}
          <strong>61.1%</strong>, reflecting strong customer engagement. Continue sending invites within
          48 hours of service completion for maximum participation.
        </div>
      </div>
    </div>
  );
}


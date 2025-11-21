const stats = [
  {
    title: "Customer Satisfaction Index",
    value: "9.6",
    subtitle: "Out of 10",
    change: "+12%",
    changeLabel: "vs yesterday",
    gradient: "from-[#9D4EDD] to-[#7B2CBF]",
    footer: "Customer Satisfaction Index",
    showStars: true,
  },
  {
    title: "Feedback Received",
    value: "47",
    subtitle: "Total feedback",
    change: "+8%",
    changeLabel: "vs yesterday",
    gradient: "from-[#9D4EDD]/20 to-[#9D4EDD]/20",
    footer: "Feedback Received",
  },
  {
    title: "Service Supervisors with ≤6 Rating",
    value: "3",
    subtitle: "Supervisor",
    gradient: "from-[#E63946]/20 to-[#E63946]/20",
    footer: "Service Supervisors with ≤6 Rating",
    actionLabel: "View Details",
    valueColor: "text-[#E63946]",
  },
  {
    title: "Returning visitors based on vehicle data",
    value: "23",
    subtitle: "Customers",
    change: "+5 new repeats",
    gradient: "from-[#3CB371]/20 to-[#3CB371]/20",
    footer: "Returning visitors based on vehicle data",
  },
  {
    title: "To be sent automatically on time-based schedule",
    value: "12",
    subtitle: "Queued",
    change: "Scheduled Auto-send",
    gradient: "from-[#EFB700]/20 to-[#EFB700]/20",
    footer: "To be sent automatically on time-based schedule",
  },
];

export function StatsCards() {
  return (
    <section className="mx-auto w-full max-w-[2200px] px-4 pb-6 pt-2 sm:px-6 lg:px-10">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {stats.map((stat, index) => (
          <div
            key={stat.title}
            className="flex min-h-[220px] flex-col gap-3 rounded-2xl border border-[#9D4EDD1a] bg-white p-5 shadow-[0px_10px_15px_rgba(0,0,0,0.1),0px_4px_6px_rgba(0,0,0,0.1)]"
          >
            <div className="flex items-start justify-between gap-2">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${stat.gradient}`}
              >
                <span className="text-sm font-semibold text-white">{index + 1}</span>
              </div>
              <div className="flex flex-col items-end text-right text-xs text-[#6C6A73]">
                {stat.change && (
                  <span className="font-semibold text-[#3CB371]">{stat.change}</span>
                )}
                {stat.changeLabel && <span>{stat.changeLabel}</span>}
                {stat.actionLabel && (
                  <button className="text-sm font-medium text-[#7B2CBF] hover:underline">
                    {stat.actionLabel}
                  </button>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <span
                className={`font-heading text-4xl font-bold text-[#2D2A32] ${stat.valueColor ?? ""}`}
              >
                {stat.value}
              </span>
              <span className="text-sm text-[#6C6A73]">{stat.subtitle}</span>
            </div>
            {stat.showStars && (
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <svg
                    key={`star-${stat.title}-${starIndex}`}
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M8 0L9.8 5.5L16 6.5L11.5 10.5L12.5 16.5L8 13.5L3.5 16.5L4.5 10.5L0 6.5L6.2 5.5L8 0Z"
                      fill="#EFB700"
                      opacity={starIndex === 4 ? 0.5 : 1}
                    />
                  </svg>
                ))}
              </div>
            )}
            <p className="mt-auto text-sm text-[#6C6A73]">{stat.footer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}


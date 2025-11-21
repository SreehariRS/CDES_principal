const luckyStats = [
  {
    label: "Total Winners",
    value: "120",
    subtitle: "Across all lucky draws",
    badge: "Last 7 Days",
    change: "+12%",
    changeText: "vs last month",
    iconBg: "bg-gradient-to-br from-[#9D4EDD] to-[#7B2CBF]",
  },
  {
    label: "Share Requests Sent",
    value: "18",
    subtitle: "Invitations sent to winners",
    change: "100%",
    changeText: "delivery rate",
    iconBg: "bg-[#183883]",
  },
  {
    label: "Stories Shared",
    value: "11",
    subtitle: "Verified social shares",
    change: "61%",
    changeText: "conversion rate",
    iconBg: "bg-[#3CB371]",
  },
];

type Platform = "facebook" | "instagram";

const winners: Array<{
  name: string;
  date: string;
  initials: string;
  color: string;
  vehicle: string;
  number: string;
  rating: string;
  status: "Shared" | "Requested";
  social: Platform[];
}> = [
  {
    name: "Anand Krishnan",
    date: "15 Oct 2025",
    initials: "AK",
    color: "bg-[#2D2A32]",
    vehicle: "TVS Ntorq 125",
    number: "MH-02-XX-1234",
    rating: "9.0",
    status: "Shared",
    social: ["facebook", "instagram"],
  },
  {
    name: "Priya Mehta",
    date: "14 Oct 2025",
    initials: "PM",
    color: "bg-[#7B2CBF]",
    vehicle: "TVS Jupiter",
    number: "MH-12-YY-5678",
    rating: "10.0",
    status: "Requested",
    social: [],
  },
  {
    name: "Sneha Kapoor",
    date: "12 Oct 2025",
    initials: "SK",
    color: "bg-[#E63946]",
    vehicle: "TVS iQube",
    number: "KA-03-AA-3456",
    rating: "9.0",
    status: "Shared",
    social: ["facebook"],
  },
  {
    name: "Amit Malhotra",
    date: "09 Oct 2025",
    initials: "AM",
    color: "bg-[#3CB371]",
    vehicle: "TVS Apache",
    number: "RJ-14-DD-8901",
    rating: "10.0",
    status: "Requested",
    social: [],
  },
  {
    name: "Divya Patel",
    date: "08 Oct 2025",
    initials: "DP",
    color: "bg-[#E63946]",
    vehicle: "TVS Raider",
    number: "WB-06-EE-2345",
    rating: "9.0",
    status: "Shared",
    social: ["instagram"],
  },
];

export function LuckyDraw() {
  return (
    <section className="mx-auto w-full max-w-[2200px] px-4 pb-6 sm:px-6 lg:px-10">
      <div className="rounded-2xl border border-[#9D4EDD1a] bg-white p-6 shadow-[0px_10px_15px_rgba(0,0,0,0.08)]">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
          <h3 className="font-heading text-xl font-bold text-[#2D2A32]">
            Lucky Draw Winners & Social Media Share
          </h3>
          <div className="rounded-full border border-[#D1D5DB] p-1 text-sm">
            <button className="rounded-full bg-[#7B2CBF] px-4 py-1 text-white">Week</button>
            <button className="px-4 py-1 text-[#6C6A73]">Month</button>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {luckyStats.map((stat) => (
            <div
              key={stat.label}
              className="relative rounded-2xl border border-[#9D4EDD1a] p-5 shadow-[0px_10px_15px_rgba(0,0,0,0.08)]"
            >
              {stat.badge && (
                <span className="absolute right-4 top-4 rounded-full bg-[#F3E9FE] px-3 py-1 text-xs font-semibold text-[#7B2CBF]">
                  {stat.badge}
                </span>
              )}
              <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${stat.iconBg}`}>
                <span className="text-2xl text-white">★</span>
              </div>
              <p className="text-sm text-[#6C6A73]">{stat.label}</p>
              <p className="font-heading text-4xl font-bold text-[#2D2A32]">{stat.value}</p>
              <p className="text-xs text-[#6C6A73]">{stat.subtitle}</p>
              <div className="mt-3 flex items-center gap-2 text-xs">
                <span className="rounded-full bg-[#E8F9EE] px-2 py-1 font-semibold text-[#166534]">
                  {stat.change}
                </span>
                <span className="text-[#6C6A73]">{stat.changeText}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-[#E5E7EB]">
          <table className="min-w-full divide-y divide-[#E5E7EB] text-left text-sm">
            <thead className="bg-[#7B2CBF] text-white">
              <tr>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Vehicle</th>
                <th className="px-4 py-3">Rating</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Social Media</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3E9FE]">
              {winners.map((winner) => (
                <tr key={winner.name} className="bg-white odd:bg-[#FDFBFF]">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-full font-semibold text-white ${winner.color}`}
                      >
                        {winner.initials}
                      </span>
                      <div>
                        <p className="font-medium text-[#2D2A32]">{winner.name}</p>
                        <p className="text-xs text-[#6C6A73]">{winner.date}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <p className="font-medium text-[#2D2A32]">{winner.vehicle}</p>
                    <p className="text-xs text-[#6C6A73]">{winner.number}</p>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2 text-[#EFB700]">
                      ★
                      <span className="font-semibold text-[#2D2A32]">{winner.rating}</span>
                      <span className="text-xs text-[#6C6A73]">/10</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        winner.status === "Shared"
                          ? "bg-[#3CB371] text-white"
                          : "bg-[#EFB700] text-white"
                      }`}
                    >
                      {winner.status}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    {winner.social.length > 0 ? (
                      <div className="flex gap-2">
                        {winner.social.map((platform) => (
                          <SocialIcon key={platform} platform={platform} />
                        ))}
                      </div>
                    ) : (
                      <span className="rounded-full bg-[#F3E9FE] px-3 py-1 text-xs font-medium text-[#7B2CBF]">
                        Pending
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 text-center">
          <button className="rounded-lg border border-[#7B2CBF] px-5 py-2 text-sm font-semibold text-[#7B2CBF] hover:bg-[#7B2CBF] hover:text-white">
            Load More Winners
          </button>
        </div>
      </div>
    </section>
  );
}

function SocialIcon({ platform }: { platform: "facebook" | "instagram" }) {
  if (platform === "facebook") {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M10 0C4.477 0 0 4.477 0 10C0 14.991 3.657 19.128 8.438 19.878V12.89H5.898V10H8.438V7.797C8.438 5.291 9.93 3.906 12.215 3.906C13.309 3.906 14.453 4.101 14.453 4.101V6.562H13.192C11.95 6.562 11.563 7.333 11.563 8.124V10H14.336L13.893 12.89H11.563V19.878C16.343 19.128 20 14.991 20 10C20 4.477 15.523 0 10 0Z"
          fill="#1877F2"
        />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M10 2.163C11.81 2.163 12.07 2.175 12.7 2.2C13.33 2.225 13.78 2.35 14.15 2.525C14.55 2.725 14.875 2.975 15.2 3.3C15.525 3.625 15.775 3.95 15.975 4.35C16.15 4.72 16.275 5.17 16.3 5.8C16.325 6.43 16.337 6.69 16.337 8.5C16.337 10.31 16.325 10.57 16.3 11.2C16.275 11.83 16.15 12.28 15.975 12.65C15.775 13.05 15.525 13.375 15.2 13.7C14.875 14.025 14.55 14.275 14.15 14.475C13.78 14.65 13.33 14.775 12.7 14.8C12.07 14.825 11.81 14.837 10 14.837C8.19 14.837 7.93 14.825 7.3 14.8C6.67 14.775 6.22 14.65 5.85 14.475C5.45 14.275 5.125 14.025 4.8 13.7C4.475 13.375 4.225 13.05 4.025 12.65C3.85 12.28 3.725 11.83 3.7 11.2C3.675 10.57 3.663 10.31 3.663 8.5C3.663 6.69 3.675 6.43 3.7 5.8C3.725 5.17 3.85 4.72 4.025 4.35C4.225 3.95 4.475 3.625 4.8 3.3C5.125 2.975 5.45 2.725 5.85 2.525C6.22 2.35 6.67 2.225 7.3 2.2C7.93 2.175 8.19 2.163 10 2.163ZM10 0C8.05 0 7.75 0.013 7.1 0.038C6.45 0.063 5.85 0.2 5.3 0.35C4.7 0.525 4.15 0.775 3.65 1.1C3.15 1.425 2.7 1.825 2.3 2.3C1.825 2.7 1.425 3.15 1.1 3.65C0.775 4.15 0.525 4.7 0.35 5.3C0.2 5.85 0.063 6.45 0.038 7.1C0.013 7.75 0 8.05 0 10C0 11.95 0.013 12.25 0.038 12.9C0.063 13.55 0.2 14.15 0.35 14.7C0.525 15.3 0.775 15.85 1.1 16.35C1.425 16.85 1.825 17.3 2.3 17.7C2.7 18.175 3.15 18.575 3.65 18.9C4.15 19.225 4.7 19.475 5.3 19.65C5.85 19.8 6.45 19.937 7.1 19.962C7.75 19.987 8.05 20 10 20C11.95 20 12.25 19.987 12.9 19.962C13.55 19.937 14.15 19.8 14.7 19.65C15.3 19.475 15.85 19.225 16.35 18.9C16.85 18.575 17.3 18.175 17.7 17.7C18.175 17.3 18.575 16.85 18.9 16.35C19.225 15.85 19.475 15.3 19.65 14.7C19.8 14.15 19.937 13.55 19.962 12.9C19.987 12.25 20 11.95 20 10C20 8.05 19.987 7.75 19.962 7.1C19.937 6.45 19.8 5.85 19.65 5.3C19.475 4.7 19.225 4.15 18.9 3.65C18.575 3.15 18.175 2.7 17.7 2.3C17.3 1.825 16.85 1.425 16.35 1.1C15.85 0.775 15.3 0.525 14.7 0.35C14.15 0.2 13.55 0.063 12.9 0.038C12.25 0.013 11.95 0 10 0Z"
        fill="url(#instagramGradient)"
      />
      <defs>
        <linearGradient id="instagramGradient" x1="0" y1="0" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FCAF45" />
          <stop offset="0.5" stopColor="#E1306C" />
          <stop offset="1" stopColor="#833AB4" />
        </linearGradient>
      </defs>
    </svg>
  );
}


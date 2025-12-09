"use client";

import { useAnalyticsOverview } from "@/hooks/analytics";
import { type AnalyticsOverviewParams } from "@/services/analytics";

const StarIcon = ({ fill = 'white' }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 2L15.09 9.38L23 10.43L17.5 15.82L19.09 23.62L12 19.88L4.91 23.62L6.5 15.82L1 10.43L8.91 9.38L12 2Z"
      fill={fill}
    />
  </svg>
);

const ChatIcon = ({ fill = '#9D4EDD' }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M21 6C21 4.9 20.1 4 19 4H5C3.9 4 3 4.9 3 6V15C3 16.1 3.9 17 5 17H7V21L12 17H19C20.1 17 21 16.1 21 15V6Z"
      stroke={fill}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const WarningIcon = ({ fill = '#E63946' }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 2L2 21H22L12 2ZM13 16H11V18H13V16ZM13 10H11V14H13V10Z"
      stroke={fill}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PersonIcon = ({ fill = '#3CB371' }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C8.67 14 6 15.34 6 17V18H18V17C18 15.34 15.33 14 12 14Z"
      stroke={fill}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ShareIcon = ({ fill = '#EFB700' }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M18 16C19.1 16 20 16.9 20 18C20 19.1 19.1 20 18 20C16.9 20 16 19.1 16 18C16 16.9 16.9 16 18 16ZM6 12C7.1 12 8 11.1 8 10C8 8.9 7.1 8 6 8C4.9 8 4 8.9 4 10C4 11.1 4.9 12 6 12ZM18 4C19.1 4 20 4.9 20 6C20 7.1 19.1 8 18 8C16.9 8 16 7.1 16 6C16 4.9 16.9 4 18 4ZM8.7 17.5L15.3 13.9C15.7 13.7 16 13.3 16 12.8V11.2C16 10.7 15.7 10.3 15.3 10.1L8.7 6.5C8.3 6.3 7.8 6.4 7.4 6.8C7.1 7.2 7 7.7 7.2 8.1L7.7 9.5C7.9 9.9 7.9 10.4 7.7 10.8L5.4 15C5.2 15.4 5.3 15.9 5.6 16.3C5.9 16.6 6.4 16.7 6.8 16.5L13.3 12.9C13.7 12.7 14 12.3 14 11.8V10.2C14 9.7 13.7 9.3 13.3 9.1L6.7 5.5C6.3 5.3 5.8 5.4 5.4 5.8C5.1 6.2 5 6.7 5.2 7.1L5.7 8.5C5.9 8.9 5.9 9.4 5.7 9.8L3.4 14C3.2 14.4 3.3 14.9 3.6 15.3C3.9 15.6 4.4 15.7 4.8 15.5L11.3 11.9C11.7 11.7 12 11.3 12 10.8V9.2C12 8.7 11.7 8.3 11.3 8.1L4.7 4.5"
      stroke={fill}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
// --- StatsCards Component ---

export function StatsCards({ params }: { params?: AnalyticsOverviewParams }) {
  const { data, isLoading, error } = useAnalyticsOverview(params);

  // Transform API data to component format
  const stats = data
    ? [
        {
          // CSI Card
          title: data.csi.title,
          value: String(data.csi.value),
          subtitle: data.csi.subtitle || "Out of 10",
          change: data.csi.change,
          changeLabel: data.csi.changeDescription,
          gradient: "from-[#9D4EDD] to-[#7B2CBF]",
          footer: data.csi.title,
          showStars: true,
          Icon: StarIcon,
        },
        {
          // Feedback Received Card
          title: "Feedback Received",
          value: String(data.feedbackReceived.value),
          subtitle: data.feedbackReceived.title,
          change: data.feedbackReceived.change,
          changeLabel: data.feedbackReceived.changeDescription,
          gradient: "from-[#9D4EDD]/20 to-[#9D4EDD]/20",
          footer: "Feedback Received",
          Icon: ChatIcon,
          iconColor: '#9D4EDD',
        },
        {
          // Low Rating Supervisors Card
          title: data.supervisorsWithLowRating.subtitle || "Service Supervisors with ≤6 Rating",
          value: String(data.supervisorsWithLowRating.value),
          subtitle: data.supervisorsWithLowRating.title,
          gradient: "from-[#E63946]/20 to-[#E63946]/20",
          footer: data.supervisorsWithLowRating.subtitle || "Service Supervisors with ≤6 Rating",
          actionLabel: "View Details",
          valueColor: "text-[#E63946]",
          Icon: WarningIcon,
          iconColor: '#E63946',
        },
        {
          // Returning Customers Card
          title: data.returningCustomers.subtitle || "Returning visitors based on vehicle data",
          value: String(data.returningCustomers.value),
          subtitle: data.returningCustomers.title,
          change: data.returningCustomers.change,
          changeLabel: data.returningCustomers.changeDescription,
          gradient: "from-[#3CB371]/20 to-[#3CB371]/20",
          footer: data.returningCustomers.subtitle || "Returning visitors based on vehicle data",
          Icon: PersonIcon,
          iconColor: '#3CB371',
          changeColor: "text-[#3CB371]",
        },
        {
          // Queued Auto Send Card
          title: data.queuedAutoSend.subtitle || "To be sent automatically on time-based schedule",
          value: String(data.queuedAutoSend.value),
          subtitle: data.queuedAutoSend.title,
          change: data.queuedAutoSend.change || "Scheduled",
          changeLabel: data.queuedAutoSend.changeDescription || "Auto-send",
          gradient: "from-[#EFB700]/20 to-[#EFB700]/20",
          footer: data.queuedAutoSend.subtitle || "To be sent automatically on time-based schedule",
          Icon: ShareIcon,
          iconColor: '#EFB700',
          changeColor: "text-[#3CB371]",
        },
      ]
    : [];

  // Loading state
  if (isLoading) {
    return (
      <section className="mx-auto w-full max-w-[2200px] px-4 pb-6 pt-2 sm:px-6 lg:px-10">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="flex min-h-[220px] flex-col gap-3 rounded-2xl border border-[#9D4EDD1a] bg-white p-5 shadow-[0px_10px_15px_rgba(0,0,0,0.1),0px_4px_6px_rgba(0,0,0,0.1)] animate-pulse"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="h-12 w-12 rounded-xl bg-gray-200" />
                <div className="h-8 w-16 rounded bg-gray-200" />
              </div>
              <div className="flex flex-col gap-1">
                <div className="h-10 w-20 rounded bg-gray-200" />
                <div className="h-4 w-24 rounded bg-gray-200" />
              </div>
              <div className="mt-auto h-4 w-32 rounded bg-gray-200" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <section className="mx-auto w-full max-w-[2200px] px-4 pb-6 pt-2 sm:px-6 lg:px-10">
        <div className="flex min-h-[220px] items-center justify-center rounded-2xl border border-red-200 bg-red-50 p-5">
          <div className="text-center">
            <p className="text-lg font-semibold text-red-800">Failed to load analytics data</p>
            <p className="mt-2 text-sm text-red-600">
              {error instanceof Error ? error.message : "An unexpected error occurred"}
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-[2200px] px-4 pb-6 pt-2 sm:px-6 lg:px-10">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {stats.map((stat) => {
          const IconComponent = stat.Icon;
          
          const isPurpleGradient = stat.gradient.includes('9D4EDD] to-[#7B2CBF]');
          
          const fillColor = isPurpleGradient ? "white" : stat.iconColor; 

          return (
            <div
              key={stat.title}
              className="flex min-h-[220px] flex-col gap-3 rounded-2xl border border-[#9D4EDD1a] bg-white p-5 shadow-[0px_10px_15px_rgba(0,0,0,0.1),0px_4px_6px_rgba(0,0,0,0.1)]"
            >
              <div className="flex items-start justify-between gap-2">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${stat.gradient}`}
                >
            
                  {IconComponent && <IconComponent fill={fillColor} />}
                </div>
                <div className="flex flex-col items-end text-right text-xs text-[#6C6A73]">
                  {stat.change && (
                    <span className={`font-semibold ${stat.changeColor || 'text-[#3CB371]'}`}>
                      {stat.change}
                    </span>
                  )}
                  {stat.changeLabel && params?.period === "today" && <span>{stat.changeLabel}</span>}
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
                  {/* Star rating rendering */}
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
          );
        })}
      </div>
    </section>
  );
}


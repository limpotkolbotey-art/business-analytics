import {
  Search,
  MailOpen,
  Archive,
  Trash2,
  MailCheck,
} from "lucide-react";

export default function AdminNotificationsPage() {
  const notifications = [
    {
      id: 1,
      title: "New User Sign Up",
      message: "Jing jing just signed up.",
      time: "2 minutes ago",
    },
    {
      id: 2,
      title: "Payment Processed",
      message:
        "Jing jing's payment for the pro has been successfully processed.",
      time: "5 days ago",
    },
    {
      id: 3,
      title: "New Subscription Created",
      message: "Jing jing just created pro.",
      time: "June 22 2025",
    },
    {
      id: 4,
      title: "New User Sign Up",
      message: "Brachheang just signed up.",
      time: "July 2 2025",
    },
  ];

  return (
    <>
      <section className="mb-8">
        <h1 className="text-4xl font-medium tracking-wide md:text-6xl">
          Notifications
        </h1>
      </section>

      <section className="mb-8 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="relative w-full xl:flex-1">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            placeholder="Search..."
            className="h-12 w-full rounded-full border border-[#cfcfcf] bg-white pl-10 pr-4 text-sm outline-none shadow-[0_4px_12px_rgba(0,0,0,0.05)]"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <button className="flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium shadow-[0_4px_12px_rgba(0,0,0,0.08)] hover:bg-[#f7f7f7]">
            <MailCheck size={16} />
            Mark all as Read
          </button>

          <button className="flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium shadow-[0_4px_12px_rgba(0,0,0,0.08)] hover:bg-[#f7f7f7]">
            <Archive size={16} />
            Archive All
          </button>
        </div>
      </section>

      <section className="space-y-4">
        {notifications.map((item) => (
          <div
            key={item.id}
            className="rounded-[28px] bg-white px-6 py-6 shadow-[0_8px_20px_rgba(0,0,0,0.06)]"
          >
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex min-w-0 flex-1 items-start gap-5">
                <div className="mt-2 h-4 w-4 rounded-full border border-[#c8a92a] bg-[#f2d349]" />

                <div className="grid min-w-0 flex-1 grid-cols-1 gap-3 xl:grid-cols-[240px_minmax(0,1fr)] xl:gap-6">
                  <p className="text-base font-medium text-[#1f1f1f]">
                    {item.title}
                  </p>

                  <p className="text-sm text-[#666]">{item.message}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5 xl:ml-6">
                <p className="text-sm text-[#666]">{item.time}</p>

                <div className="flex items-center gap-4 text-gray-500">
                  <button className="hover:text-black">
                    <Archive size={18} />
                  </button>

                  <button className="hover:text-black">
                    <MailOpen size={18} />
                  </button>

                  <button className="hover:text-red-500">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
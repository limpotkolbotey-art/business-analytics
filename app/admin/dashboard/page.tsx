export default function AdminDashboardPage() {
  const stats = [
    {
      title: "Total Users",
      value: "128",
      note: "12% this month",
      highlighted: false,
    },
    {
      title: "Subscriptions",
      value: "67",
      note: "10% this month",
      highlighted: true,
    },
    {
      title: "Monthly Revenue",
      value: "$1,100",
      note: "8% this month",
      highlighted: false,
    },
    {
      title: "Total Businesses",
      value: "98",
      note: "6 this week",
      highlighted: false,
    },
  ];

  const growthData = [
    { label: "New Users", value: "28", note: "+12%" },
    { label: "Upgrades", value: "14", note: "+5%" },
    { label: "Renewals", value: "31", note: "+9%" },
  ];

  const recentUsers = [
    {
      initials: "J",
      name: "Jing jing",
      email: "jingjing@gmail.com",
      plan: "Free",
      planClass: "bg-[#E6F4E8] text-[#3D8A4B]",
      status: "Active",
    },
    {
      initials: "M",
      name: "Mengchheang",
      email: "meng@gmail.com",
      plan: "Plus",
      planClass: "bg-[#FBE7D4] text-[#C97A2B]",
      status: "Active",
    },
    {
      initials: "B",
      name: "Brathna",
      email: "brathna@gmail.com",
      plan: "Pro",
      planClass: "bg-[#E9DDF7] text-[#8C5BC2]",
      status: "Active",
    },
  ];

  const revenueData = [
    { month: "Jan", value: 42 },
    { month: "Feb", value: 68 },
    { month: "Mar", value: 56 },
    { month: "Apr", value: 80 },
    { month: "May", value: 61 },
    { month: "Jun", value: 72 },
  ];

  return (
    <>
      <section className="mb-8">
        <h1 className="text-4xl font-medium tracking-wide md:text-6xl">
          Welcome in, Admin!
        </h1>
        <p className="mt-2 text-sm text-[#6b6b6b] md:text-base">
          Here is your business overview for this month.
        </p>
      </section>

      <section className="mb-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.title}
            className={`rounded-[28px] p-6 shadow-[0_8px_20px_rgba(0,0,0,0.06)] ${
              item.highlighted ? "bg-[#2a2927] text-white" : "bg-white"
            }`}
          >
            <p
              className={`text-[15px] font-medium ${
                item.highlighted ? "text-white" : "text-[#2b2b2b]"
              }`}
            >
              {item.title}
            </p>

            <h2 className="mt-8 text-5xl font-semibold">{item.value}</h2>

            <p
              className={`mt-10 text-sm ${
                item.highlighted ? "text-white/70" : "text-[#6b6b6b]"
              }`}
            >
              <span className="font-semibold text-[#4DA45C]">▲ </span>
              {item.note}
            </p>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="xl:col-span-8">
          <div className="rounded-[30px] bg-white p-6 shadow-[0_8px_20px_rgba(0,0,0,0.06)]">
            <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-semibold">Revenue Overview</h2>
                <p className="mt-1 text-sm text-[#6b6b6b]">
                  Monthly revenue performance from January to June
                </p>
              </div>

              <div className="rounded-full bg-[#f6f6f6] px-4 py-2 text-sm text-[#555]">
                January - June 2026
              </div>
            </div>

            <div className="rounded-[24px] bg-[#fbfbf8] p-6">
              <div className="mb-6 grid grid-cols-6 gap-4 text-[12px] text-[#999]">
                <span>$1200</span>
                <span className="text-center">$1000</span>
                <span className="text-center">$800</span>
                <span className="text-center">$600</span>
                <span className="text-center">$400</span>
                <span className="text-right">$200</span>
              </div>

              <div className="flex h-[360px] items-end justify-between gap-5">
                {revenueData.map((item) => (
                  <div
                    key={item.month}
                    className="flex flex-1 flex-col items-center justify-end gap-3"
                  >
                    <div className="w-full rounded-[16px] bg-[#F0D55B]/20 p-1">
                      <div
                        className="w-full rounded-[12px] bg-[#F0D55B]"
                        style={{ height: `${item.value * 3.2}px` }}
                      />
                    </div>
                    <span className="text-xs text-[#777]">{item.month}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="xl:col-span-4">
          <div className="rounded-[30px] bg-[#2a2927] p-6 text-white shadow-[0_10px_24px_rgba(0,0,0,0.18)]">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold">Growth Insight</h2>
                <p className="mt-1 text-sm text-white/70">
                  Quick monthly performance
                </p>
              </div>
              <div className="rounded-full bg-[#F0D55B] px-3 py-1 text-xs font-medium text-[#1f1f1f]">
                +8.4%
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {growthData.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl bg-white/8 p-4 backdrop-blur-sm"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-white/75">{item.label}</p>
                    <span className="text-sm font-medium text-[#F0D55B]">
                      {item.note}
                    </span>
                  </div>
                  <h3 className="mt-3 text-3xl font-semibold">{item.value}</h3>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl bg-[#F8F8F6] p-4 text-[#1f1f1f]">
              <p className="text-sm font-medium">Summary</p>
              <p className="mt-2 text-sm leading-6 text-[#666]">
                User activity and renewals are growing steadily. Subscription
                upgrades performed better than last month.
              </p>
            </div>
          </div>
        </div>

        <div className="xl:col-span-8">
          <div className="rounded-[30px] bg-white p-6 shadow-[0_8px_20px_rgba(0,0,0,0.06)]">
            <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-semibold">Recent Users</h2>
                <p className="mt-1 text-sm text-[#6b6b6b]">
                  Manage users and subscription status
                </p>
              </div>

              <button className="rounded-2xl bg-[#f7f7f7] px-4 py-2 text-sm text-[#444]">
                View All
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full border-separate border-spacing-y-3 text-left">
                <thead>
                  <tr className="text-sm text-[#777]">
                    <th className="px-3 font-medium">User</th>
                    <th className="px-3 font-medium">Email</th>
                    <th className="px-3 font-medium">Plan</th>
                    <th className="px-3 font-medium">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {recentUsers.map((user) => (
                    <tr
                      key={user.email}
                      className="bg-[#fbfbfb] text-sm text-[#2b2b2b]"
                    >
                      <td className="rounded-l-2xl px-3 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EEF2F7] text-xs font-medium text-[#667085]">
                            {user.initials}
                          </div>
                          <span className="font-medium">{user.name}</span>
                        </div>
                      </td>

                      <td className="px-3 py-4 text-[#6b6b6b]">
                        {user.email}
                      </td>

                      <td className="px-3 py-4">
                        <span
                          className={`inline-flex rounded-full px-4 py-1 text-xs font-medium ${user.planClass}`}
                        >
                          {user.plan}
                        </span>
                      </td>

                      <td className="rounded-r-2xl px-3 py-4 text-[#3D8A4B]">
                        • {user.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="xl:col-span-4">
          <div className="rounded-[30px] bg-white p-6 shadow-[0_8px_20px_rgba(0,0,0,0.06)]">
            <h2 className="text-2xl font-semibold">Admin Notes</h2>
            <p className="mt-1 text-sm text-[#6b6b6b]">
              Quick activity and reminders
            </p>

            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-[#F0D55B] bg-[#FFFBE7] p-4">
                <p className="text-sm font-medium text-[#1f1f1f]">
                  Revenue target
                </p>
                <p className="mt-2 text-sm leading-6 text-[#666]">
                  You reached 82% of this month’s target.
                </p>
              </div>

              <div className="rounded-2xl bg-[#f8f8f8] p-4">
                <p className="text-sm font-medium text-[#1f1f1f]">
                  New signups
                </p>
                <p className="mt-2 text-sm leading-6 text-[#666]">
                  12 new users joined in the last 7 days.
                </p>
              </div>

              <div className="rounded-2xl bg-[#f8f8f8] p-4">
                <p className="text-sm font-medium text-[#1f1f1f]">
                  Subscription trend
                </p>
                <p className="mt-2 text-sm leading-6 text-[#666]">
                  Plus plan is the most popular subscription this month.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
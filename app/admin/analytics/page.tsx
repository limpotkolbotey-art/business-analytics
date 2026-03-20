export default function AdminAnalyticsPage() {
  const topStats = [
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

  const userGrowth = [
    { month: "January", value: 186, width: "58%" },
    { month: "February", value: 305, width: "92%" },
    { month: "March", value: 237, width: "74%" },
    { month: "April", value: 73, width: "24%" },
    { month: "May", value: 209, width: "66%" },
    { month: "June", value: 214, width: "68%" },
  ];

  const revenueBars = [
    { label: "Jan", value: 62 },
    { label: "Feb", value: 88 },
    { label: "Mar", value: 74 },
    { label: "Apr", value: 22 },
    { label: "May", value: 68 },
    { label: "Jun", value: 69 },
    { label: "Jul", value: 63 },
    { label: "Aug", value: 89 },
    { label: "Sep", value: 75 },
    { label: "Oct", value: 22 },
    { label: "Nov", value: 67 },
    { label: "Dec", value: 69 },
  ];

  const donutCharts = [
    { label: "Free", value: "77%", degree: 277.2 },
    { label: "Plus", value: "54%", degree: 194.4 },
    { label: "Pro", value: "39%", degree: 140.4 },
  ];

  return (
    <>
      <section className="mb-10">
        <h1 className="text-4xl font-medium tracking-wide md:text-6xl">
          Welcome in, Admin!
        </h1>
      </section>

      <section className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {topStats.map((item) => (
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

      <section className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="xl:col-span-4">
          <div className="h-full rounded-[30px] bg-white p-6 shadow-[0_8px_20px_rgba(0,0,0,0.06)]">
            <h2 className="text-3xl font-medium">User Growth</h2>

            <h3 className="mt-6 text-5xl font-semibold">128</h3>

            <p className="mt-4 text-sm text-[#6b6b6b]">
              <span className="font-semibold text-[#4DA45C]">12%</span> this
              month
            </p>

            <div className="mt-8 space-y-4">
              {userGrowth.map((item) => (
                <div key={item.month}>
                  <div className="mb-1 flex items-center justify-between text-[11px] text-[#8a8a8a]">
                    <span>{item.month}</span>
                    <span>{item.value}</span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-[#f4edd0]">
                    <div
                      className="h-3 rounded-full bg-[#f2d349]"
                      style={{ width: item.width }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-8 text-sm text-[#6b6b6b]">
              <span className="text-2xl font-semibold text-[#4DA45C]">
                +32
              </span>{" "}
              new users this month
            </p>
          </div>
        </div>

        <div className="xl:col-span-8">
          <div className="rounded-[30px] bg-white p-6 shadow-[0_8px_20px_rgba(0,0,0,0.06)]">
            <h2 className="text-3xl font-medium">Revenue by Month</h2>

            <p className="mt-3 text-sm text-[#6b6b6b]">
              <span className="font-semibold text-[#4DA45C]">+15%</span> this
              month
            </p>

            <h3 className="mt-5 text-5xl font-semibold">$6,480</h3>

            <div className="mt-8">
              <div className="flex h-[220px] items-end justify-between gap-2">
                {revenueBars.map((bar, index) => (
                  <div
                    key={`${bar.label}-${index}`}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                  >
                    <div
                      className="w-full rounded-t-md bg-[#f2d349]"
                      style={{ height: `${bar.value * 1.6}px` }}
                    />
                    <span className="text-[10px] text-[#8a8a8a]">
                      {bar.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-6 text-sm text-[#6b6b6b]">
              Trending up by 15% this month ↗
            </p>
            <p className="mt-3 text-sm text-[#6b6b6b]">
              Showing total revenues for the last 12 months
            </p>
          </div>
        </div>
      </section>

      <section className="mt-6 rounded-[30px] bg-white p-8 shadow-[0_8px_20px_rgba(0,0,0,0.06)]">
        <h2 className="mb-8 text-center text-3xl font-medium">
          Subscriptions Breakdown
        </h2>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {donutCharts.map((item) => (
            <div key={item.label} className="flex flex-col items-center">
              <h3 className="mb-4 text-xl font-medium">{item.label}</h3>

              <div
                className="relative flex h-36 w-36 items-center justify-center rounded-full"
                style={{
                  background: `conic-gradient(#f2d349 0deg ${item.degree}deg, #f4e6a3 ${item.degree}deg 360deg)`,
                }}
              >
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white text-lg font-semibold">
                  {item.value}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
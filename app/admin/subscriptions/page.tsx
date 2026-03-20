export default function AdminUsersPage() {
  const stats = [
    {
      title: "Total Users",
      value: "128",
      note: "12% this month",
      highlighted: false,
      accent: "text-[#4DA45C]",
      showArrow: true,
    },
    {
      title: "Active Users",
      value: "68",
      note: "All users",
      highlighted: false,
      accent: "text-[#6b6b6b]",
      showArrow: false,
    },
    {
      title: "Deleted Users",
      value: "23",
      note: "Last 4d actives",
      highlighted: false,
      accent: "text-[#6b6b6b]",
      showArrow: false,
    },
    {
      title: "Suspended Users",
      value: "15",
      note: "Last Actives",
      highlighted: true,
      accent: "text-white/70",
      showArrow: false,
    },
  ];

  const users = [
    {
      initials: "J",
      name: "Jing jing",
      email: "jingjing@gmail.com",
      subscription: "Free",
      planClass: "bg-[#DCE9D9] text-[#4A9B57]",
      status: "• Active",
      statusClass: "text-[#3D8A4B]",
      lastActive: "5hours ago",
    },
    {
      initials: "M",
      name: "Mengchheang",
      email: "mengchheang@gmail.com",
      subscription: "Plus",
      planClass: "bg-[#F7D5B7] text-[#C97A2B]",
      status: "• Unactive",
      statusClass: "text-[#D94C4C]",
      lastActive: "3years ago",
    },
    {
      initials: "B",
      name: "Brathna",
      email: "brathna@gmail.com",
      subscription: "Pro",
      planClass: "bg-[#DEC9EF] text-[#8B5CC3]",
      status: "• Active",
      statusClass: "text-[#3D8A4B]",
      lastActive: "2hours ago",
    },
  ];

  return (
    <>
      <section className="mb-10">
        <h1 className="text-4xl font-medium tracking-wide md:text-6xl">
          Users Management
        </h1>
      </section>

      <section className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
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

            <p className={`mt-10 text-sm ${item.accent}`}>
              {item.showArrow ? "▲ " : ""}
              {item.note}
            </p>
          </div>
        ))}
      </section>

      <section className="mb-4">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
            <h2 className="text-3xl font-medium">User List</h2>

            <div className="flex flex-col gap-3 md:flex-row">
              <input
                type="text"
                placeholder="Search email or username"
                className="h-12 w-full rounded-full border border-[#cfcfcf] bg-transparent px-5 text-sm outline-none placeholder:text-[#9a9a9a] md:w-[285px]"
              />

              <button className="h-12 rounded-full bg-[#2a2927] px-8 text-sm font-medium text-white shadow-[0_8px_18px_rgba(0,0,0,0.16)]">
                Filter
              </button>

              <button className="h-12 rounded-full bg-[#f7f5ed] px-8 text-sm font-medium text-[#2b2b2b] shadow-[0_4px_12px_rgba(0,0,0,0.06)]">
                Cancel
              </button>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-4">
          <select className="h-12 min-w-[140px] rounded-full bg-white px-4 text-sm text-[#3a3a3a] shadow-[0_4px_12px_rgba(0,0,0,0.06)] outline-none">
            <option>All Users</option>
          </select>

          <select className="h-12 min-w-[160px] rounded-full bg-white px-4 text-sm text-[#3a3a3a] shadow-[0_4px_12px_rgba(0,0,0,0.06)] outline-none">
            <option>All Subscriptions</option>
          </select>

          <select className="h-12 min-w-[140px] rounded-full bg-white px-4 text-sm text-[#3a3a3a] shadow-[0_4px_12px_rgba(0,0,0,0.06)] outline-none">
            <option>All Statuses</option>
          </select>
        </div>
      </section>

      <section className="mt-8 rounded-[30px] bg-white p-6 shadow-[0_8px_20px_rgba(0,0,0,0.06)]">
        <div className="overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-y-3 text-left">
            <thead>
              <tr className="text-sm text-[#5f5f5f]">
                <th className="px-4 py-2 font-medium">User</th>
                <th className="px-4 py-2 font-medium">Email</th>
                <th className="px-4 py-2 font-medium">Subscriptions</th>
                <th className="px-4 py-2 font-medium">Status</th>
                <th className="px-4 py-2 font-medium">Action</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr
                  key={user.email}
                  className="bg-[#fbfbfb] text-sm text-[#2d2d2d] shadow-sm"
                >
                  <td className="rounded-l-2xl px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e8edf5] text-xs font-medium text-[#607086]">
                        {user.initials}
                      </div>
                      <span className="font-medium">{user.name}</span>
                    </div>
                  </td>

                  <td className="px-4 py-4 text-[#6e6e6e] underline underline-offset-2">
                    {user.email}
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex min-w-[84px] justify-center rounded-full px-4 py-1 text-xs font-medium ${user.planClass}`}
                    >
                      {user.subscription}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex items-center gap-6">
                      <span className={user.statusClass}>{user.status}</span>
                      <span className="text-[#6e6e6e]">{user.lastActive}</span>
                    </div>
                  </td>

                  <td className="rounded-r-2xl px-4 py-4">
                    <button className="rounded-full bg-[#FFF1F1] px-3 py-1 text-xs font-medium text-[#D94C4C]">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-[#555]">&lt; 15 more</p>

          <div className="flex items-center gap-2">
            <button className="flex h-8 w-8 items-center justify-center rounded-md border border-[#e1e1e1] bg-white text-[#777] shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
              ‹
            </button>
            <button className="flex h-8 w-8 items-center justify-center rounded-md border border-[#e1e1e1] bg-white text-[#777] shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
              ›
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
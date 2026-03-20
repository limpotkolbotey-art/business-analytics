export default function AdminAccountSettingsPage() {
  return (
    <>
      <section className="mb-8">
        <h1 className="text-4xl font-medium tracking-wide md:text-6xl">
          Account Settings
        </h1>
        <p className="mt-2 text-sm text-[#6b6b6b] md:text-base">
          Manage your personal admin account details.
        </p>
      </section>

      <section className="rounded-[34px] bg-white/80 p-5 shadow-[0_8px_20px_rgba(0,0,0,0.06)] md:p-6">
        <div className="space-y-4">
          <div className="rounded-[22px] border border-[#d8d8d8] bg-white/40 p-5 md:p-6">
            <h2 className="mb-5 text-2xl font-semibold">Profile Information</h2>

            <div className="grid grid-cols-1 gap-4 md:max-w-2xl md:grid-cols-2">
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium text-[#2b2b2b]">
                  Full Name
                </label>
                <input
                  type="text"
                  defaultValue="Admin"
                  className="h-11 w-full rounded-full bg-[#f1f1f1] px-4 text-sm outline-none"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium text-[#2b2b2b]">
                  Email Address
                </label>
                <input
                  type="email"
                  defaultValue="admin@syntrix.com"
                  className="h-11 w-full rounded-full bg-[#f1f1f1] px-4 text-sm outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#2b2b2b]">
                  Phone Number
                </label>
                <input
                  type="text"
                  defaultValue="+855 12 345 678"
                  className="h-11 w-full rounded-full bg-[#f1f1f1] px-4 text-sm outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#2b2b2b]">
                  Role
                </label>
                <input
                  type="text"
                  defaultValue="Administrator"
                  className="h-11 w-full rounded-full bg-[#f1f1f1] px-4 text-sm outline-none"
                />
              </div>
            </div>
          </div>

          <div className="rounded-[22px] border border-[#d8d8d8] bg-white/40 p-5 md:p-6">
            <h2 className="mb-5 text-2xl font-semibold">Password</h2>

            <div className="grid grid-cols-1 gap-4 md:max-w-2xl">
              <div>
                <label className="mb-2 block text-sm font-medium text-[#2b2b2b]">
                  Current Password
                </label>
                <input
                  type="password"
                  placeholder="Enter current password"
                  className="h-11 w-full rounded-full bg-[#f1f1f1] px-4 text-sm outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#2b2b2b]">
                  New Password
                </label>
                <input
                  type="password"
                  placeholder="Enter new password"
                  className="h-11 w-full rounded-full bg-[#f1f1f1] px-4 text-sm outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#2b2b2b]">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  placeholder="Confirm new password"
                  className="h-11 w-full rounded-full bg-[#f1f1f1] px-4 text-sm outline-none"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button className="rounded-full bg-[#f2d349] px-6 py-3 text-sm font-medium text-[#1f1f1f] transition hover:opacity-90 shadow-[0_8px_18px_rgba(0,0,0,0.08)]">
              Save Account Changes
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
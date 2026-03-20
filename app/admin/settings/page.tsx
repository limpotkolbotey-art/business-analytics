export default function AdminSettingsPage() {
  return (
    <>
      <section className="mb-8">
        <h1 className="text-4xl font-medium tracking-wide md:text-6xl">
          Settings
        </h1>
      </section>

      <section className="rounded-[34px] bg-white/80 p-5 shadow-[0_8px_20px_rgba(0,0,0,0.06)] md:p-6">
        <div className="space-y-4">
          <div className="rounded-[22px] border border-[#d8d8d8] bg-white/40 p-5 md:p-6">
            <h2 className="mb-5 text-2xl font-semibold">Platform Settings</h2>

            <div className="max-w-md space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-[#2b2b2b] md:text-base">
                  Platform Name
                </label>
                <input
                  type="text"
                  defaultValue="Syntrix"
                  className="h-11 w-full rounded-full bg-[#f1f1f1] px-4 text-sm outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#2b2b2b] md:text-base">
                  Language
                </label>
                <select className="h-11 w-full rounded-full bg-[#f1f1f1] px-4 text-sm outline-none">
                  <option>English</option>
                  <option>Khmer</option>
                  <option>French</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#2b2b2b] md:text-base">
                  Time Zone
                </label>
                <select className="h-11 w-full rounded-full bg-[#f1f1f1] px-4 text-sm outline-none">
                  <option>GMT +7</option>
                  <option>GMT +8</option>
                  <option>GMT +9</option>
                </select>
              </div>
            </div>
          </div>

          <div className="rounded-[22px] border border-[#d8d8d8] bg-white/40 p-5 md:p-6">
            <h2 className="mb-4 text-2xl font-semibold">Security</h2>

            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-medium text-[#2b2b2b] md:text-base">
                  Two-Factor Authentication
                </p>

                <button className="relative h-6 w-12 rounded-full bg-[#f2d349]">
                  <span className="absolute right-1 top-1 h-4 w-4 rounded-full bg-white" />
                </button>
              </div>

              <div className="border-t border-[#d8d8d8] pt-4">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-medium text-[#2b2b2b] md:text-base">
                    Session Timeout
                  </p>

                  <select className="h-10 rounded-full border border-[#d8d8d8] bg-white px-4 text-sm outline-none">
                    <option>30 minutes</option>
                    <option>1 hour</option>
                    <option>2 hours</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[22px] border border-[#d8d8d8] bg-white/40 p-5 md:p-6">
            <h2 className="mb-4 text-2xl font-semibold">Notifications</h2>

            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#2b2b2b] md:text-base">
                      Email Notifications
                    </p>
                    <p className="mt-1 text-xs text-[#6b6b6b] md:text-sm">
                      Receive email notifications for new activities
                    </p>
                  </div>

                  <button className="relative h-6 w-12 rounded-full bg-[#f2d349]">
                    <span className="absolute right-1 top-1 h-4 w-4 rounded-full bg-white" />
                  </button>
                </div>
              </div>

              <div className="border-t border-[#d8d8d8] pt-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#2b2b2b] md:text-base">
                      Admin Alerts
                    </p>
                    <p className="mt-1 text-xs text-[#6b6b6b] md:text-sm">
                      Receive important alerts and system updates
                    </p>
                  </div>

                  <button className="relative h-6 w-12 rounded-full bg-[#f2d349]">
                    <span className="absolute right-1 top-1 h-4 w-4 rounded-full bg-white" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button className="rounded-full bg-[#f2d349] px-6 py-3 text-sm font-medium text-[#1f1f1f] transition hover:opacity-90 shadow-[0_8px_18px_rgba(0,0,0,0.08)]">
              Save Changes
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
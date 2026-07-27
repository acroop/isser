export default function News() {
  return (
    <div className="rounded-3xl bg-card shadow-[var(--shadow-elevated)] ring-1 ring-border overflow-hidden">

      <div className="bg-brand-blue text-white px-5 py-4 font-bold text-lg">
        Notices
      </div>

      <div className="h-[280px] overflow-y-auto p-4 space-y-3">
        <div className="rounded-lg border p-3 hover:bg-muted transition cursor-pointer">
          Admission Open 2026
        </div>

        <div className="rounded-lg border p-3 hover:bg-muted transition cursor-pointer">
          Free Medical Camp
        </div>

        <div className="rounded-lg border p-3 hover:bg-muted transition cursor-pointer">
          New Membership Drive
        </div>
      </div>

      <div className="border-t">

        <button className="w-full flex justify-between px-5 py-4 font-semibold">
          Upcoming Events
          <span>+</span>
        </button>

      </div>

      <div className="border-t">

        <button className="w-full flex justify-between px-5 py-4 font-semibold">
          Latest News
          <span>+</span>
        </button>

      </div>

    </div>
  );
}
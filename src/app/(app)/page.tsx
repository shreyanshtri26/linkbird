export default function Page() {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {["Total Leads", "Active Campaigns", "Response Rate", "Converted"].map((kpi) => (
          <div key={kpi} className="rounded-lg border border-neutral-200 dark:border-neutral-800 p-4">
            <div className="text-sm text-neutral-500">{kpi}</div>
            <div className="text-2xl font-semibold mt-2">—</div>
          </div>
        ))}
      </div>
    );
  }
  
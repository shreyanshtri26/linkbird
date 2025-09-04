import CampaignsTable from "@/components/campaigns/CampaignsTable";

export default function CampaignsPage() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {["Total Campaigns", "Active", "Avg Response"].map((k) => (
          <div key={k} className="rounded-lg border border-neutral-200 dark:border-neutral-800 p-4">
            <div className="text-sm text-neutral-500">{k}</div>
            <div className="text-2xl font-semibold mt-2">—</div>
          </div>
        ))}
      </div>
      <CampaignsTable />
    </div>
  );
}

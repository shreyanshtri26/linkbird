"use client";
import LeadsTable from "@/components/leads/LeadsTable";
import LeadDetailSheet from "@/components/leads/LeadDetailSheet";
import { useFilterStore } from "@/store/filters";
import { useState } from "react";

export default function LeadsPage() {
  const { leads, setLeads, clearLeads } = useFilterStore();
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <input
          value={leads.q}
          onChange={(e) => setLeads({ q: e.target.value })}
          placeholder="Search leads…"
          className="px-3 py-2 rounded border w-72"
        />
        <div className="flex items-center gap-1">
          {["pending", "contacted", "responded", "converted"].map((s) => {
            const active = leads.status.includes(s);
            return (
              <button
                key={s}
                onClick={() =>
                  active
                    ? setLeads({ status: leads.status.filter((x) => x !== s) })
                    : setLeads({ status: [...leads.status, s] })
                }
                className={`px-2 py-1 rounded text-xs border ${active ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-black" : ""}`}
              >
                {s}
              </button>
            );
          })}
          {(leads.q || leads.status.length) ? (
            <button onClick={clearLeads} className="text-xs underline ml-2">
              Clear all
            </button>
          ) : null}
        </div>
      </div>

      <LeadsTable onOpen={(id) => setOpenId(id)} />
      <LeadDetailSheet id={openId} onClose={() => setOpenId(null)} />
    </div>
  );
}

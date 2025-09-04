"use client";
import { useFilterStore } from "@/store/filters";

interface Lead {
  id: string;
  name: string;
  email: string;
  status: 'pending' | 'contacted' | 'responded' | 'converted';
  campaign: string;
  lastContact: string;
}

interface LeadsTableProps {
  onOpen: (id: string) => void;
}

export default function LeadsTable({ onOpen }: LeadsTableProps) {
  const { leads } = useFilterStore();
  
  // Mock data - replace with actual data fetching
  const data: Lead[] = [];
  
  const filteredData = data.filter(
    (lead) =>
      (leads.q === '' ||
        lead.name.toLowerCase().includes(leads.q.toLowerCase()) ||
        lead.email.toLowerCase().includes(leads.q.toLowerCase())) &&
      (leads.status.length === 0 || leads.status.includes(lead.status))
  );

  return (
    <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-neutral-50 dark:bg-neutral-900">
            <tr>
              <th className="px-4 py-3 text-left font-medium">Name</th>
              <th className="px-4 py-3 text-left font-medium">Email</th>
              <th className="px-4 py-3 text-left font-medium">Status</th>
              <th className="px-4 py-3 text-left font-medium">Campaign</th>
              <th className="px-4 py-3 text-left font-medium">Last Contact</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
            {filteredData.length > 0 ? (
              filteredData.map((lead) => (
                <tr 
                  key={lead.id} 
                  className="hover:bg-neutral-50 dark:hover:bg-neutral-900 cursor-pointer"
                  onClick={() => onOpen(lead.id)}
                >
                  <td className="px-4 py-3">{lead.name}</td>
                  <td className="px-4 py-3 text-neutral-500">{lead.email}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      lead.status === 'converted' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                      lead.status === 'responded' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' :
                      lead.status === 'contacted' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                      'bg-neutral-100 text-neutral-800 dark:bg-neutral-800/30 dark:text-neutral-400'
                    }`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-neutral-500">{lead.campaign}</td>
                  <td className="px-4 py-3 text-neutral-500">{lead.lastContact}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-neutral-500">
                  No leads found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
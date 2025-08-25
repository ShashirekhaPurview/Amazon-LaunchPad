import React, { useEffect, useMemo, useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';

const ROWS_PER_PAGE = 10;

const rows = [
  { id: 'D0001', type: 'Camera',  location: 'Launchpad 1', ip: '192.168.1.1', condition: 'Good',    date: '2025-07-01 10:00:00', status: 'Active',   useCase: 'Surveillance' },
  { id: 'D0002', type: 'Camera',  location: 'Launchpad 2', ip: '192.168.1.2', condition: 'Good',    date: '2025-07-01 10:00:00', status: 'Active',   useCase: 'Security' },
  { id: 'D0003', type: 'Speaker', location: 'Queuepad 1',  ip: '192.168.1.3', condition: 'Warning', date: '2025-07-01 10:00:00', status: 'Inactive', useCase: 'PA System' },
  { id: 'D0004', type: 'Camera',  location: 'Queuepad 2',  ip: '192.168.1.4', condition: 'Warning', date: '2025-07-01 10:00:00', status: 'Inactive', useCase: 'Traffic Monitoring' },
  { id: 'D0005', type: 'Camera',  location: 'Bypass Area', ip: '192.168.1.5', condition: 'Error',   date: '2025-07-01 10:00:00', status: 'Inactive', useCase: 'Traffic Monitoring' },
  { id: 'D0006', type: 'Speaker', location: 'Launchpad 3', ip: '192.168.1.6', condition: 'Good',    date: '2025-07-01 10:00:00', status: 'Active',   useCase: 'PA System' },
  { id: 'D0007', type: 'Display', location: 'Queuepad 3',  ip: '192.168.1.7', condition: 'Good',    date: '2025-07-01 10:00:00', status: 'Active',   useCase: 'Information' },
  { id: 'D0008', type: 'Display', location: 'Warehouse 1', ip: '192.168.1.8', condition: 'Error',   date: '2025-07-01 10:00:00', status: 'Active',   useCase: 'Information' },
  { id: 'D0009', type: 'Camera',  location: 'Warehouse 2', ip: '192.168.1.9', condition: 'Good',    date: '2025-07-01 10:00:00', status: 'Inactive', useCase: 'Security' },
  { id: 'D0010', type: 'Display', location: 'Launchpad 4', ip: '192.168.1.10',condition: 'Warning', date: '2025-07-01 10:00:00', status: 'Active',   useCase: 'Information' },
];

const StatusPill = ({ value }) => {
  const active = value === 'Active';
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium
        ${active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}
    >
      {value}
    </span>
  );
};

const conditionColor = (cond) =>
  cond === 'Good' ? 'text-green-700' : cond === 'Warning' ? 'text-amber-600' : 'text-red-600';

function getPageList(curr, total) {
  const pages = [];
  for (let i = 1; i <= total; i++) pages.push(i);
  return pages;
}

const DevicesPage = () => {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All Status');
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const statusFilter = status === 'All Status' ? null : status;
    return rows.filter((r) => {
      const inSearch =
        !q ||
        r.id.toLowerCase().includes(q) ||
        r.type.toLowerCase().includes(q) ||
        r.location.toLowerCase().includes(q) ||
        r.ip.toLowerCase().includes(q) ||
        r.useCase.toLowerCase().includes(q);
      const inStatus = !statusFilter || r.status === statusFilter;
      return inSearch && inStatus;
    });
  }, [query, status]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ROWS_PER_PAGE));

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const pageRows = useMemo(() => {
    const start = (page - 1) * ROWS_PER_PAGE;
    return filtered.slice(start, start + ROWS_PER_PAGE);
  }, [filtered, page]);

  return (
    <div className="p-6">
      {/* Card */}
      <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
        {/* Controls */}
        <div className="p-4 md:p-5 border-b border-gray-200">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            {/* Search */}
            <div className="relative w-full md:max-w-sm">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                value={query}
                onChange={(e) => { setQuery(e.target.value); setPage(1); }}
                placeholder="Search Device"
                className="w-full rounded-full border border-gray-300 pl-9 pr-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-300"
              />
            </div>

            {/* Status Filter */}
            <div className="relative w-40">
              <button
                onClick={() => setOpen((o) => !o)}
                className="w-full flex items-center justify-between rounded-full border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
              >
                {status}
                <ChevronDown size={16} />
              </button>
              {open && (
                <div
                  className="absolute z-10 mt-1 w-full rounded-xl border border-gray-200 bg-white shadow-md"
                  onMouseLeave={() => setOpen(false)}
                >
                  {['All Status', 'Active', 'Inactive'].map((opt) => (
                    <button
                      key={opt}
                      onClick={() => { setStatus(opt); setPage(1); setOpen(false); }}
                      className={`block w-full text-left px-3 py-2 text-sm hover:bg-gray-50 ${
                        status === opt ? 'text-gray-900' : 'text-gray-700'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-blue-50/70 text-gray-700">
                <th className="text-left font-medium px-6 py-3">Device ID</th>
                <th className="text-left font-medium px-6 py-3">Device Type</th>
                <th className="text-left font-medium px-6 py-3">Location</th>
                <th className="text-left font-medium px-6 py-3">IP Address</th>
                <th className="text-left font-medium px-6 py-3">Condition</th>
                <th className="text-left font-medium px-6 py-3">Installation Date</th>
                <th className="text-left font-medium px-6 py-3">Status</th>
                <th className="text-left font-medium px-6 py-3">Use Case</th>
                <th className="text-left font-medium px-6 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {pageRows.map((r) => (
                <tr key={r.id} className="text-gray-800">
                  <td className="px-6 py-3 whitespace-nowrap">{r.id}</td>
                  <td className="px-6 py-3 whitespace-nowrap">{r.type}</td>
                  <td className="px-6 py-3 whitespace-nowrap">{r.location}</td>
                  <td className="px-6 py-3 whitespace-nowrap">{r.ip}</td>
                  <td className={`px-6 py-3 whitespace-nowrap ${conditionColor(r.condition)}`}>{r.condition}</td>
                  <td className="px-6 py-3 whitespace-nowrap">{r.date}</td>
                  <td className="px-6 py-3 whitespace-nowrap"><StatusPill value={r.status} /></td>
                  <td className="px-6 py-3 whitespace-nowrap">{r.useCase}</td>
                  <td className="px-6 py-3 whitespace-nowrap">
                    <button
                      onClick={() => console.log('Run diagnostics for', r.id)}
                      className="text-blue-600 hover:underline"
                    >
                      Run Diagnostics
                    </button>
                  </td>
                </tr>
              ))}

              {pageRows.length === 0 && (
                <tr>
                  <td className="px-6 py-10 text-center text-gray-500" colSpan={9}>
                    No devices match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination (single page in this setup) */}
        <div className="px-4 md:px-5 py-3 border-t border-gray-200">
          <div className="flex items-center justify-end gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              disabled={page === 1}
            >
              ← Previous
            </button>

            {getPageList(page, totalPages).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`h-8 w-8 rounded-lg text-sm ${
                  p === page
                    ? 'bg-gray-900 text-white'
                    : 'text-gray-700 hover:bg-gray-100 border border-gray-300'
                }`}
              >
                {p}
              </button>
            ))}

            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              disabled={page === totalPages}
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DevicesPage;
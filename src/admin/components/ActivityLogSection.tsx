import React, { useState, useEffect, useCallback } from 'react';
import { Search, Shield } from 'lucide-react';
import { adminFetch, formatDateTimeIST } from '../api';
import type { ActivityLogRecord } from '../types';

const CATEGORIES = [
  'ALL',
  'auth',
  'booking',
  'availability',
  'enquiry',
  'payment',
  'customer',
  'security',
  'settings',
  'reports',
];

function summarizeValue(val: any): string {
  if (val === null || val === undefined || val === '') return '—';
  if (typeof val === 'string' || typeof val === 'number') return String(val);
  try {
    return JSON.stringify(val);
  } catch {
    return String(val);
  }
}

export default function ActivityLogSection() {
  const [logs, setLogs] = useState<ActivityLogRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('ALL');
  const [searchQ, setSearchQ] = useState('');

  const loadLogs = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ limit: '150' });
      if (category !== 'ALL') params.set('category', category);
      if (searchQ.trim()) params.set('q', searchQ.trim());
      const data = await adminFetch<{ ok: boolean; logs: ActivityLogRecord[] }>(
        `/api/admin/activity-logs?${params.toString()}`
      );
      setLogs(data.logs || []);
    } finally {
      setLoading(false);
    }
  }, [category, searchQ]);

  useEffect(() => {
    loadLogs();
  }, [loadLogs]);

  return (
    <div className="space-y-4 text-[14px]">
      <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-[8px] p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative flex-1 min-w-[220px] max-w-[380px]">
            <Search className="size-4 text-[#737373] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQ}
              onChange={(e) => setSearchQ(e.target.value)}
              placeholder="Search action, affected record, or admin..."
              className="w-full pl-9 pr-3 py-2 border border-[#E5E5E5] focus:border-[#253775] rounded-[6px] bg-[#F5F5F5] text-[14px] outline-none"
            />
          </div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter activity category"
            className="border border-[#E5E5E5] focus:border-[#253775] rounded-[6px] px-3 py-2 text-[13px] bg-[#F5F5F5] outline-none"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c === 'ALL' ? 'All Categories' : c.toUpperCase()}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-1.5 text-[13px] text-[#737373]">
          <Shield className="size-4 text-[#253775]" />
          <span>Immutable Read-Only Audit Trail</span>
        </div>
      </div>

      <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-[8px] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead className="bg-[#F5F5F5] border-b border-[#E5E5E5] text-[12px] font-medium text-[#737373]">
              <tr>
                <th className="py-2.5 px-2.5 font-medium">Timestamp (IST)</th>
                <th className="py-2.5 px-2.5 font-medium">Admin</th>
                <th className="py-2.5 px-2.5 font-medium">Category</th>
                <th className="py-2.5 px-2.5 font-medium">Action</th>
                <th className="py-2.5 px-2.5 font-medium">Affected Record</th>
                <th className="py-2.5 px-2.5 font-medium">Previous</th>
                <th className="py-2.5 px-2.5 font-medium">New</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-[#737373]">
                    Loading audit logs...
                  </td>
                </tr>
              ) : logs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-[#737373]">
                    No audit records found.
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.logId} className="border-b border-[#E5E5E5] last:border-b-0 hover:bg-[#F5F5F5]">
                    <td className="py-2.5 px-2.5 text-[#737373] text-[12px] max-w-[115px]">
                      {formatDateTimeIST(log.timestamp)}
                    </td>
                    <td className="py-2.5 px-2.5 font-medium text-[#20242B]">
                      {log.adminUsername}
                    </td>
                    <td className="py-2.5 px-2.5 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded-[4px] bg-[#F5F5F5] border border-[#E5E5E5] text-[#253775] text-[11px] uppercase font-medium">
                        {log.category}
                      </span>
                    </td>
                    <td className="py-2.5 px-2.5 font-medium text-[#20242B] max-w-[160px]">{log.action}</td>
                    <td className="py-2.5 px-2.5 text-[#737373] max-w-[170px] truncate">{log.affectedRecord || '—'}</td>
                    <td className="py-2.5 px-2.5 max-w-[130px] truncate text-[#737373]" title={summarizeValue(log.previousValue)}>
                      {summarizeValue(log.previousValue)}
                    </td>
                    <td className="py-2.5 px-2.5 max-w-[140px] truncate text-[#20242B]" title={summarizeValue(log.newValue)}>
                      {summarizeValue(log.newValue)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

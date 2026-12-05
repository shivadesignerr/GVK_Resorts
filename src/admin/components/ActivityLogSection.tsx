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
    <div className="space-y-4">
      <div className="bg-white border border-[#d9dde3] rounded-[6px] p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative flex-1 min-w-[220px] max-w-[380px]">
            <Search className="size-4 text-[#626a76] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQ}
              onChange={(e) => setSearchQ(e.target.value)}
              placeholder="Search action, affected record, or admin..."
              className="w-full pl-9 pr-3 py-2 border border-[#d9dde3] focus:border-[#7c510a] rounded-[4px] bg-[#faf9f5] text-[13px] outline-none"
            />
          </div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter activity category"
            className="border border-[#d9dde3] rounded-[4px] px-3 py-2 text-[13px] bg-[#faf9f5]"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c === 'ALL' ? 'All Categories' : c.toUpperCase()}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-1.5 text-[12px] text-[#626a76]">
          <Shield className="size-3.5 text-[#7c510a]" />
          <span>Immutable Read-Only Audit Trail</span>
        </div>
      </div>

      <div className="bg-white border border-[#d9dde3] rounded-[6px] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[12.5px]">
            <thead className="bg-[#f7f5ef] border-b border-[#d9dde3] text-[11px] uppercase tracking-wider text-[#626a76]">
              <tr>
                <th className="py-3 px-3.5 font-semibold">Timestamp (IST)</th>
                <th className="py-3 px-3.5 font-semibold">Admin</th>
                <th className="py-3 px-3.5 font-semibold">Category</th>
                <th className="py-3 px-3.5 font-semibold">Action</th>
                <th className="py-3 px-3.5 font-semibold">Affected Record</th>
                <th className="py-3 px-3.5 font-semibold">Previous Value</th>
                <th className="py-3 px-3.5 font-semibold">New Value</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-[#626a76]">
                    Loading audit logs...
                  </td>
                </tr>
              ) : logs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-[#626a76]">
                    No audit records found.
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.logId} className="border-b border-[#f0ede6] hover:bg-[#faf9f5]">
                    <td className="py-2.5 px-3.5 whitespace-nowrap text-[#626a76]">
                      {formatDateTimeIST(log.timestamp)}
                    </td>
                    <td className="py-2.5 px-3.5 whitespace-nowrap font-medium text-[#20242b]">
                      {log.adminUsername}
                    </td>
                    <td className="py-2.5 px-3.5 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded bg-[#f7f5ef] border border-[#e8dfcb] text-[#7c510a] text-[10.5px] uppercase font-semibold">
                        {log.category}
                      </span>
                    </td>
                    <td className="py-2.5 px-3.5 font-medium text-[#20242b]">{log.action}</td>
                    <td className="py-2.5 px-3.5 text-[#4f5661]">{log.affectedRecord || '—'}</td>
                    <td className="py-2.5 px-3.5 max-w-[200px] truncate text-[#626a76]" title={summarizeValue(log.previousValue)}>
                      {summarizeValue(log.previousValue)}
                    </td>
                    <td className="py-2.5 px-3.5 max-w-[220px] truncate text-[#20242b]" title={summarizeValue(log.newValue)}>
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

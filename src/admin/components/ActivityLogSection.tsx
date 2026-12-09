import React, { useState, useEffect, useCallback } from 'react';
import { Search, Shield } from 'lucide-react';
import { adminFetch, formatDateTimeIST } from '../api';
import AdminSelect from './AdminSelect';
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

export default function ActivityLogSection({ refreshTrigger }: { refreshTrigger?: number }) {
  const [logs, setLogs] = useState<ActivityLogRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('ALL');
  const [searchQ, setSearchQ] = useState('');

  const loadLogs = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const params = new URLSearchParams({ limit: '150' });
      if (category !== 'ALL') params.set('category', category);
      if (searchQ.trim()) params.set('q', searchQ.trim());
      const data = await adminFetch<{ ok: boolean; logs: ActivityLogRecord[] }>(
        `/api/admin/activity-logs?${params.toString()}`
      );
      setLogs(data.logs || []);
    } finally {
      if (!silent) setLoading(false);
    }
  }, [category, searchQ]);

  useEffect(() => {
    loadLogs(false);
  }, [loadLogs]);

  useEffect(() => {
    if (refreshTrigger) {
      loadLogs(true);
    }
  }, [refreshTrigger, loadLogs]);

  return (
    <div className="space-y-4 text-[14px]">
      {/* Filter & Audit Status Bar */}
      <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-xl p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative flex-1 min-w-[220px] max-w-[380px]">
            <Search className="size-4 text-[#737373] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQ}
              onChange={(e) => setSearchQ(e.target.value)}
              placeholder="Search action, affected record, or admin..."
              className="w-full h-10 pl-10 pr-3 border border-[#E5E5E5] bg-[#FFFFFF] rounded-lg text-[13.5px] text-[#20242B] focus:border-[#253775] focus:ring-4 focus:ring-[#253775]/10 outline-none transition"
            />
          </div>
          <AdminSelect
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter activity category"
            wrapperClassName="sm:w-[190px]"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c === 'ALL' ? 'All Categories' : c.toUpperCase()}
              </option>
            ))}
          </AdminSelect>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#F5F5F5] border border-[#E5E5E5] text-[12.5px] font-medium text-[#737373]">
          <Shield className="size-3.5 text-[#253775]" />
          <span>Immutable Read-Only Audit Trail</span>
        </div>
      </div>

      {/* Audit Table */}
      <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-xl overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead className="bg-[#F5F5F5]/80 border-b border-[#E5E5E5] text-[11.5px] uppercase tracking-[0.04em] font-semibold text-[#737373]">
              <tr>
                <th className="py-3 px-2.5">Timestamp (IST)</th>
                <th className="py-3 px-2.5">Admin</th>
                <th className="py-3 px-2.5">Category</th>
                <th className="py-3 px-2.5">Action</th>
                <th className="py-3 px-2.5">Affected Record</th>
                <th className="py-3 px-2.5">Previous</th>
                <th className="py-3 px-2.5">New</th>
              </tr>
            </thead>
            <tbody>
              {loading && logs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-[#737373]">
                    Loading audit logs...
                  </td>
                </tr>
              ) : logs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-[#737373]">
                    No audit records found.
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr
                    key={log.logId}
                    className="border-b border-[#E5E5E5] last:border-b-0 hover:bg-[#F5F5F5]/65 transition-colors"
                  >
                    <td className="py-3 px-2.5 text-[#737373] text-[12px] max-w-[110px]">
                      {formatDateTimeIST(log.timestamp)}
                    </td>
                    <td className="py-3 px-2.5 font-semibold text-[#20242B]">
                      {log.adminUsername}
                    </td>
                    <td className="py-3 px-2.5 whitespace-nowrap">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#F5F5F5] border border-[#E5E5E5] text-[#253775] text-[11px] uppercase tracking-[0.03em] font-semibold">
                        {log.category}
                      </span>
                    </td>
                    <td className="py-3 px-2.5 font-medium text-[#20242B] max-w-[155px]">
                      {log.action}
                    </td>
                    <td className="py-3 px-2.5 text-[#737373] max-w-[160px] truncate">
                      {log.affectedRecord || '—'}
                    </td>
                    <td
                      className="py-3 px-2.5 max-w-[125px] truncate text-[#737373] font-mono text-[12px]"
                      title={summarizeValue(log.previousValue)}
                    >
                      {summarizeValue(log.previousValue)}
                    </td>
                    <td
                      className="py-3 px-2.5 max-w-[135px] truncate text-[#20242B] font-mono text-[12px]"
                      title={summarizeValue(log.newValue)}
                    >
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

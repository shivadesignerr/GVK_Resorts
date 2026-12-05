import React, { useState, useEffect, useCallback } from 'react';
import { Download, IndianRupee, BarChart3, Clock, MessageSquare } from 'lucide-react';
import { adminFetch, formatINR } from '../api';
import type { ReportsPayload } from '../types';

export default function ReportsSection() {
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [report, setReport] = useState<ReportsPayload | null>(null);
  const [loading, setLoading] = useState(true);

  const loadReports = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (fromDate) params.set('from', fromDate);
      if (toDate) params.set('to', toDate);
      const data = await adminFetch<ReportsPayload & { ok: boolean }>(
        `/api/admin/reports?${params.toString()}`
      );
      setReport(data);
    } finally {
      setLoading(false);
    }
  }, [fromDate, toDate]);

  useEffect(() => {
    loadReports();
  }, [loadReports]);

  const exportUrl = `/api/admin/reports/export?${new URLSearchParams({
    ...(fromDate ? { from: fromDate } : {}),
    ...(toDate ? { to: toDate } : {}),
  }).toString()}`;

  return (
    <div className="space-y-5">
      {/* Date Range Filters & CSV Export */}
      <div className="bg-white border border-[#d9dde3] rounded-[6px] p-4 flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-wrap items-end gap-3">
          <div>
            <label className="block text-[12px] text-[#626a76] mb-1">From Date</label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="border border-[#d9dde3] rounded-[4px] px-3 py-2 text-[13px] bg-[#faf9f5]"
            />
          </div>
          <div>
            <label className="block text-[12px] text-[#626a76] mb-1">To Date</label>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="border border-[#d9dde3] rounded-[4px] px-3 py-2 text-[13px] bg-[#faf9f5]"
            />
          </div>
          {(fromDate || toDate) && (
            <button
              type="button"
              onClick={() => {
                setFromDate('');
                setToDate('');
              }}
              className="px-3 py-2 text-[12.5px] text-[#7c510a] hover:underline cursor-pointer"
            >
              Reset Dates
            </button>
          )}
        </div>

        <a
          href={exportUrl}
          className="px-4 py-2 bg-[#182653] hover:bg-[#7c510a] text-white text-[13px] font-medium rounded-[4px] no-underline inline-flex items-center gap-2"
        >
          <Download className="size-4" />
          <span>Export Reports CSV</span>
        </a>
      </div>

      {loading && !report ? (
        <div className="py-12 text-center text-[#626a76] text-[14px]">Generating reports...</div>
      ) : report ? (
        <>
          {/* Financial KPIs computed strictly from recorded payment transactions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-[#d9dde3] rounded-[6px] p-4">
              <div className="flex items-center justify-between text-[12px] text-[#626a76]">
                <span>Net Recorded Revenue</span>
                <IndianRupee className="size-4 text-[#166534]" />
              </div>
              <p className="font-['Playfair_Display',Georgia,serif] text-[24px] font-semibold text-[#166534] mt-1">
                {formatINR(report.financials.netRevenue)}
              </p>
              <p className="text-[11px] text-[#626a76] mt-1">
                From {report.financials.transactionCount} recorded transaction(s)
              </p>
            </div>

            <div className="bg-white border border-[#d9dde3] rounded-[6px] p-4">
              <div className="flex items-center justify-between text-[12px] text-[#626a76]">
                <span>Pending Payment Balances</span>
                <Clock className="size-4 text-[#c2410c]" />
              </div>
              <p className="font-['Playfair_Display',Georgia,serif] text-[24px] font-semibold text-[#c2410c] mt-1">
                {formatINR(report.financials.pendingPaymentAmounts)}
              </p>
              <p className="text-[11px] text-[#626a76] mt-1">Remaining due on active bookings</p>
            </div>

            <div className="bg-white border border-[#d9dde3] rounded-[6px] p-4">
              <div className="flex items-center justify-between text-[12px] text-[#626a76]">
                <span>Confirmed vs Cancelled</span>
                <BarChart3 className="size-4 text-[#7c510a]" />
              </div>
              <p className="font-['Playfair_Display',Georgia,serif] text-[24px] font-semibold text-[#20242b] mt-1">
                {report.bookingStatusSummary.confirmed} / {report.bookingStatusSummary.cancelled}
              </p>
              <p className="text-[11px] text-[#626a76] mt-1">
                Total bookings in period: {report.bookingStatusSummary.total}
              </p>
            </div>

            <div className="bg-white border border-[#d9dde3] rounded-[6px] p-4">
              <div className="flex items-center justify-between text-[12px] text-[#626a76]">
                <span>Enquiry Volume</span>
                <MessageSquare className="size-4 text-[#182653]" />
              </div>
              <p className="font-['Playfair_Display',Georgia,serif] text-[24px] font-semibold text-[#182653] mt-1">
                {report.enquirySummary.total}
              </p>
              <p className="text-[11px] text-[#626a76] mt-1">
                Gross collected {formatINR(report.financials.grossCollected)} · Refunded{' '}
                {formatINR(report.financials.totalRefunded)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Bookings by Month */}
            <div className="bg-white border border-[#d9dde3] rounded-[6px] p-5">
              <h3 className="font-['Playfair_Display',Georgia,serif] text-[18px] text-[#20242b] mb-3">
                Total Bookings by Month
              </h3>
              <table className="w-full text-left border-collapse text-[13px]">
                <thead>
                  <tr className="border-b border-[#d9dde3] text-[11.5px] uppercase text-[#626a76]">
                    <th className="py-2 font-medium">Month</th>
                    <th className="py-2 font-medium">Total</th>
                    <th className="py-2 font-medium">Confirmed</th>
                    <th className="py-2 font-medium">Cancelled</th>
                  </tr>
                </thead>
                <tbody>
                  {report.bookingsByMonth.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-6 text-center text-[#626a76]">
                        No data in selected date range.
                      </td>
                    </tr>
                  ) : (
                    report.bookingsByMonth.map((m) => (
                      <tr key={m.month} className="border-b border-[#f0ede6]">
                        <td className="py-2.5 font-medium">{m.month}</td>
                        <td className="py-2.5">{m.total}</td>
                        <td className="py-2.5 text-[#166534] font-medium">{m.confirmed}</td>
                        <td className="py-2.5 text-[#b91c1c] font-medium">{m.cancelled}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Bookings by Experience Type */}
            <div className="bg-white border border-[#d9dde3] rounded-[6px] p-5">
              <h3 className="font-['Playfair_Display',Georgia,serif] text-[18px] text-[#20242b] mb-3">
                Bookings & Recorded Revenue by Experience
              </h3>
              <table className="w-full text-left border-collapse text-[13px]">
                <thead>
                  <tr className="border-b border-[#d9dde3] text-[11.5px] uppercase text-[#626a76]">
                    <th className="py-2 font-medium">Experience</th>
                    <th className="py-2 font-medium">Bookings</th>
                    <th className="py-2 font-medium text-right">Recorded Revenue</th>
                  </tr>
                </thead>
                <tbody>
                  {report.bookingsByExperience.map((e) => (
                    <tr key={e.experience} className="border-b border-[#f0ede6]">
                      <td className="py-2.5 font-medium text-[#20242b]">{e.experience}</td>
                      <td className="py-2.5">{e.count}</td>
                      <td className="py-2.5 text-right font-semibold text-[#166534]">
                        {formatINR(e.revenue)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Enquiry Status Distribution */}
          <div className="bg-white border border-[#d9dde3] rounded-[6px] p-5">
            <h3 className="font-['Playfair_Display',Georgia,serif] text-[18px] text-[#20242b] mb-3">
              Enquiry Status Distribution
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {report.enquirySummary.byStatus.map((item) => (
                <div
                  key={item.status}
                  className="p-3 rounded-[4px] border border-[#e8e4db] bg-[#faf9f5] text-center"
                >
                  <div className="text-[12px] text-[#626a76]">{item.status}</div>
                  <div className="font-['Playfair_Display',Georgia,serif] text-[22px] font-semibold text-[#20242b] mt-1">
                    {item.count}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}

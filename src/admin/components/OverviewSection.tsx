import React from 'react';
import {
  CalendarCheck,
  CalendarClock,
  CheckCircle2,
  Clock,
  XCircle,
  Ban,
  MessageSquareDot,
  Users,
  ArrowRight,
  Activity,
} from 'lucide-react';
import type { OverviewPayload } from '../types';
import { formatDateTimeIST, formatINR, formatShortDate } from '../api';

interface OverviewSectionProps {
  data: OverviewPayload | null;
  loading: boolean;
  onNavigate: (tab: string) => void;
}

const statusPillClass: Record<string, string> = {
  Confirmed: 'bg-[#dcfce7] text-[#166534] border-[#bbf7d0]',
  Pending: 'bg-[#ffedd5] text-[#c2410c] border-[#fed7aa]',
  Cancelled: 'bg-[#fee2e2] text-[#b91c1c] border-[#fecaca]',
  Completed: 'bg-[#e0e7ff] text-[#1e3a8a] border-[#c7d2fe]',
  New: 'bg-[#fef3c7] text-[#92400e] border-[#fde68a]',
  Contacted: 'bg-[#dbeafe] text-[#1e40af] border-[#bfdbfe]',
  'In Progress': 'bg-[#ede9fe] text-[#5b21b6] border-[#ddd6fe]',
  Resolved: 'bg-[#dcfce7] text-[#166534] border-[#bbf7d0]',
  Closed: 'bg-[#f3f4f6] text-[#4b5563] border-[#e5e7eb]',
};

export default function OverviewSection({ data, loading, onNavigate }: OverviewSectionProps) {
  if (loading && !data) {
    return (
      <div className="py-16 text-center text-[#626a76] text-[14px]">
        Loading live resort metrics from database...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="py-12 text-center text-[#b91c1c] text-[14px]">
        Unable to load dashboard overview.
      </div>
    );
  }

  const kpis = [
    { label: 'Total Bookings', value: data.stats.totalBookings, icon: CalendarCheck, tab: 'bookings', tone: 'text-[#20242b]' },
    { label: 'Upcoming Bookings', value: data.stats.upcomingBookings, icon: CalendarClock, tab: 'bookings', tone: 'text-[#7c510a]' },
    { label: 'Confirmed Bookings', value: data.stats.confirmedBookings, icon: CheckCircle2, tab: 'bookings', tone: 'text-[#166534]' },
    { label: 'Pending Bookings', value: data.stats.pendingBookings, icon: Clock, tab: 'bookings', tone: 'text-[#c2410c]' },
    { label: 'Cancelled Bookings', value: data.stats.cancelledBookings, icon: XCircle, tab: 'bookings', tone: 'text-[#b91c1c]' },
    { label: 'Unavailable Dates', value: data.stats.unavailableDates, icon: Ban, tab: 'availability', tone: 'text-[#b91c1c]' },
    { label: 'New Enquiries', value: data.stats.newEnquiries, icon: MessageSquareDot, tab: 'enquiries', tone: 'text-[#7c510a]' },
    { label: 'Total Customers', value: data.stats.totalCustomers, icon: Users, tab: 'customers', tone: 'text-[#182653]' },
  ];

  const maxChartTotal = Math.max(1, ...data.bookingChart.map((c) => c.total));

  return (
    <div className="space-y-6">
      {/* 8 Real KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {kpis.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => onNavigate(item.tab)}
              className="bg-white border border-[#d9dde3] hover:border-[#7c510a] rounded-[6px] p-4 text-left transition-colors cursor-pointer flex flex-col justify-between gap-2"
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <span className="text-[12px] text-[#626a76] font-medium">{item.label}</span>
                <Icon className="size-4 text-[#7c510a] shrink-0" />
              </div>
              <p className={`font-['Playfair_Display',Georgia,serif] text-[26px] leading-none font-semibold ${item.tone}`}>
                {item.value}
              </p>
            </button>
          );
        })}
      </div>

      {/* Booking Overview Chart + Next 14 Days Availability Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-white border border-[#d9dde3] rounded-[6px] p-5">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="font-['Playfair_Display',Georgia,serif] text-[18px] text-[#20242b] font-medium">
                Booking Overview by Month
              </h2>
              <p className="text-[12.5px] text-[#626a76]">
                Actual database reservations grouped by stay month
              </p>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-[#4f5661]">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-[2px] bg-[#166534]" /> Confirmed
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-[2px] bg-[#c2410c]" /> Pending
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-[2px] bg-[#b91c1c]" /> Cancelled
              </span>
            </div>
          </div>

          {data.bookingChart.length === 0 ? (
            <p className="text-[13px] text-[#626a76] py-10 text-center">
              No booking records available yet.
            </p>
          ) : (
            <div className="flex items-end gap-3 sm:gap-4 h-[190px] pt-4 pb-1 overflow-x-auto">
              {data.bookingChart.map((bar) => {
                const confirmedH = Math.round((bar.confirmed / maxChartTotal) * 130);
                const pendingH = Math.round((bar.pending / maxChartTotal) * 130);
                const cancelledH = Math.round((bar.cancelled / maxChartTotal) * 130);
                return (
                  <div key={bar.month} className="flex-1 min-w-[54px] flex flex-col items-center gap-1.5">
                    <span className="text-[11px] font-semibold text-[#20242b]">{bar.total}</span>
                    <div className="w-8 sm:w-10 flex flex-col-reverse items-stretch justify-start bg-[#f7f5ef] rounded-[3px] overflow-hidden min-h-[8px] border border-[#e8e4db]">
                      {bar.confirmed > 0 && (
                        <div style={{ height: `${Math.max(4, confirmedH)}px` }} className="bg-[#166534]" />
                      )}
                      {bar.pending > 0 && (
                        <div style={{ height: `${Math.max(4, pendingH)}px` }} className="bg-[#c2410c]" />
                      )}
                      {bar.cancelled > 0 && (
                        <div style={{ height: `${Math.max(4, cancelledH)}px` }} className="bg-[#b91c1c]" />
                      )}
                    </div>
                    <span className="text-[11px] text-[#626a76] whitespace-nowrap">{bar.month}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Availability Summary (Next 14 Days) */}
        <div className="lg:col-span-5 bg-white border border-[#d9dde3] rounded-[6px] p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <div>
                <h2 className="font-['Playfair_Display',Georgia,serif] text-[18px] text-[#20242b] font-medium">
                  Next 14 Days Availability
                </h2>
                <p className="text-[12.5px] text-[#626a76]">
                  Full-resort live calendar status (IST)
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('availability')}
                className="text-[12px] text-[#7c510a] hover:underline font-medium flex items-center gap-1 cursor-pointer shrink-0"
              >
                <span>Manage</span>
                <ArrowRight className="size-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1.5 mt-3">
              {data.availabilitySummary.map((day) => {
                const dayNum = day.date.slice(8, 10);
                const bgClass =
                  day.state === 'booked'
                    ? 'bg-[#fee2e2] text-[#b91c1c] border-[#fecaca]'
                    : day.state === 'blocked'
                    ? 'bg-[#ffedd5] text-[#c2410c] border-[#fed7aa]'
                    : day.state === 'pending'
                    ? 'bg-[#fef3c7] text-[#92400e] border-[#fde68a]'
                    : 'bg-[#dcfce7] text-[#166534] border-[#bbf7d0]';

                return (
                  <button
                    key={day.date}
                    type="button"
                    onClick={() => onNavigate('availability')}
                    title={`${day.date}: ${day.state.toUpperCase()}${day.reason ? ` (${day.reason})` : ''}`}
                    className={`p-2 rounded-[4px] border text-center cursor-pointer transition-opacity hover:opacity-85 ${bgClass}`}
                  >
                    <div className="text-[10px] opacity-80">{day.date.slice(5, 7)}/{dayNum}</div>
                    <div className="text-[11px] font-semibold uppercase mt-0.5">
                      {day.state === 'available' ? 'Open' : day.state === 'blocked' ? 'Blk' : 'Bkd'}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-4 mt-4 border-t border-[#e8e4db] text-[11px] text-[#4f5661]">
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#166534]" /> Available
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#b91c1c]" /> Booked
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#c2410c]" /> Blocked
            </span>
          </div>
        </div>
      </div>

      {/* Recent Bookings & Latest Enquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Recent Bookings */}
        <div className="lg:col-span-7 bg-white border border-[#d9dde3] rounded-[6px] p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-['Playfair_Display',Georgia,serif] text-[18px] text-[#20242b] font-medium">
              Recent Bookings
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('bookings')}
              className="text-[12px] text-[#7c510a] hover:underline font-medium flex items-center gap-1 cursor-pointer"
            >
              <span>All Bookings</span>
              <ArrowRight className="size-3.5" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[13px]">
              <thead>
                <tr className="border-b border-[#d9dde3] text-[11.5px] uppercase text-[#626a76]">
                  <th className="py-2 pr-3 font-medium">Ref</th>
                  <th className="py-2 pr-3 font-medium">Guest</th>
                  <th className="py-2 pr-3 font-medium">Date</th>
                  <th className="py-2 pr-3 font-medium">Amount</th>
                  <th className="py-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {data.recentBookings.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-[#626a76]">
                      No bookings found.
                    </td>
                  </tr>
                ) : (
                  data.recentBookings.map((b) => (
                    <tr key={b.bookingRef} className="border-b border-[#f0ede6] last:border-b-0">
                      <td className="py-2.5 pr-3 font-mono text-[12px] font-semibold text-[#7c510a]">
                        {b.bookingRef}
                      </td>
                      <td className="py-2.5 pr-3">
                        <div className="font-medium text-[#20242b]">{b.guestName}</div>
                        <div className="text-[11.5px] text-[#626a76]">{b.experienceTitle}</div>
                      </td>
                      <td className="py-2.5 pr-3 whitespace-nowrap text-[#4f5661]">
                        {formatShortDate(b.date)}
                      </td>
                      <td className="py-2.5 pr-3 whitespace-nowrap font-medium text-[#20242b]">
                        {formatINR(b.amountPaid)}
                      </td>
                      <td className="py-2.5">
                        <span
                          className={`inline-block px-2 py-0.5 text-[11px] font-medium rounded-full border ${
                            statusPillClass[b.bookingStatus] || 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {b.bookingStatus}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Latest Enquiries */}
        <div className="lg:col-span-5 bg-white border border-[#d9dde3] rounded-[6px] p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-['Playfair_Display',Georgia,serif] text-[18px] text-[#20242b] font-medium">
              Latest Enquiries
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('enquiries')}
              className="text-[12px] text-[#7c510a] hover:underline font-medium flex items-center gap-1 cursor-pointer"
            >
              <span>Manage Enquiries</span>
              <ArrowRight className="size-3.5" />
            </button>
          </div>
          <div className="space-y-3">
            {data.latestEnquiries.length === 0 ? (
              <p className="text-[13px] text-[#626a76] py-6 text-center">No enquiries yet.</p>
            ) : (
              data.latestEnquiries.slice(0, 5).map((enq) => (
                <div
                  key={enq._id}
                  className="p-3 rounded-[4px] border border-[#e8e4db] bg-[#faf9f5] flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-[13.5px] text-[#20242b] truncate">
                        {enq.fullName}
                      </span>
                      <span className="text-[11px] text-[#626a76]">{enq.phone}</span>
                    </div>
                    <p className="text-[12.5px] text-[#4f5661] line-clamp-1 mt-0.5">{enq.message}</p>
                    <p className="text-[11px] text-[#626a76] mt-1">{formatDateTimeIST(enq.createdAt)}</p>
                  </div>
                  <span
                    className={`shrink-0 px-2 py-0.5 text-[11px] font-medium rounded-full border ${
                      statusPillClass[enq.status] || 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {enq.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Upcoming Reservations & Recent Admin Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 bg-white border border-[#d9dde3] rounded-[6px] p-5">
          <h2 className="font-['Playfair_Display',Georgia,serif] text-[18px] text-[#20242b] font-medium mb-3">
            Upcoming Reservations
          </h2>
          {data.upcomingReservations.length === 0 ? (
            <p className="text-[13px] text-[#626a76] py-6 text-center">
              No upcoming reservations scheduled.
            </p>
          ) : (
            <div className="space-y-2.5">
              {data.upcomingReservations.map((b) => (
                <div
                  key={b.bookingRef}
                  className="p-3 rounded-[4px] border border-[#e8e4db] flex items-center justify-between gap-3 text-[13px]"
                >
                  <div>
                    <div className="font-medium text-[#20242b]">
                      {b.guestName} · <span className="text-[#7c510a] font-mono text-[12px]">{b.bookingRef}</span>
                    </div>
                    <div className="text-[12px] text-[#4f5661]">
                      {formatShortDate(b.date)} {b.daysCount > 1 ? `(${b.daysCount} Days)` : ''} · {b.experienceTitle} · {b.guestCount} Guests
                    </div>
                  </div>
                  <span
                    className={`px-2 py-0.5 text-[11px] font-medium rounded-full border shrink-0 ${
                      statusPillClass[b.bookingStatus] || ''
                    }`}
                  >
                    {b.bookingStatus}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-6 bg-white border border-[#d9dde3] rounded-[6px] p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-['Playfair_Display',Georgia,serif] text-[18px] text-[#20242b] font-medium flex items-center gap-2">
              <Activity className="size-4 text-[#7c510a]" />
              <span>Recent Administrative Activity</span>
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('activity')}
              className="text-[12px] text-[#7c510a] hover:underline font-medium cursor-pointer"
            >
              Full Log →
            </button>
          </div>
          <div className="space-y-2.5 max-h-[290px] overflow-y-auto pr-1">
            {data.recentActivity.length === 0 ? (
              <p className="text-[13px] text-[#626a76] py-6 text-center">No recent activity.</p>
            ) : (
              data.recentActivity.map((log) => (
                <div
                  key={log.logId}
                  className="py-2 border-b border-[#f0ede6] last:border-b-0 flex items-start justify-between gap-3 text-[12.5px]"
                >
                  <div className="min-w-0">
                    <span className="font-medium text-[#20242b]">{log.action}</span>
                    {log.affectedRecord && (
                      <span className="text-[#4f5661]"> — {log.affectedRecord}</span>
                    )}
                    <div className="text-[11px] text-[#626a76] mt-0.5">
                      by <span className="font-medium">{log.adminUsername}</span>
                    </div>
                  </div>
                  <span className="text-[11px] text-[#626a76] whitespace-nowrap shrink-0">
                    {formatDateTimeIST(log.timestamp)}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

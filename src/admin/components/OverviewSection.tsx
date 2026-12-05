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
  Confirmed: 'bg-[#FFFFFF] text-[#16A34A] border-[#16A34A]/40',
  Pending: 'bg-[#FFFFFF] text-[#D97706] border-[#D97706]/40',
  Cancelled: 'bg-[#FFFFFF] text-[#FF0008] border-[#FF0008]/40',
  Completed: 'bg-[#FFFFFF] text-[#253775] border-[#253775]/40',
  New: 'bg-[#FFFFFF] text-[#D97706] border-[#D97706]/40',
  Contacted: 'bg-[#FFFFFF] text-[#253775] border-[#253775]/40',
  'In Progress': 'bg-[#FFFFFF] text-[#253775] border-[#253775]/40',
  Resolved: 'bg-[#FFFFFF] text-[#16A34A] border-[#16A34A]/40',
  Closed: 'bg-[#F5F5F5] text-[#737373] border-[#E5E5E5]',
};

export default function OverviewSection({ data, loading, onNavigate }: OverviewSectionProps) {
  if (loading && !data) {
    return (
      <div className="py-16 text-center text-[#737373] text-[14px]">
        Loading live resort metrics from database...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="py-12 text-center text-[#FF0008] text-[14px] font-medium">
        Unable to load dashboard overview.
      </div>
    );
  }

  const kpis = [
    { label: 'Total Bookings', value: data.stats.totalBookings, icon: CalendarCheck, tab: 'bookings', tone: 'text-[#20242B]', iconColor: 'text-[#253775]' },
    { label: 'Upcoming Bookings', value: data.stats.upcomingBookings, icon: CalendarClock, tab: 'bookings', tone: 'text-[#253775]', iconColor: 'text-[#253775]' },
    { label: 'Confirmed Bookings', value: data.stats.confirmedBookings, icon: CheckCircle2, tab: 'bookings', tone: 'text-[#16A34A]', iconColor: 'text-[#16A34A]' },
    { label: 'Pending Bookings', value: data.stats.pendingBookings, icon: Clock, tab: 'bookings', tone: 'text-[#D97706]', iconColor: 'text-[#D97706]' },
    { label: 'Cancelled Bookings', value: data.stats.cancelledBookings, icon: XCircle, tab: 'bookings', tone: 'text-[#FF0008]', iconColor: 'text-[#FF0008]' },
    { label: 'Unavailable Dates', value: data.stats.unavailableDates, icon: Ban, tab: 'availability', tone: 'text-[#FF0008]', iconColor: 'text-[#FF0008]' },
    { label: 'New Enquiries', value: data.stats.newEnquiries, icon: MessageSquareDot, tab: 'enquiries', tone: 'text-[#D97706]', iconColor: 'text-[#D97706]' },
    { label: 'Total Customers', value: data.stats.totalCustomers, icon: Users, tab: 'customers', tone: 'text-[#20242B]', iconColor: 'text-[#253775]' },
  ];

  const maxChartTotal = Math.max(1, ...data.bookingChart.map((c) => c.total));

  return (
    <div className="space-y-6 text-[14px]">
      {/* 8 Minimal White KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {kpis.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => onNavigate(item.tab)}
              className="bg-[#FFFFFF] border border-[#E5E5E5] hover:border-[#253775] rounded-[8px] p-4 text-left transition-colors cursor-pointer flex flex-col justify-between gap-2"
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <span className="text-[13px] font-medium text-[#737373]">{item.label}</span>
                <Icon className={`size-4 shrink-0 ${item.iconColor}`} />
              </div>
              <p className={`text-[26px] leading-none font-semibold ${item.tone}`}>
                {item.value}
              </p>
            </button>
          );
        })}
      </div>

      {/* Booking Overview Chart + Next 14 Days Availability Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E5E5E5] rounded-[8px] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-[18px] font-semibold text-[#20242B]">
                Booking Overview by Month
              </h2>
              <p className="text-[13px] text-[#737373]">
                Database reservations grouped by stay month
              </p>
            </div>
            <div className="flex items-center gap-3 text-[12px] text-[#737373]">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-[2px] bg-[#253775]" /> Confirmed
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-[2px] bg-[#D97706]" /> Pending
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-[2px] bg-[#FF0008]" /> Cancelled
              </span>
            </div>
          </div>

          {data.bookingChart.length === 0 ? (
            <p className="text-[14px] text-[#737373] py-10 text-center">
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
                    <span className="text-[12px] font-semibold text-[#20242B]">{bar.total}</span>
                    <div className="w-8 sm:w-10 flex flex-col-reverse items-stretch justify-start bg-[#F5F5F5] rounded-[4px] overflow-hidden min-h-[8px] border border-[#E5E5E5]">
                      {bar.confirmed > 0 && (
                        <div style={{ height: `${Math.max(4, confirmedH)}px` }} className="bg-[#253775]" />
                      )}
                      {bar.pending > 0 && (
                        <div style={{ height: `${Math.max(4, pendingH)}px` }} className="bg-[#D97706]" />
                      )}
                      {bar.cancelled > 0 && (
                        <div style={{ height: `${Math.max(4, cancelledH)}px` }} className="bg-[#FF0008]" />
                      )}
                    </div>
                    <span className="text-[12px] text-[#737373] whitespace-nowrap">{bar.month}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Availability Summary (Next 14 Days) */}
        <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E5E5E5] rounded-[8px] p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <div>
                <h2 className="text-[18px] font-semibold text-[#20242B]">
                  Next 14 Days Availability
                </h2>
                <p className="text-[13px] text-[#737373]">
                  Live full-resort calendar status (IST)
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('availability')}
                className="text-[13px] text-[#253775] hover:underline font-medium flex items-center gap-1 cursor-pointer shrink-0"
              >
                <span>Manage</span>
                <ArrowRight className="size-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1.5 mt-3">
              {data.availabilitySummary.map((day) => {
                const dayNum = day.date.slice(8, 10);
                const stateStyle =
                  day.state === 'booked'
                    ? 'border-[#253775]/45 text-[#253775] bg-[#FFFFFF]'
                    : day.state === 'blocked'
                    ? 'border-[#FF0008]/45 text-[#FF0008] bg-[#FFFFFF]'
                    : day.state === 'pending'
                    ? 'border-[#D97706]/45 text-[#D97706] bg-[#FFFFFF]'
                    : 'border-[#16A34A]/45 text-[#16A34A] bg-[#FFFFFF]';

                const shortLabel =
                  day.state === 'available'
                    ? 'Avail'
                    : day.state === 'blocked'
                    ? 'Blocked'
                    : day.state === 'pending'
                    ? 'Pending'
                    : 'Booked';

                return (
                  <button
                    key={day.date}
                    type="button"
                    onClick={() => onNavigate('availability')}
                    title={`${day.date}: ${day.state.toUpperCase()}${day.reason ? ` (${day.reason})` : ''}`}
                    className={`p-2 rounded-[6px] border text-center cursor-pointer transition-colors hover:bg-[#F5F5F5] ${stateStyle}`}
                  >
                    <div className="text-[11px] text-[#737373]">{day.date.slice(5, 7)}/{dayNum}</div>
                    <div className="text-[10.5px] font-semibold mt-0.5">{shortLabel}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-4 mt-4 border-t border-[#E5E5E5] text-[12px] text-[#737373]">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A]" /> Available
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#253775]" /> Booked
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF0008]" /> Blocked
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D97706]" /> Pending
            </span>
          </div>
        </div>
      </div>

      {/* Recent Bookings & Latest Enquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E5E5E5] rounded-[8px] p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[18px] font-semibold text-[#20242B]">
              Recent Bookings
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('bookings')}
              className="text-[13px] text-[#253775] hover:underline font-medium flex items-center gap-1 cursor-pointer"
            >
              <span>All Bookings</span>
              <ArrowRight className="size-3.5" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[13px]">
              <thead>
                <tr className="border-b border-[#E5E5E5] text-[12px] text-[#737373]">
                  <th className="py-2.5 pr-3 font-medium">Booking ID</th>
                  <th className="py-2.5 pr-3 font-medium">Guest</th>
                  <th className="py-2.5 pr-3 font-medium">Date</th>
                  <th className="py-2.5 pr-3 font-medium">Paid</th>
                  <th className="py-2.5 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {data.recentBookings.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-[#737373]">
                      No bookings found.
                    </td>
                  </tr>
                ) : (
                  data.recentBookings.map((b) => (
                    <tr key={b.bookingRef} className="border-b border-[#E5E5E5] last:border-b-0 hover:bg-[#F5F5F5]">
                      <td className="py-2.5 pr-3 font-mono text-[12.5px] font-semibold text-[#253775]">
                        {b.bookingRef}
                      </td>
                      <td className="py-2.5 pr-3">
                        <div className="font-medium text-[#20242B]">{b.guestName}</div>
                        <div className="text-[12px] text-[#737373]">{b.experienceTitle}</div>
                      </td>
                      <td className="py-2.5 pr-3 whitespace-nowrap text-[#20242B]">
                        {formatShortDate(b.date)}
                      </td>
                      <td className="py-2.5 pr-3 whitespace-nowrap font-medium text-[#20242B]">
                        {formatINR(b.amountPaid)}
                      </td>
                      <td className="py-2.5">
                        <span
                          className={`inline-block px-2.5 py-0.5 text-[12px] font-medium rounded-full border ${
                            statusPillClass[b.bookingStatus] || 'bg-[#F5F5F5] text-[#737373] border-[#E5E5E5]'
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
        <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E5E5E5] rounded-[8px] p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[18px] font-semibold text-[#20242B]">
              Latest Enquiries
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('enquiries')}
              className="text-[13px] text-[#253775] hover:underline font-medium flex items-center gap-1 cursor-pointer"
            >
              <span>Manage Enquiries</span>
              <ArrowRight className="size-3.5" />
            </button>
          </div>
          <div className="space-y-2.5">
            {data.latestEnquiries.length === 0 ? (
              <p className="text-[14px] text-[#737373] py-6 text-center">No enquiries yet.</p>
            ) : (
              data.latestEnquiries.slice(0, 5).map((enq) => (
                <div
                  key={enq._id}
                  className="p-3 rounded-[6px] border border-[#E5E5E5] bg-[#FFFFFF] hover:bg-[#F5F5F5] transition-colors flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-[14px] text-[#20242B] truncate">
                        {enq.fullName}
                      </span>
                      <span className="text-[12px] text-[#737373]">{enq.phone}</span>
                    </div>
                    <p className="text-[13px] text-[#737373] line-clamp-1 mt-0.5">{enq.message}</p>
                    <p className="text-[11.5px] text-[#737373] mt-1">{formatDateTimeIST(enq.createdAt)}</p>
                  </div>
                  <span
                    className={`shrink-0 px-2.5 py-0.5 text-[12px] font-medium rounded-full border ${
                      statusPillClass[enq.status] || 'bg-[#F5F5F5] text-[#737373] border-[#E5E5E5]'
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
        <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#E5E5E5] rounded-[8px] p-5">
          <h2 className="text-[18px] font-semibold text-[#20242B] mb-3">
            Upcoming Reservations
          </h2>
          {data.upcomingReservations.length === 0 ? (
            <p className="text-[14px] text-[#737373] py-6 text-center">
              No upcoming reservations scheduled.
            </p>
          ) : (
            <div className="space-y-2.5">
              {data.upcomingReservations.map((b) => (
                <div
                  key={b.bookingRef}
                  className="p-3 rounded-[6px] border border-[#E5E5E5] flex items-center justify-between gap-3 text-[13.5px]"
                >
                  <div>
                    <div className="font-medium text-[#20242B]">
                      {b.guestName} · <span className="text-[#253775] font-mono text-[12.5px]">{b.bookingRef}</span>
                    </div>
                    <div className="text-[12.5px] text-[#737373]">
                      {formatShortDate(b.date)} {b.daysCount > 1 ? `(${b.daysCount} Days)` : ''} · {b.experienceTitle} · {b.guestCount} Guests
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 text-[12px] font-medium rounded-full border shrink-0 ${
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

        <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#E5E5E5] rounded-[8px] p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[18px] font-semibold text-[#20242B] flex items-center gap-2">
              <Activity className="size-4 text-[#253775]" />
              <span>Recent Administrative Activity</span>
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('activity')}
              className="text-[13px] text-[#253775] hover:underline font-medium cursor-pointer"
            >
              Full Log →
            </button>
          </div>
          <div className="space-y-2 max-h-[290px] overflow-y-auto pr-1">
            {data.recentActivity.length === 0 ? (
              <p className="text-[14px] text-[#737373] py-6 text-center">No recent activity.</p>
            ) : (
              data.recentActivity.map((log) => (
                <div
                  key={log.logId}
                  className="py-2 border-b border-[#E5E5E5] last:border-b-0 flex items-start justify-between gap-3 text-[13px]"
                >
                  <div className="min-w-0">
                    <span className="font-medium text-[#20242B]">{log.action}</span>
                    {log.affectedRecord && (
                      <span className="text-[#737373]"> — {log.affectedRecord}</span>
                    )}
                    <div className="text-[12px] text-[#737373] mt-0.5">
                      by <span className="font-medium text-[#20242B]">{log.adminUsername}</span>
                    </div>
                  </div>
                  <span className="text-[12px] text-[#737373] whitespace-nowrap shrink-0">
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

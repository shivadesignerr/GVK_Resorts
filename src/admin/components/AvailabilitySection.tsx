import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Ban,
  CheckCircle2,
  Eye,
  Layers,
  AlertCircle,
} from 'lucide-react';
import { adminFetch, formatDateTimeIST, formatINR, formatShortDate } from '../api';
import type { CalendarDayInfo } from '../types';

interface AvailabilitySectionProps {
  onOpenBookingRef?: (bookingRef: string) => void;
  onDataChanged?: () => void;
}

const BLOCK_REASONS = [
  'Already Booked',
  'Maintenance',
  'Private Reservation',
  'Resort Closed',
  'Other',
];

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export default function AvailabilitySection({
  onOpenBookingRef,
  onDataChanged,
}: AvailabilitySectionProps) {
  const now = useMemo(() => new Date(), []);
  const [monthCursor, setMonthCursor] = useState({
    year: now.getFullYear(),
    month: now.getMonth(),
  });
  const [viewMode, setViewMode] = useState<'monthly' | 'weekly'>('monthly');
  const [days, setDays] = useState<CalendarDayInfo[]>([]);
  const [upcomingOccupied, setUpcomingOccupied] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const [selectedDateKey, setSelectedDateKey] = useState<string>('');
  const [multiMode, setMultiMode] = useState(false);
  const [selectedMultiDates, setSelectedMultiDates] = useState<string[]>([]);
  const [weekIndex, setWeekIndex] = useState(0);

  const [rangeStart, setRangeStart] = useState('');
  const [rangeEnd, setRangeEnd] = useState('');
  const [blockReason, setBlockReason] = useState('Maintenance');
  const [blockNote, setBlockNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showBookingCancelBox, setShowBookingCancelBox] = useState(false);
  const [bookingCancelReason, setBookingCancelReason] = useState('');

  const monthKey = `${monthCursor.year}-${String(monthCursor.month + 1).padStart(2, '0')}`;

  const loadAvailability = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await adminFetch<{
        ok: boolean;
        todayIST: string;
        days: CalendarDayInfo[];
        upcomingOccupied: any[];
      }>(`/api/admin/availability?month=${monthKey}`);
      setDays(data.days || []);
      setUpcomingOccupied(data.upcomingOccupied || []);
      if (!selectedDateKey && data.days?.length) {
        const firstFutureOrToday = data.days.find((d) => !d.isPast) || data.days[0];
        if (firstFutureOrToday) setSelectedDateKey(firstFutureOrToday.date);
      }
    } catch (err: any) {
      setError(err?.message || 'Failed to load availability calendar.');
    } finally {
      setLoading(false);
    }
  }, [monthKey]);

  useEffect(() => {
    loadAvailability();
  }, [loadAvailability]);

  const monthWeeks = useMemo(() => {
    if (!days.length) return [];
    const firstDow = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
    const padded: Array<CalendarDayInfo | null> = [
      ...Array(firstDow).fill(null),
      ...days,
    ];
    const weeks: Array<Array<CalendarDayInfo | null>> = [];
    for (let i = 0; i < padded.length; i += 7) {
      const slice = padded.slice(i, i + 7);
      while (slice.length < 7) slice.push(null);
      weeks.push(slice);
    }
    return weeks;
  }, [days]);

  const selectedDayInfo = useMemo(
    () => days.find((d) => d.date === selectedDateKey) || null,
    [days, selectedDateKey]
  );

  const handleDayClick = (day: CalendarDayInfo) => {
    setError('');
    setFeedback('');
    setSelectedDateKey(day.date);
    setShowBookingCancelBox(false);
    setBookingCancelReason('');

    if (multiMode && !day.isPast) {
      setSelectedMultiDates((prev) =>
        prev.includes(day.date) ? prev.filter((x) => x !== day.date) : [...prev, day.date].sort()
      );
    }
  };

  const applyBookingStatusChange = async (
    bookingRef: string,
    bookingStatus: string,
    extraPayload: Record<string, any> = {}
  ) => {
    setSubmitting(true);
    setError('');
    setFeedback('');
    try {
      await adminFetch(`/api/admin/bookings/${encodeURIComponent(bookingRef)}`, {
        method: 'PATCH',
        body: JSON.stringify({ bookingStatus, ...extraPayload }),
      });
      setShowBookingCancelBox(false);
      setBookingCancelReason('');
      setFeedback(`Booking ${bookingRef} updated to ${bookingStatus}.`);
      await loadAvailability();
      if (onDataChanged) onDataChanged();
    } catch (err: any) {
      setError(err?.message || 'Failed to update booking status.');
    } finally {
      setSubmitting(false);
    }
  };

  const applyUpdate = async (payload: any, successMsg: string) => {
    setSubmitting(true);
    setError('');
    setFeedback('');
    try {
      await adminFetch('/api/admin/availability/update', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      setFeedback(successMsg);
      setBlockNote('');
      setSelectedMultiDates([]);
      await loadAvailability();
      if (onDataChanged) onDataChanged();
    } catch (err: any) {
      setError(err?.message || 'Failed to update date availability.');
    } finally {
      setSubmitting(false);
    }
  };

  const handlePrevMonth = () => {
    setWeekIndex(0);
    setMonthCursor((prev) =>
      prev.month === 0 ? { year: prev.year - 1, month: 11 } : { year: prev.year, month: prev.month - 1 }
    );
  };

  const handleNextMonth = () => {
    setWeekIndex(0);
    setMonthCursor((prev) =>
      prev.month === 11 ? { year: prev.year + 1, month: 0 } : { year: prev.year, month: prev.month + 1 }
    );
  };

  // Calendar Color Spec: Available=Green (#16A34A), Booked=Navy (#253775), Blocked=Red (#FF0008), Pending=Amber (#D97706), Past=Grey
  const getCellMeta = (day: CalendarDayInfo, isSelected: boolean, isMulti: boolean) => {
    const ring = isMulti
      ? 'ring-2 ring-[#253775]'
      : isSelected
      ? 'ring-2 ring-[#20242B]'
      : '';

    if (day.isPast) {
      return {
        label: 'Past',
        dotColor: 'bg-[#737373]',
        textColor: 'text-[#737373]',
        boxClass: `bg-[#F5F5F5] border-[#E5E5E5] ${ring}`,
      };
    }
    if (day.state === 'booked') {
      return {
        label: 'Booked',
        dotColor: 'bg-[#253775]',
        textColor: 'text-[#253775]',
        boxClass: `bg-[#FFFFFF] border-[#253775]/45 hover:bg-[#F5F5F5] ${ring}`,
      };
    }
    if (day.state === 'pending') {
      return {
        label: 'Pending',
        dotColor: 'bg-[#D97706]',
        textColor: 'text-[#D97706]',
        boxClass: `bg-[#FFFFFF] border-[#D97706]/45 hover:bg-[#F5F5F5] ${ring}`,
      };
    }
    if (day.state === 'blocked') {
      return {
        label: 'Blocked',
        dotColor: 'bg-[#FF0008]',
        textColor: 'text-[#FF0008]',
        boxClass: `bg-[#FFFFFF] border-[#FF0008]/45 hover:bg-[#FFF5F5] ${ring}`,
      };
    }
    return {
      label: 'Available',
      dotColor: 'bg-[#16A34A]',
      textColor: 'text-[#16A34A]',
      boxClass: `bg-[#FFFFFF] border-[#16A34A]/45 hover:bg-[#F0FDF4] ${ring}`,
    };
  };

  const visibleWeeks = viewMode === 'weekly' && monthWeeks[weekIndex] ? [monthWeeks[weekIndex]] : monthWeeks;

  return (
    <div className="space-y-5 text-[14px]">
      {/* Legend, View Switcher & Multi-Select */}
      <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-[8px] p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4 text-[13px] font-medium text-[#20242B]">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#16A34A]" />
            <span>Available</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#253775]" />
            <span>Booked</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#FF0008]" />
            <span>Blocked</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#D97706]" />
            <span>Pending</span>
          </span>
          <span className="flex items-center gap-1.5 text-[#737373]">
            <span className="w-3 h-3 rounded-full bg-[#737373]" />
            <span>Past Date</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-[6px] border border-[#E5E5E5] overflow-hidden">
            <button
              type="button"
              onClick={() => setViewMode('monthly')}
              className={`px-3 py-1.5 text-[13px] font-medium cursor-pointer ${
                viewMode === 'monthly'
                  ? 'bg-[#253775] text-[#FFFFFF]'
                  : 'bg-[#FFFFFF] text-[#737373] hover:bg-[#F5F5F5]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => {
                setViewMode('weekly');
                setWeekIndex(0);
              }}
              className={`px-3 py-1.5 text-[13px] font-medium cursor-pointer ${
                viewMode === 'weekly'
                  ? 'bg-[#253775] text-[#FFFFFF]'
                  : 'bg-[#FFFFFF] text-[#737373] hover:bg-[#F5F5F5]'
              }`}
            >
              Weekly
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setMultiMode((m) => !m);
              setSelectedMultiDates([]);
            }}
            className={`px-3 py-1.5 text-[13px] font-medium rounded-[6px] border cursor-pointer flex items-center gap-1.5 ${
              multiMode
                ? 'bg-[#253775] text-[#FFFFFF] border-[#253775]'
                : 'bg-[#FFFFFF] text-[#20242B] border-[#E5E5E5] hover:border-[#253775]'
            }`}
          >
            <Layers className="size-3.5" />
            <span>{multiMode ? `Multi-Select (${selectedMultiDates.length})` : 'Multi-Select Dates'}</span>
          </button>
        </div>
      </div>

      {error && (
        <div role="alert" className="p-3 rounded-[6px] bg-[#FFF5F5] border border-[#FF0008]/30 text-[#FF0008] text-[13px] font-medium flex items-start gap-2">
          <AlertCircle className="size-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}
      {feedback && (
        <div className="p-3 rounded-[6px] bg-[#F0FDF4] border border-[#16A34A]/30 text-[#16A34A] text-[13px] font-medium flex items-center gap-2">
          <CheckCircle2 className="size-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {/* Calendar + Details Column */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E5E5E5] rounded-[8px] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevMonth}
                className="p-1.5 rounded-[6px] border border-[#E5E5E5] hover:border-[#253775] hover:bg-[#F5F5F5] cursor-pointer"
                aria-label="Previous month"
              >
                <ChevronLeft className="size-4 text-[#20242B]" />
              </button>
              <h2 className="text-[18px] font-semibold text-[#20242B] min-w-[170px] text-center">
                {MONTH_NAMES[monthCursor.month]} {monthCursor.year}
              </h2>
              <button
                type="button"
                onClick={handleNextMonth}
                className="p-1.5 rounded-[6px] border border-[#E5E5E5] hover:border-[#253775] hover:bg-[#F5F5F5] cursor-pointer"
                aria-label="Next month"
              >
                <ChevronRight className="size-4 text-[#20242B]" />
              </button>
            </div>

            {viewMode === 'weekly' && monthWeeks.length > 0 && (
              <div className="flex items-center gap-2 text-[13px]">
                <button
                  type="button"
                  disabled={weekIndex <= 0}
                  onClick={() => setWeekIndex((w) => Math.max(0, w - 1))}
                  className="px-2.5 py-1 border border-[#E5E5E5] rounded-[4px] disabled:opacity-40 cursor-pointer"
                >
                  Prev Week
                </button>
                <span className="text-[#737373]">
                  Week {weekIndex + 1} / {monthWeeks.length}
                </span>
                <button
                  type="button"
                  disabled={weekIndex >= monthWeeks.length - 1}
                  onClick={() => setWeekIndex((w) => Math.min(monthWeeks.length - 1, w + 1))}
                  className="px-2.5 py-1 border border-[#E5E5E5] rounded-[4px] disabled:opacity-40 cursor-pointer"
                >
                  Next Week
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-7 gap-1.5 text-center mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div key={d} className="text-[12px] font-medium text-[#737373] py-1">
                {d}
              </div>
            ))}
          </div>

          {loading ? (
            <div className="py-16 text-center text-[#737373] text-[14px]">Loading calendar...</div>
          ) : (
            <div className="space-y-1.5">
              {visibleWeeks.map((week, wIdx) => (
                <div key={wIdx} className="grid grid-cols-7 gap-1.5">
                  {week.map((day, dIdx) => {
                    if (!day) {
                      return <div key={`empty-${wIdx}-${dIdx}`} className="h-[64px] sm:h-[70px]" />;
                    }
                    const isSelected = day.date === selectedDateKey;
                    const isMulti = selectedMultiDates.includes(day.date);
                    const meta = getCellMeta(day, isSelected, isMulti);

                    return (
                      <button
                        key={day.date}
                        type="button"
                        onClick={() => handleDayClick(day)}
                        className={`h-[64px] sm:h-[70px] p-1.5 rounded-[6px] border text-left flex flex-col justify-between transition-colors cursor-pointer ${meta.boxClass}`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span className={`text-[13px] font-semibold ${day.isPast ? 'text-[#737373]' : 'text-[#20242B]'}`}>
                            {Number(day.date.slice(8, 10))}
                          </span>
                          {day.isToday ? (
                            <span className="text-[9.5px] px-1.5 py-0.5 rounded bg-[#253775] text-[#FFFFFF] font-medium">
                              Today
                            </span>
                          ) : (
                            <span className={`w-2 h-2 rounded-full shrink-0 ${meta.dotColor}`} />
                          )}
                        </div>
                        <div className={`text-[10.5px] font-medium truncate w-full ${meta.textColor}`}>
                          {meta.label}
                        </div>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Date Details & Block Controls */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-[8px] p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-3">
              <div>
                <p className="text-[12px] font-medium text-[#737373]">Date Details</p>
                <h3 className="text-[18px] font-semibold text-[#20242B]">
                  {selectedDayInfo ? formatShortDate(selectedDayInfo.date) : 'Select a date'}
                </h3>
              </div>
              {selectedDayInfo && (
                <span
                  className={`px-2.5 py-1 rounded-full text-[12px] font-medium border ${
                    selectedDayInfo.isPast
                      ? 'bg-[#F5F5F5] text-[#737373] border-[#E5E5E5]'
                      : selectedDayInfo.state === 'booked'
                      ? 'bg-[#FFFFFF] text-[#253775] border-[#253775]/40'
                      : selectedDayInfo.state === 'pending'
                      ? 'bg-[#FFFFFF] text-[#D97706] border-[#D97706]/40'
                      : selectedDayInfo.state === 'blocked'
                      ? 'bg-[#FFFFFF] text-[#FF0008] border-[#FF0008]/40'
                      : 'bg-[#FFFFFF] text-[#16A34A] border-[#16A34A]/40'
                  }`}
                >
                  {selectedDayInfo.isPast
                    ? 'Past Date'
                    : selectedDayInfo.state.charAt(0).toUpperCase() + selectedDayInfo.state.slice(1)}
                </span>
              )}
            </div>

            {selectedDayInfo && (
              <>
                {selectedDayInfo.booking ? (
                  <div className="space-y-3">
                    <div className="p-3.5 rounded-[6px] bg-[#F5F5F5] border border-[#E5E5E5] space-y-2 text-[13.5px]">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-[#253775]">Occupied by Full-Resort Booking</span>
                        <span className="font-mono text-[12.5px] font-semibold text-[#253775]">
                          {selectedDayInfo.booking.bookingRef}
                        </span>
                      </div>
                      <p className="text-[#20242B] font-medium">
                        {selectedDayInfo.booking.guestName} · {selectedDayInfo.booking.phone}
                      </p>
                      <p className="text-[#737373] text-[13px]">
                        {selectedDayInfo.booking.experienceTitle} · {selectedDayInfo.booking.guestCount} Guests ·{' '}
                        {formatINR(selectedDayInfo.booking.amountPaid)} paid ({selectedDayInfo.booking.paymentStatus})
                      </p>
                      <p className="text-[12.5px] text-[#20242B]">
                        Current Booking Status:{' '}
                        <span className="font-semibold">{selectedDayInfo.booking.bookingStatus}</span>
                      </p>
                      {onOpenBookingRef && (
                        <button
                          type="button"
                          onClick={() => onOpenBookingRef(selectedDayInfo.booking!.bookingRef)}
                          className="mt-1 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#253775] hover:underline cursor-pointer"
                        >
                          <Eye className="size-3.5" />
                          <span>Open Full Booking Record</span>
                        </button>
                      )}
                    </div>

                    {/* Quick Booking Status Switcher directly inside Date Details */}
                    <div className="p-3.5 rounded-[6px] border border-[#E5E5E5] bg-[#FFFFFF] space-y-2.5">
                      <p className="text-[13px] font-medium text-[#20242B]">
                        Quick Change Booking Status
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {(['Confirmed', 'Pending', 'Completed'] as const).map((st) => {
                          const isCurrent = selectedDayInfo.booking?.bookingStatus === st;
                          return (
                            <button
                              key={st}
                              type="button"
                              disabled={submitting || isCurrent}
                              onClick={() =>
                                applyBookingStatusChange(selectedDayInfo.booking!.bookingRef, st)
                              }
                              className={`py-1.5 px-2.5 rounded-[6px] text-[12.5px] font-medium border cursor-pointer transition-colors ${
                                isCurrent
                                  ? st === 'Pending'
                                    ? 'bg-[#D97706] text-[#FFFFFF] border-[#D97706]'
                                    : st === 'Confirmed'
                                    ? 'bg-[#16A34A] text-[#FFFFFF] border-[#16A34A]'
                                    : 'bg-[#253775] text-[#FFFFFF] border-[#253775]'
                                  : 'bg-[#FFFFFF] text-[#20242B] border-[#E5E5E5] hover:border-[#253775]'
                              }`}
                            >
                              {st}
                            </button>
                          );
                        })}
                        <button
                          type="button"
                          disabled={submitting}
                          onClick={() => setShowBookingCancelBox((v) => !v)}
                          className="py-1.5 px-2.5 rounded-[6px] text-[12.5px] font-medium border border-[#FF0008]/40 text-[#FF0008] hover:bg-[#FFF5F5] cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>

                      {showBookingCancelBox && (
                        <div className="pt-2 border-t border-[#E5E5E5] space-y-2">
                          <input
                            type="text"
                            value={bookingCancelReason}
                            onChange={(e) => setBookingCancelReason(e.target.value)}
                            placeholder="Cancellation reason (min 3 chars)"
                            className="w-full border border-[#E5E5E5] focus:border-[#FF0008] rounded-[6px] px-2.5 py-1.5 text-[13px] bg-[#F5F5F5] outline-none"
                          />
                          <button
                            type="button"
                            disabled={submitting || bookingCancelReason.trim().length < 3}
                            onClick={() =>
                              applyBookingStatusChange(
                                selectedDayInfo.booking!.bookingRef,
                                'Cancelled',
                                { cancellationReason: bookingCancelReason.trim() }
                              )
                            }
                            className="w-full py-1.5 px-3 bg-[#FF0008] hover:bg-[#D90007] disabled:opacity-50 text-[#FFFFFF] text-[13px] font-medium rounded-[6px] cursor-pointer"
                          >
                            Confirm Cancel &amp; Release Date
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ) : selectedDayInfo.state === 'blocked' ? (
                  <div className="p-3.5 rounded-[6px] bg-[#FFF5F5] border border-[#FF0008]/30 space-y-1.5 text-[13.5px]">
                    <p className="font-semibold text-[#FF0008]">
                      Reason: {selectedDayInfo.reason || 'Blocked'}
                    </p>
                    {selectedDayInfo.note && (
                      <p className="text-[#20242B]">Note: {selectedDayInfo.note}</p>
                    )}
                    {selectedDayInfo.updatedBy && (
                      <p className="text-[12px] text-[#737373]">
                        Updated by {selectedDayInfo.updatedBy} · {formatDateTimeIST(selectedDayInfo.updatedAt || '')}
                      </p>
                    )}
                  </div>
                ) : selectedDayInfo.isPast ? (
                  <p className="text-[14px] text-[#737373]">
                    This date is in the past (Asia/Kolkata) and cannot be modified.
                  </p>
                ) : (
                  <p className="text-[14px] text-[#16A34A] font-medium">
                    Resort is OPEN and available for public booking on this date.
                  </p>
                )}

                {!selectedDayInfo.isPast && !selectedDayInfo.booking && (
                  <div className="space-y-3 pt-3 border-t border-[#E5E5E5]">
                    <div>
                      <label className="block text-[13px] font-medium text-[#20242B] mb-1">
                        Unavailable / Block Reason
                      </label>
                      <select
                        value={blockReason}
                        onChange={(e) => setBlockReason(e.target.value)}
                        className="w-full border border-[#E5E5E5] focus:border-[#253775] rounded-[6px] px-3 py-2 text-[14px] bg-[#F5F5F5] outline-none"
                      >
                        {BLOCK_REASONS.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[13px] font-medium text-[#20242B] mb-1">
                        Administrator Note (optional)
                      </label>
                      <input
                        type="text"
                        value={blockNote}
                        onChange={(e) => setBlockNote(e.target.value)}
                        placeholder="e.g. Pool maintenance or VIP hold"
                        className="w-full border border-[#E5E5E5] focus:border-[#253775] rounded-[6px] px-3 py-2 text-[14px] bg-[#F5F5F5] outline-none"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2">
                      {multiMode && selectedMultiDates.length > 0 ? (
                        <>
                          <button
                            type="button"
                            disabled={submitting}
                            onClick={() =>
                              applyUpdate(
                                {
                                  dates: selectedMultiDates,
                                  status: 'unavailable',
                                  reason: blockReason,
                                  note: blockNote,
                                },
                                `Marked ${selectedMultiDates.length} selected date(s) as unavailable.`
                              )
                            }
                            className="flex-1 py-2.5 px-3 bg-[#FF0008] hover:bg-[#D90007] text-[#FFFFFF] text-[14px] font-medium rounded-[6px] cursor-pointer flex items-center justify-center gap-1.5"
                          >
                            <Ban className="size-4" />
                            <span>Block {selectedMultiDates.length} Dates</span>
                          </button>
                          <button
                            type="button"
                            disabled={submitting}
                            onClick={() =>
                              applyUpdate(
                                { dates: selectedMultiDates, status: 'available' },
                                `Restored ${selectedMultiDates.length} date(s) to available.`
                              )
                            }
                            className="flex-1 py-2.5 px-3 bg-[#16A34A] hover:bg-[#15803D] text-[#FFFFFF] text-[14px] font-medium rounded-[6px] cursor-pointer flex items-center justify-center gap-1.5"
                          >
                            <CheckCircle2 className="size-4" />
                            <span>Mark Available</span>
                          </button>
                        </>
                      ) : (
                        <>
                          {selectedDayInfo.state !== 'blocked' && (
                            <button
                              type="button"
                              disabled={submitting}
                              onClick={() =>
                                applyUpdate(
                                  {
                                    date: selectedDayInfo.date,
                                    status: 'unavailable',
                                    reason: blockReason,
                                    note: blockNote,
                                  },
                                  `${formatShortDate(selectedDayInfo.date)} marked UNAVAILABLE (${blockReason}).`
                                )
                              }
                              className="flex-1 py-2.5 px-3 bg-[#FF0008] hover:bg-[#D90007] text-[#FFFFFF] text-[14px] font-medium rounded-[6px] cursor-pointer flex items-center justify-center gap-1.5"
                            >
                              <Ban className="size-4" />
                              <span>Mark Unavailable / Block</span>
                            </button>
                          )}
                          {selectedDayInfo.state === 'blocked' && (
                            <button
                              type="button"
                              disabled={submitting}
                              onClick={() =>
                                applyUpdate(
                                  { date: selectedDayInfo.date, status: 'available' },
                                  `${formatShortDate(selectedDayInfo.date)} restored to AVAILABLE.`
                                )
                              }
                              className="flex-1 py-2.5 px-3 bg-[#16A34A] hover:bg-[#15803D] text-[#FFFFFF] text-[14px] font-medium rounded-[6px] cursor-pointer flex items-center justify-center gap-1.5"
                            >
                              <CheckCircle2 className="size-4" />
                              <span>Restore to Available</span>
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Date Range Blocker */}
          <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-[8px] p-5 space-y-3">
            <div className="flex items-center gap-2">
              <CalendarIcon className="size-4 text-[#253775]" />
              <h3 className="text-[18px] font-semibold text-[#20242B]">
                Block or Restore Date Range
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[13px] font-medium text-[#20242B] mb-1">Start Date</label>
                <input
                  type="date"
                  value={rangeStart}
                  onChange={(e) => setRangeStart(e.target.value)}
                  className="w-full border border-[#E5E5E5] focus:border-[#253775] rounded-[6px] px-2.5 py-2 text-[14px] bg-[#F5F5F5]"
                />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-[#20242B] mb-1">End Date</label>
                <input
                  type="date"
                  value={rangeEnd}
                  onChange={(e) => setRangeEnd(e.target.value)}
                  className="w-full border border-[#E5E5E5] focus:border-[#253775] rounded-[6px] px-2.5 py-2 text-[14px] bg-[#F5F5F5]"
                />
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <button
                type="button"
                disabled={submitting || !rangeStart || !rangeEnd}
                onClick={() =>
                  applyUpdate(
                    {
                      startDate: rangeStart,
                      endDate: rangeEnd,
                      status: 'unavailable',
                      reason: blockReason,
                      note: blockNote,
                    },
                    `Blocked range ${rangeStart} to ${rangeEnd}.`
                  )
                }
                className="flex-1 py-2 px-3 bg-[#253775] hover:bg-[#1D2B5C] disabled:opacity-50 text-[#FFFFFF] text-[14px] font-medium rounded-[6px] cursor-pointer"
              >
                Block Range
              </button>
              <button
                type="button"
                disabled={submitting || !rangeStart || !rangeEnd}
                onClick={() =>
                  applyUpdate(
                    { startDate: rangeStart, endDate: rangeEnd, status: 'available' },
                    `Restored range ${rangeStart} to ${rangeEnd} to Available.`
                  )
                }
                className="flex-1 py-2 px-3 bg-[#FFFFFF] border border-[#16A34A] text-[#16A34A] hover:bg-[#F0FDF4] disabled:opacity-50 text-[14px] font-medium rounded-[6px] cursor-pointer"
              >
                Mark Range Available
              </button>
            </div>
          </div>

          {/* Upcoming Booked & Blocked Dates */}
          <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-[8px] p-5">
            <h3 className="text-[18px] font-semibold text-[#20242B] mb-3">
              Upcoming Booked & Blocked ({upcomingOccupied.length})
            </h3>
            {upcomingOccupied.length === 0 ? (
              <p className="text-[13px] text-[#737373]">No upcoming blocked or booked dates.</p>
            ) : (
              <div className="space-y-2 max-h-[210px] overflow-y-auto pr-1">
                {upcomingOccupied.map((row) => (
                  <div
                    key={row.date}
                    className="flex items-center justify-between gap-2 p-2.5 rounded-[6px] border border-[#E5E5E5] bg-[#FFFFFF] text-[13px]"
                  >
                    <div>
                      <span className="font-medium text-[#20242B]">{formatShortDate(row.date)}</span>
                      <span className="text-[#737373] ml-2">
                        {row.reason || row.status}
                        {row.bookingRef ? ` (${row.bookingRef})` : ''}
                      </span>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                        row.status === 'blocked'
                          ? 'border-[#FF0008]/40 text-[#FF0008] bg-[#FFFFFF]'
                          : row.status === 'pending'
                          ? 'border-[#D97706]/40 text-[#D97706] bg-[#FFFFFF]'
                          : 'border-[#253775]/40 text-[#253775] bg-[#FFFFFF]'
                      }`}
                    >
                      {row.status === 'blocked' ? 'Blocked' : row.status === 'pending' ? 'Pending' : 'Booked'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

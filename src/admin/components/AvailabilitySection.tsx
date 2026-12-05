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
    month: now.getMonth(), // 0-11
  });
  const [viewMode, setViewMode] = useState<'monthly' | 'weekly'>('monthly');
  const [days, setDays] = useState<CalendarDayInfo[]>([]);
  const [upcomingOccupied, setUpcomingOccupied] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  // Selected date or multi-select dates for inspection / bulk actions
  const [selectedDateKey, setSelectedDateKey] = useState<string>('');
  const [multiMode, setMultiMode] = useState(false);
  const [selectedMultiDates, setSelectedMultiDates] = useState<string[]>([]);
  const [weekIndex, setWeekIndex] = useState(0);

  // Range blocking form
  const [rangeStart, setRangeStart] = useState('');
  const [rangeEnd, setRangeEnd] = useState('');
  const [blockReason, setBlockReason] = useState('Maintenance');
  const [blockNote, setBlockNote] = useState('');
  const [submitting, setSubmitting] = useState(false);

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

    if (multiMode && !day.isPast) {
      setSelectedMultiDates((prev) =>
        prev.includes(day.date) ? prev.filter((x) => x !== day.date) : [...prev, day.date].sort()
      );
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

  const getCellStyle = (day: CalendarDayInfo, isSelected: boolean, isMulti: boolean) => {
    const ring = isMulti
      ? 'ring-2 ring-[#182653]'
      : isSelected
      ? 'ring-2 ring-[#7c510a]'
      : '';

    if (day.isPast) {
      return `bg-[#f3f4f6] text-[#6b7280] border-[#e5e7eb] ${ring}`;
    }
    if (day.state === 'booked' || day.state === 'pending') {
      return `bg-[#fee2e2] text-[#991b1b] border-[#fca5a5] ${ring}`;
    }
    if (day.state === 'blocked') {
      return `bg-[#ffedd5] text-[#9a3412] border-[#fdba74] ${ring}`;
    }
    return `bg-[#dcfce7] text-[#166534] border-[#86efac] ${ring}`;
  };

  const visibleWeeks = viewMode === 'weekly' && monthWeeks[weekIndex] ? [monthWeeks[weekIndex]] : monthWeeks;

  return (
    <div className="space-y-5">
      {/* Top Bar: Legend, View Toggle & Multi-Select */}
      <div className="bg-white border border-[#d9dde3] rounded-[6px] p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4 text-[12px] text-[#20242b]">
          <span className="flex items-center gap-1.5 font-medium">
            <span className="w-3.5 h-3.5 rounded-[3px] bg-[#dcfce7] border border-[#166534]" />
            AVAILABLE
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <span className="w-3.5 h-3.5 rounded-[3px] bg-[#fee2e2] border border-[#b91c1c]" />
            BOOKED / UNAVAILABLE
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <span className="w-3.5 h-3.5 rounded-[3px] bg-[#ffedd5] border border-[#c2410c]" />
            TEMPORARILY BLOCKED
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <span className="w-3.5 h-3.5 rounded-[3px] bg-[#f3f4f6] border border-[#9ca3af]" />
            PAST DATE
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-[4px] border border-[#d9dde3] overflow-hidden">
            <button
              type="button"
              onClick={() => setViewMode('monthly')}
              className={`px-3 py-1.5 text-[12px] font-medium cursor-pointer ${
                viewMode === 'monthly' ? 'bg-[#182653] text-white' : 'bg-white text-[#4f5661]'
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
              className={`px-3 py-1.5 text-[12px] font-medium cursor-pointer ${
                viewMode === 'weekly' ? 'bg-[#182653] text-white' : 'bg-white text-[#4f5661]'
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
            className={`px-3 py-1.5 text-[12px] font-medium rounded-[4px] border cursor-pointer flex items-center gap-1.5 ${
              multiMode
                ? 'bg-[#7c510a] text-white border-[#7c510a]'
                : 'bg-white text-[#20242b] border-[#d9dde3] hover:border-[#7c510a]'
            }`}
          >
            <Layers className="size-3.5" />
            <span>{multiMode ? `Multi-Select (${selectedMultiDates.length})` : 'Multi-Select Dates'}</span>
          </button>
        </div>
      </div>

      {error && (
        <div role="alert" className="p-3 rounded-[4px] bg-[#fef2f2] border border-[#fecaca] text-[#b91c1c] text-[13px] flex items-start gap-2">
          <AlertCircle className="size-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}
      {feedback && (
        <div className="p-3 rounded-[4px] bg-[#f0fdf4] border border-[#bbf7d0] text-[#166534] text-[13px] flex items-center gap-2">
          <CheckCircle2 className="size-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {/* Main Calendar + Date Details Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Calendar Grid */}
        <div className="lg:col-span-7 bg-white border border-[#d9dde3] rounded-[6px] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevMonth}
                className="p-1.5 rounded-[4px] border border-[#d9dde3] hover:border-[#7c510a] cursor-pointer"
                aria-label="Previous month"
              >
                <ChevronLeft className="size-4 text-[#20242b]" />
              </button>
              <h2 className="font-['Playfair_Display',Georgia,serif] text-[20px] text-[#20242b] font-medium min-w-[170px] text-center">
                {MONTH_NAMES[monthCursor.month]} {monthCursor.year}
              </h2>
              <button
                type="button"
                onClick={handleNextMonth}
                className="p-1.5 rounded-[4px] border border-[#d9dde3] hover:border-[#7c510a] cursor-pointer"
                aria-label="Next month"
              >
                <ChevronRight className="size-4 text-[#20242b]" />
              </button>
            </div>

            {viewMode === 'weekly' && monthWeeks.length > 0 && (
              <div className="flex items-center gap-2 text-[12px]">
                <button
                  type="button"
                  disabled={weekIndex <= 0}
                  onClick={() => setWeekIndex((w) => Math.max(0, w - 1))}
                  className="px-2.5 py-1 border border-[#d9dde3] rounded-[3px] disabled:opacity-40 cursor-pointer"
                >
                  Prev Week
                </button>
                <span className="text-[#4f5661]">
                  Week {weekIndex + 1} / {monthWeeks.length}
                </span>
                <button
                  type="button"
                  disabled={weekIndex >= monthWeeks.length - 1}
                  onClick={() => setWeekIndex((w) => Math.min(monthWeeks.length - 1, w + 1))}
                  className="px-2.5 py-1 border border-[#d9dde3] rounded-[3px] disabled:opacity-40 cursor-pointer"
                >
                  Next Week
                </button>
              </div>
            )}
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-1.5 text-center mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div key={d} className="text-[11px] uppercase tracking-wider font-semibold text-[#626a76] py-1">
                {d}
              </div>
            ))}
          </div>

          {loading ? (
            <div className="py-16 text-center text-[#626a76] text-[13px]">Loading calendar...</div>
          ) : (
            <div className="space-y-1.5">
              {visibleWeeks.map((week, wIdx) => (
                <div key={wIdx} className="grid grid-cols-7 gap-1.5">
                  {week.map((day, dIdx) => {
                    if (!day) {
                      return <div key={`empty-${wIdx}-${dIdx}`} className="h-[62px] sm:h-[68px]" />;
                    }
                    const isSelected = day.date === selectedDateKey;
                    const isMulti = selectedMultiDates.includes(day.date);
                    const stateTag = day.isPast
                      ? 'Past'
                      : day.state === 'booked'
                      ? 'Booked'
                      : day.state === 'blocked'
                      ? 'Blocked'
                      : day.state === 'pending'
                      ? 'Hold'
                      : 'Open';

                    return (
                      <button
                        key={day.date}
                        type="button"
                        onClick={() => handleDayClick(day)}
                        className={`h-[62px] sm:h-[68px] p-1.5 rounded-[4px] border text-left flex flex-col justify-between transition-all cursor-pointer ${getCellStyle(
                          day,
                          isSelected,
                          isMulti
                        )}`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span className="text-[13px] font-semibold">
                            {Number(day.date.slice(8, 10))}
                          </span>
                          {day.isToday && (
                            <span className="text-[9px] px-1 rounded bg-[#20242b] text-white uppercase">
                              Today
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] font-medium truncate w-full uppercase">
                          {stateTag}
                        </div>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Date Details & Action Controls */}
        <div className="lg:col-span-5 space-y-5">
          {/* Selected Date Details Card */}
          <div className="bg-white border border-[#d9dde3] rounded-[6px] p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-[#f0ede6] pb-3">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#7c510a] font-semibold">
                  Date Details
                </p>
                <h3 className="font-['Playfair_Display',Georgia,serif] text-[20px] text-[#20242b] font-medium">
                  {selectedDayInfo ? formatShortDate(selectedDayInfo.date) : 'Select a date'}
                </h3>
              </div>
              {selectedDayInfo && (
                <span
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase ${
                    selectedDayInfo.isPast
                      ? 'bg-[#f3f4f6] text-[#4b5563]'
                      : selectedDayInfo.state === 'booked'
                      ? 'bg-[#fee2e2] text-[#991b1b]'
                      : selectedDayInfo.state === 'blocked'
                      ? 'bg-[#ffedd5] text-[#9a3412]'
                      : 'bg-[#dcfce7] text-[#166534]'
                  }`}
                >
                  {selectedDayInfo.isPast ? 'Past Date' : selectedDayInfo.state}
                </span>
              )}
            </div>

            {selectedDayInfo && (
              <>
                {selectedDayInfo.booking ? (
                  <div className="p-3.5 rounded-[4px] bg-[#fef2f2] border border-[#fecaca] space-y-2 text-[13px]">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#991b1b]">Occupied by Full-Resort Booking</span>
                      <span className="font-mono text-[12px] font-bold text-[#7c510a]">
                        {selectedDayInfo.booking.bookingRef}
                      </span>
                    </div>
                    <p className="text-[#20242b] font-medium">
                      {selectedDayInfo.booking.guestName} · {selectedDayInfo.booking.phone}
                    </p>
                    <p className="text-[#4f5661] text-[12.5px]">
                      {selectedDayInfo.booking.experienceTitle} · {selectedDayInfo.booking.guestCount} Guests ·{' '}
                      {formatINR(selectedDayInfo.booking.amountPaid)} paid ({selectedDayInfo.booking.paymentStatus})
                    </p>
                    {onOpenBookingRef && (
                      <button
                        type="button"
                        onClick={() => onOpenBookingRef(selectedDayInfo.booking!.bookingRef)}
                        className="mt-1 inline-flex items-center gap-1.5 text-[12px] font-medium text-[#182653] hover:text-[#7c510a] underline cursor-pointer"
                      >
                        <Eye className="size-3.5" />
                        <span>View Associated Booking</span>
                      </button>
                    )}
                  </div>
                ) : selectedDayInfo.state === 'blocked' ? (
                  <div className="p-3.5 rounded-[4px] bg-[#fff7ed] border border-[#fed7aa] space-y-1.5 text-[13px]">
                    <p className="font-semibold text-[#9a3412]">
                      Reason: {selectedDayInfo.reason || 'Blocked'}
                    </p>
                    {selectedDayInfo.note && (
                      <p className="text-[#4f5661]">Note: {selectedDayInfo.note}</p>
                    )}
                    {selectedDayInfo.updatedBy && (
                      <p className="text-[11.5px] text-[#626a76]">
                        Updated by {selectedDayInfo.updatedBy} · {formatDateTimeIST(selectedDayInfo.updatedAt || '')}
                      </p>
                    )}
                  </div>
                ) : selectedDayInfo.isPast ? (
                  <p className="text-[13px] text-[#626a76]">
                    This date is in the past (Asia/Kolkata) and cannot be modified.
                  </p>
                ) : (
                  <p className="text-[13px] text-[#166534]">
                    Full resort is currently OPEN and available for public website booking on this date.
                  </p>
                )}

                {/* Action Form for Future Date or Multi-Select */}
                {!selectedDayInfo.isPast && !selectedDayInfo.booking && (
                  <div className="space-y-3 pt-2 border-t border-[#f0ede6]">
                    <div>
                      <label className="block text-[12.5px] font-medium text-[#20242b] mb-1">
                        Unavailable / Block Reason
                      </label>
                      <select
                        value={blockReason}
                        onChange={(e) => setBlockReason(e.target.value)}
                        className="w-full border border-[#d9dde3] rounded-[4px] px-3 py-2 text-[13px] bg-[#faf9f5] outline-none"
                      >
                        {BLOCK_REASONS.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[12.5px] font-medium text-[#20242b] mb-1">
                        Administrator Note (optional)
                      </label>
                      <input
                        type="text"
                        value={blockNote}
                        onChange={(e) => setBlockNote(e.target.value)}
                        placeholder="e.g. Pool maintenance or VIP hold"
                        className="w-full border border-[#d9dde3] rounded-[4px] px-3 py-2 text-[13px] bg-[#faf9f5] outline-none"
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
                            className="flex-1 py-2 px-3 bg-[#b91c1c] hover:bg-[#991b1b] text-white text-[12.5px] font-medium rounded-[4px] cursor-pointer flex items-center justify-center gap-1.5"
                          >
                            <Ban className="size-3.5" />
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
                            className="flex-1 py-2 px-3 bg-[#166534] hover:bg-[#14532d] text-white text-[12.5px] font-medium rounded-[4px] cursor-pointer flex items-center justify-center gap-1.5"
                          >
                            <CheckCircle2 className="size-3.5" />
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
                              className="flex-1 py-2.5 px-3 bg-[#b91c1c] hover:bg-[#991b1b] text-white text-[12.5px] font-medium rounded-[4px] cursor-pointer flex items-center justify-center gap-1.5"
                            >
                              <Ban className="size-3.5" />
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
                              className="flex-1 py-2.5 px-3 bg-[#166534] hover:bg-[#14532d] text-white text-[12.5px] font-medium rounded-[4px] cursor-pointer flex items-center justify-center gap-1.5"
                            >
                              <CheckCircle2 className="size-3.5" />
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

          {/* Block Date Range Form */}
          <div className="bg-white border border-[#d9dde3] rounded-[6px] p-5 space-y-3">
            <div className="flex items-center gap-2">
              <CalendarIcon className="size-4 text-[#7c510a]" />
              <h3 className="font-['Playfair_Display',Georgia,serif] text-[17px] text-[#20242b] font-medium">
                Block or Restore Date Range
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[12px] text-[#4f5661] mb-1">Start Date</label>
                <input
                  type="date"
                  value={rangeStart}
                  onChange={(e) => setRangeStart(e.target.value)}
                  className="w-full border border-[#d9dde3] rounded-[4px] px-2.5 py-2 text-[13px] bg-[#faf9f5]"
                />
              </div>
              <div>
                <label className="block text-[12px] text-[#4f5661] mb-1">End Date</label>
                <input
                  type="date"
                  value={rangeEnd}
                  onChange={(e) => setRangeEnd(e.target.value)}
                  className="w-full border border-[#d9dde3] rounded-[4px] px-2.5 py-2 text-[13px] bg-[#faf9f5]"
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
                className="flex-1 py-2 px-3 bg-[#182653] hover:bg-[#7c510a] disabled:opacity-50 text-white text-[12.5px] font-medium rounded-[4px] cursor-pointer"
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
                className="flex-1 py-2 px-3 bg-white border border-[#166534] text-[#166534] hover:bg-[#dcfce7] disabled:opacity-50 text-[12.5px] font-medium rounded-[4px] cursor-pointer"
              >
                Mark Range Available
              </button>
            </div>
          </div>

          {/* Upcoming Booked & Blocked Dates List */}
          <div className="bg-white border border-[#d9dde3] rounded-[6px] p-5">
            <h3 className="font-['Playfair_Display',Georgia,serif] text-[17px] text-[#20242b] font-medium mb-3">
              Upcoming Booked & Blocked Dates ({upcomingOccupied.length})
            </h3>
            {upcomingOccupied.length === 0 ? (
              <p className="text-[12.5px] text-[#626a76]">No upcoming blocked or booked dates.</p>
            ) : (
              <div className="space-y-2 max-h-[210px] overflow-y-auto pr-1">
                {upcomingOccupied.map((row) => (
                  <div
                    key={row.date}
                    className="flex items-center justify-between gap-2 p-2.5 rounded-[4px] border border-[#e8e4db] bg-[#faf9f5] text-[12.5px]"
                  >
                    <div>
                      <span className="font-medium text-[#20242b]">{formatShortDate(row.date)}</span>
                      <span className="text-[#626a76] ml-2">
                        {row.reason || row.status}
                        {row.bookingRef ? ` (${row.bookingRef})` : ''}
                      </span>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10.5px] font-semibold uppercase ${
                        row.status === 'blocked'
                          ? 'bg-[#ffedd5] text-[#9a3412]'
                          : 'bg-[#fee2e2] text-[#991b1b]'
                      }`}
                    >
                      {row.status}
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

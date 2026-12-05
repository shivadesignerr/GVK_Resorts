import React, { useState, useEffect, useCallback } from 'react';
import {
  Search,
  Download,
  Plus,
  Eye,
  X,
  CreditCard,
  Ban,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { adminFetch, formatDateTimeIST, formatINR, formatShortDate } from '../api';
import type {
  BookingRecord,
  BookingStatus,
  InternalNoteRecord,
  PaymentRecord,
  PaymentStatus,
} from '../types';

interface BookingsSectionProps {
  initialBookingRef?: string;
  onClearInitialBookingRef?: () => void;
  onDataChanged?: () => void;
}

const BOOKING_STATUS_OPTIONS: BookingStatus[] = ['Pending', 'Confirmed', 'Cancelled', 'Completed'];
const PAYMENT_STATUS_OPTIONS: PaymentStatus[] = [
  'Unpaid',
  'Advance Paid',
  'Fully Paid',
  'Partially Refunded',
  'Refunded',
];

const statusBadge: Record<string, string> = {
  Confirmed: 'bg-[#dcfce7] text-[#166534] border-[#bbf7d0]',
  Pending: 'bg-[#ffedd5] text-[#c2410c] border-[#fed7aa]',
  Cancelled: 'bg-[#fee2e2] text-[#b91c1c] border-[#fecaca]',
  Completed: 'bg-[#e0e7ff] text-[#1e3a8a] border-[#c7d2fe]',
  Unpaid: 'bg-[#fee2e2] text-[#991b1b] border-[#fecaca]',
  'Advance Paid': 'bg-[#fef3c7] text-[#92400e] border-[#fde68a]',
  'Fully Paid': 'bg-[#dcfce7] text-[#166534] border-[#bbf7d0]',
  'Partially Refunded': 'bg-[#ffedd5] text-[#9a3412] border-[#fed7aa]',
  Refunded: 'bg-[#f3f4f6] text-[#374151] border-[#d1d5db]',
};

export default function BookingsSection({
  initialBookingRef,
  onClearInitialBookingRef,
  onDataChanged,
}: BookingsSectionProps) {
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Search & filters
  const [searchQ, setSearchQ] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [expFilter, setExpFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [payFilter, setPayFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('created_desc');

  // Booking detail modal
  const [detailBooking, setDetailBooking] = useState<BookingRecord | null>(null);
  const [detailPayments, setDetailPayments] = useState<PaymentRecord[]>([]);
  const [detailNotes, setDetailNotes] = useState<InternalNoteRecord[]>([]);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState('');
  const [detailFeedback, setDetailFeedback] = useState('');

  // Detail mutation forms
  const [nextStatus, setNextStatus] = useState<BookingStatus>('Confirmed');
  const [cancelReason, setCancelReason] = useState('');
  const [refundAction, setRefundAction] = useState<'retain' | 'full_refund' | 'partial_refund'>('retain');
  const [partialRefundAmt, setPartialRefundAmt] = useState('');
  const [addPaymentAmt, setAddPaymentAmt] = useState('');
  const [addPaymentMethod, setAddPaymentMethod] = useState('upi');
  const [addPaymentNote, setAddPaymentNote] = useState('');
  const [newInternalNote, setNewInternalNote] = useState('');
  const [savingDetail, setSavingDetail] = useState(false);

  // Manual Booking Modal
  const [showManualModal, setShowManualModal] = useState(false);
  const [manualForm, setManualForm] = useState({
    guestName: '',
    phone: '',
    email: '',
    experienceId: 'day-outing',
    date: '',
    daysCount: 1,
    guestCount: 10,
    totalAmount: 15000,
    amountPaid: 7000,
    bookingStatus: 'Confirmed' as BookingStatus,
    paymentMethod: 'cash',
    note: '',
  });
  const [manualError, setManualError] = useState('');
  const [creatingManual, setCreatingManual] = useState(false);

  const buildQueryString = useCallback(() => {
    const params = new URLSearchParams();
    if (searchQ.trim()) params.set('q', searchQ.trim());
    if (dateFilter) params.set('date', dateFilter);
    if (expFilter !== 'ALL') params.set('experienceId', expFilter);
    if (statusFilter !== 'ALL') params.set('bookingStatus', statusFilter);
    if (payFilter !== 'ALL') params.set('paymentStatus', payFilter);
    params.set('sort', sortBy);
    return params.toString();
  }, [searchQ, dateFilter, expFilter, statusFilter, payFilter, sortBy]);

  const loadBookings = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const qs = buildQueryString();
      const data = await adminFetch<{ ok: boolean; bookings: BookingRecord[] }>(
        `/api/admin/bookings?${qs}`
      );
      setBookings(data.bookings || []);
    } catch (err: any) {
      setError(err?.message || 'Failed to load bookings.');
    } finally {
      setLoading(false);
    }
  }, [buildQueryString]);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const openBookingDetail = useCallback(async (bookingRef: string) => {
    setDetailLoading(true);
    setDetailError('');
    setDetailFeedback('');
    setCancelReason('');
    setRefundAction('retain');
    setPartialRefundAmt('');
    setAddPaymentAmt('');
    setAddPaymentNote('');
    setNewInternalNote('');

    try {
      const data = await adminFetch<{
        ok: boolean;
        booking: BookingRecord;
        payments: PaymentRecord[];
        notes: InternalNoteRecord[];
      }>(`/api/admin/bookings/${encodeURIComponent(bookingRef)}`);
      setDetailBooking(data.booking);
      setNextStatus(data.booking.bookingStatus);
      setDetailPayments(data.payments || []);
      setDetailNotes(data.notes || []);
    } catch (err: any) {
      setDetailError(err?.message || 'Failed to load booking details.');
    } finally {
      setDetailLoading(false);
    }
  }, []);

  useEffect(() => {
    if (initialBookingRef) {
      openBookingDetail(initialBookingRef);
      if (onClearInitialBookingRef) onClearInitialBookingRef();
    }
  }, [initialBookingRef, openBookingDetail, onClearInitialBookingRef]);

  const handleUpdateBooking = async (payload: Record<string, any>, successMsg: string) => {
    if (!detailBooking) return;
    setSavingDetail(true);
    setDetailError('');
    setDetailFeedback('');
    try {
      await adminFetch(`/api/admin/bookings/${encodeURIComponent(detailBooking.bookingRef)}`, {
        method: 'PATCH',
        body: JSON.stringify(payload),
      });
      setDetailFeedback(successMsg);
      await openBookingDetail(detailBooking.bookingRef);
      await loadBookings();
      if (onDataChanged) onDataChanged();
    } catch (err: any) {
      setDetailError(err?.message || 'Failed to update booking.');
    } finally {
      setSavingDetail(false);
    }
  };

  const handleCreateManualBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setManualError('');
    setCreatingManual(true);
    try {
      await adminFetch('/api/admin/bookings', {
        method: 'POST',
        body: JSON.stringify(manualForm),
      });
      setShowManualModal(false);
      setManualForm({
        guestName: '',
        phone: '',
        email: '',
        experienceId: 'day-outing',
        date: '',
        daysCount: 1,
        guestCount: 10,
        totalAmount: 15000,
        amountPaid: 7000,
        bookingStatus: 'Confirmed',
        paymentMethod: 'cash',
        note: '',
      });
      await loadBookings();
      if (onDataChanged) onDataChanged();
    } catch (err: any) {
      setManualError(err?.message || 'Could not create manual booking.');
    } finally {
      setCreatingManual(false);
    }
  };

  const expBasePrice: Record<string, number> = {
    'day-outing': 15000,
    celebrations: 50000,
    'overnight-stay': 22000,
  };

  return (
    <div className="space-y-4">
      {/* Search, Filters & Actions Bar */}
      <div className="bg-white border border-[#d9dde3] rounded-[6px] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-[230px]">
            <Search className="size-4 text-[#626a76] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQ}
              onChange={(e) => setSearchQ(e.target.value)}
              placeholder="Search by customer name, booking ID, or phone..."
              className="w-full pl-9 pr-3 py-2 border border-[#d9dde3] focus:border-[#7c510a] rounded-[4px] bg-[#faf9f5] text-[13.5px] outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`/api/admin/bookings/export?${buildQueryString()}`}
              className="px-3.5 py-2 border border-[#d9dde3] hover:border-[#7c510a] text-[#20242b] text-[12.5px] font-medium rounded-[4px] no-underline flex items-center gap-1.5 bg-white"
            >
              <Download className="size-3.5 text-[#7c510a]" />
              <span>Export CSV</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setManualError('');
                setShowManualModal(true);
              }}
              className="px-3.5 py-2 bg-[#182653] hover:bg-[#7c510a] text-white text-[12.5px] font-medium rounded-[4px] cursor-pointer flex items-center gap-1.5"
            >
              <Plus className="size-3.5" />
              <span>Add Manual Booking</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            aria-label="Filter by booking date"
            className="border border-[#d9dde3] rounded-[4px] px-2.5 py-1.5 text-[12.5px] bg-[#faf9f5]"
          />

          <select
            value={expFilter}
            onChange={(e) => setExpFilter(e.target.value)}
            aria-label="Filter by experience type"
            className="border border-[#d9dde3] rounded-[4px] px-2.5 py-1.5 text-[12.5px] bg-[#faf9f5]"
          >
            <option value="ALL">All Experiences</option>
            <option value="day-outing">Day Outing</option>
            <option value="celebrations">Birthdays & Celebrations</option>
            <option value="overnight-stay">Overnight Stay</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by booking status"
            className="border border-[#d9dde3] rounded-[4px] px-2.5 py-1.5 text-[12.5px] bg-[#faf9f5]"
          >
            <option value="ALL">All Booking Statuses</option>
            {BOOKING_STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            value={payFilter}
            onChange={(e) => setPayFilter(e.target.value)}
            aria-label="Filter by payment status"
            className="border border-[#d9dde3] rounded-[4px] px-2.5 py-1.5 text-[12.5px] bg-[#faf9f5]"
          >
            <option value="ALL">All Payment Statuses</option>
            {PAYMENT_STATUS_OPTIONS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort bookings"
            className="border border-[#d9dde3] rounded-[4px] px-2.5 py-1.5 text-[12.5px] bg-[#faf9f5]"
          >
            <option value="created_desc">Newest Created First</option>
            <option value="date_asc">Stay Date: Earliest First</option>
            <option value="date_desc">Stay Date: Latest First</option>
            <option value="created_asc">Oldest Created First</option>
          </select>
        </div>
      </div>

      {error && (
        <div className="p-3 bg-[#fef2f2] border border-[#fecaca] rounded-[4px] text-[#b91c1c] text-[13px]">
          {error}
        </div>
      )}

      {/* Bookings Data Table */}
      <div className="bg-white border border-[#d9dde3] rounded-[6px] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[12.5px]">
            <thead className="bg-[#f7f5ef] border-b border-[#d9dde3] text-[11px] uppercase tracking-wider text-[#626a76]">
              <tr>
                <th className="py-3 px-3.5 font-semibold">Booking ID</th>
                <th className="py-3 px-3.5 font-semibold">Customer</th>
                <th className="py-3 px-3.5 font-semibold">Experience</th>
                <th className="py-3 px-3.5 font-semibold">Booking Date</th>
                <th className="py-3 px-3.5 font-semibold">Guests</th>
                <th className="py-3 px-3.5 font-semibold">Total</th>
                <th className="py-3 px-3.5 font-semibold">Paid</th>
                <th className="py-3 px-3.5 font-semibold">Balance</th>
                <th className="py-3 px-3.5 font-semibold">Payment Status</th>
                <th className="py-3 px-3.5 font-semibold">Booking Status</th>
                <th className="py-3 px-3.5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={11} className="py-10 text-center text-[#626a76]">
                    Loading bookings...
                  </td>
                </tr>
              ) : bookings.length === 0 ? (
                <tr>
                  <td colSpan={11} className="py-10 text-center text-[#626a76]">
                    No bookings match the selected filters.
                  </td>
                </tr>
              ) : (
                bookings.map((b) => (
                  <tr key={b.bookingRef || b._id} className="border-b border-[#f0ede6] hover:bg-[#faf9f5]">
                    <td className="py-3 px-3.5 whitespace-nowrap font-mono font-semibold text-[#7c510a]">
                      {b.bookingRef}
                      <div className="text-[10.5px] font-sans font-normal text-[#626a76]">
                        {formatShortDate(b.createdAt)}
                      </div>
                    </td>
                    <td className="py-3 px-3.5">
                      <div className="font-medium text-[#20242b]">{b.guestName}</div>
                      <div className="text-[11px] text-[#4f5661]">{b.phone}</div>
                      <div className="text-[11px] text-[#626a76]">{b.email}</div>
                    </td>
                    <td className="py-3 px-3.5 whitespace-nowrap text-[#20242b]">
                      <div>{b.experienceTitle}</div>
                      <div className="text-[11px] text-[#626a76]">{b.duration}</div>
                    </td>
                    <td className="py-3 px-3.5 whitespace-nowrap text-[#20242b]">
                      {formatShortDate(b.date)}
                      {b.daysCount > 1 && (
                        <div className="text-[11px] text-[#626a76]">to {formatShortDate(b.endDate)}</div>
                      )}
                    </td>
                    <td className="py-3 px-3.5 whitespace-nowrap text-[#4f5661]">{b.guestCount}</td>
                    <td className="py-3 px-3.5 whitespace-nowrap font-medium text-[#20242b]">
                      {formatINR(b.totalAmount)}
                    </td>
                    <td className="py-3 px-3.5 whitespace-nowrap font-medium text-[#166534]">
                      {formatINR(b.amountPaid)}
                    </td>
                    <td className="py-3 px-3.5 whitespace-nowrap text-[#4f5661]">
                      {formatINR(b.remainingAmount)}
                    </td>
                    <td className="py-3 px-3.5 whitespace-nowrap">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-medium border ${
                          statusBadge[b.paymentStatus] || ''
                        }`}
                      >
                        {b.paymentStatus}
                      </span>
                    </td>
                    <td className="py-3 px-3.5 whitespace-nowrap">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-medium border ${
                          statusBadge[b.bookingStatus] || ''
                        }`}
                      >
                        {b.bookingStatus}
                      </span>
                    </td>
                    <td className="py-3 px-3.5 whitespace-nowrap text-right">
                      <button
                        type="button"
                        onClick={() => openBookingDetail(b.bookingRef)}
                        className="px-2.5 py-1 border border-[#d9dde3] hover:border-[#7c510a] text-[#20242b] rounded-[3px] text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer bg-white"
                      >
                        <Eye className="size-3.5 text-[#7c510a]" />
                        <span>Manage</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* BOOKING DETAILS & ACTIONS MODAL */}
      {(detailBooking || detailLoading) && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-[#d9dde3] rounded-[6px] max-w-[780px] w-full max-h-[90vh] flex flex-col shadow-xl">
            <div className="px-5 py-4 border-b border-[#d9dde3] flex items-center justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#7c510a] font-semibold">
                  Booking Record
                </p>
                <h3 className="font-['Playfair_Display',Georgia,serif] text-[20px] text-[#20242b]">
                  {detailBooking ? `${detailBooking.bookingRef} · ${detailBooking.guestName}` : 'Loading...'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDetailBooking(null)}
                className="p-1.5 text-[#626a76] hover:text-[#20242b] cursor-pointer"
                aria-label="Close booking details"
              >
                <X className="size-5" />
              </button>
            </div>

            {detailLoading || !detailBooking ? (
              <div className="p-8 text-center text-[#626a76] text-[14px]">Loading booking details...</div>
            ) : (
              <div className="p-5 overflow-y-auto space-y-5 text-[13px]">
                {detailError && (
                  <div className="p-3 bg-[#fef2f2] border border-[#fecaca] rounded-[4px] text-[#b91c1c] flex items-start gap-2">
                    <AlertCircle className="size-4 shrink-0 mt-0.5" />
                    <span>{detailError}</span>
                  </div>
                )}
                {detailFeedback && (
                  <div className="p-3 bg-[#f0fdf4] border border-[#bbf7d0] rounded-[4px] text-[#166534] flex items-center gap-2">
                    <CheckCircle2 className="size-4 shrink-0" />
                    <span>{detailFeedback}</span>
                  </div>
                )}

                {/* Summary Info Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-[4px] bg-[#faf9f5] border border-[#e8e4db]">
                  <div>
                    <div className="text-[11px] text-[#626a76] uppercase">Customer</div>
                    <div className="font-semibold text-[#20242b] mt-0.5">{detailBooking.guestName}</div>
                    <div className="text-[#4f5661]">{detailBooking.phone}</div>
                    <div className="text-[#626a76] text-[12px]">{detailBooking.email}</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#626a76] uppercase">Reservation</div>
                    <div className="font-semibold text-[#20242b] mt-0.5">{detailBooking.experienceTitle}</div>
                    <div className="text-[#4f5661]">
                      {formatShortDate(detailBooking.date)}{' '}
                      {detailBooking.daysCount > 1 ? `→ ${formatShortDate(detailBooking.endDate)}` : ''}
                    </div>
                    <div className="text-[#626a76] text-[12px]">
                      {detailBooking.duration} · {detailBooking.guestCount} Guests · Source: {detailBooking.source}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#626a76] uppercase">Financial Summary</div>
                    <div className="font-semibold text-[#20242b] mt-0.5">
                      Total: {formatINR(detailBooking.totalAmount)}
                    </div>
                    <div className="text-[#166534] font-medium">
                      Paid: {formatINR(detailBooking.amountPaid)} ({detailBooking.paymentStatus})
                    </div>
                    <div className="text-[#4f5661]">
                      Remaining: {formatINR(detailBooking.remainingAmount)}
                    </div>
                  </div>
                </div>

                {detailBooking.cancellationReason && (
                  <div className="p-3 rounded-[4px] bg-[#fef2f2] border border-[#fecaca] text-[#991b1b]">
                    <strong>Cancellation Reason:</strong> {detailBooking.cancellationReason}{' '}
                    {detailBooking.cancelledBy ? `(by ${detailBooking.cancelledBy})` : ''}
                  </div>
                )}

                {/* Update Booking Status / Cancel */}
                <div className="border border-[#d9dde3] rounded-[4px] p-4 space-y-3">
                  <h4 className="font-['Playfair_Display',Georgia,serif] text-[16px] text-[#20242b] font-medium">
                    Update Booking Status
                  </h4>
                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={nextStatus}
                      onChange={(e) => setNextStatus(e.target.value as BookingStatus)}
                      className="border border-[#d9dde3] rounded-[4px] px-3 py-2 text-[13px] bg-[#faf9f5]"
                    >
                      {BOOKING_STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>

                    {nextStatus !== 'Cancelled' ? (
                      <button
                        type="button"
                        disabled={savingDetail || nextStatus === detailBooking.bookingStatus}
                        onClick={() =>
                          handleUpdateBooking(
                            { bookingStatus: nextStatus },
                            `Booking status updated to ${nextStatus}.`
                          )
                        }
                        className="px-4 py-2 bg-[#182653] hover:bg-[#7c510a] disabled:opacity-50 text-white text-[12.5px] font-medium rounded-[4px] cursor-pointer"
                      >
                        Save Status
                      </button>
                    ) : (
                      <div className="w-full space-y-2.5 pt-2 border-t border-[#f0ede6]">
                        <input
                          type="text"
                          value={cancelReason}
                          onChange={(e) => setCancelReason(e.target.value)}
                          placeholder="Required cancellation reason (e.g. Customer requested reschedule)"
                          className="w-full border border-[#d9dde3] rounded-[4px] px-3 py-2 text-[13px] bg-[#faf9f5]"
                        />
                        {detailBooking.amountPaid > 0 && (
                          <div className="flex flex-wrap items-center gap-3 text-[12.5px]">
                            <span className="font-medium text-[#20242b]">Payment / Refund Action:</span>
                            <select
                              value={refundAction}
                              onChange={(e) => setRefundAction(e.target.value as any)}
                              className="border border-[#d9dde3] rounded-[4px] px-2.5 py-1.5 bg-white"
                            >
                              <option value="retain">Retain Paid Amount (Non-refundable)</option>
                              <option value="full_refund">
                                Issue Full Refund ({formatINR(detailBooking.amountPaid)})
                              </option>
                              <option value="partial_refund">Issue Partial Refund</option>
                            </select>
                            {refundAction === 'partial_refund' && (
                              <input
                                type="number"
                                min={1}
                                max={detailBooking.amountPaid}
                                value={partialRefundAmt}
                                onChange={(e) => setPartialRefundAmt(e.target.value)}
                                placeholder="Refund ₹"
                                className="w-28 border border-[#d9dde3] rounded-[4px] px-2.5 py-1.5"
                              />
                            )}
                          </div>
                        )}
                        <button
                          type="button"
                          disabled={savingDetail || cancelReason.trim().length < 3}
                          onClick={() =>
                            handleUpdateBooking(
                              {
                                bookingStatus: 'Cancelled',
                                cancellationReason: cancelReason.trim(),
                                refundAction: detailBooking.amountPaid > 0 ? refundAction : undefined,
                                refundAmount:
                                  refundAction === 'partial_refund' ? Number(partialRefundAmt) : undefined,
                              },
                              'Booking cancelled cleanly and future dates released.'
                            )
                          }
                          className="px-4 py-2 bg-[#b91c1c] hover:bg-[#991b1b] disabled:opacity-50 text-white text-[12.5px] font-medium rounded-[4px] cursor-pointer inline-flex items-center gap-1.5"
                        >
                          <Ban className="size-3.5" />
                          <span>Confirm Booking Cancellation</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Record Additional Payment (Audit-safe) */}
                {detailBooking.remainingAmount > 0 && detailBooking.bookingStatus !== 'Cancelled' && (
                  <div className="border border-[#d9dde3] rounded-[4px] p-4 space-y-3">
                    <h4 className="font-['Playfair_Display',Georgia,serif] text-[16px] text-[#20242b] font-medium flex items-center gap-2">
                      <CreditCard className="size-4 text-[#7c510a]" />
                      <span>Record Balance Payment</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                      <input
                        type="number"
                        min={1}
                        max={detailBooking.remainingAmount}
                        value={addPaymentAmt}
                        onChange={(e) => setAddPaymentAmt(e.target.value)}
                        placeholder={`Max ₹${detailBooking.remainingAmount}`}
                        className="border border-[#d9dde3] rounded-[4px] px-3 py-2 bg-[#faf9f5]"
                      />
                      <select
                        value={addPaymentMethod}
                        onChange={(e) => setAddPaymentMethod(e.target.value)}
                        className="border border-[#d9dde3] rounded-[4px] px-3 py-2 bg-[#faf9f5]"
                      >
                        <option value="upi">UPI</option>
                        <option value="cash">Cash at Resort</option>
                        <option value="card">Card</option>
                        <option value="netbanking">Bank Transfer</option>
                      </select>
                      <input
                        type="text"
                        value={addPaymentNote}
                        onChange={(e) => setAddPaymentNote(e.target.value)}
                        placeholder="Receipt / note"
                        className="border border-[#d9dde3] rounded-[4px] px-3 py-2 bg-[#faf9f5]"
                      />
                      <button
                        type="button"
                        disabled={savingDetail || !Number(addPaymentAmt)}
                        onClick={() =>
                          handleUpdateBooking(
                            {
                              recordPayment: {
                                amount: Number(addPaymentAmt),
                                method: addPaymentMethod,
                                note: addPaymentNote || 'Balance collected',
                              },
                            },
                            `Recorded payment of ${formatINR(Number(addPaymentAmt))}.`
                          )
                        }
                        className="px-3 py-2 bg-[#166534] hover:bg-[#14532d] disabled:opacity-50 text-white text-[12.5px] font-medium rounded-[4px] cursor-pointer"
                      >
                        Record Payment
                      </button>
                    </div>
                  </div>
                )}

                {/* Recorded Payment Transactions + Internal Notes */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="border border-[#d9dde3] rounded-[4px] p-4">
                    <h4 className="font-semibold text-[#20242b] mb-2">
                      Payment Transactions ({detailPayments.length})
                    </h4>
                    {detailPayments.length === 0 ? (
                      <p className="text-[12px] text-[#626a76]">No payment transactions recorded.</p>
                    ) : (
                      <div className="space-y-2 max-h-[160px] overflow-y-auto">
                        {detailPayments.map((p) => (
                          <div key={p.paymentId} className="p-2 rounded bg-[#faf9f5] border border-[#e8e4db] text-[12px]">
                            <div className="flex justify-between font-medium">
                              <span className={p.type === 'refund' ? 'text-[#b91c1c]' : 'text-[#166534]'}>
                                {p.type === 'refund' ? '-' : '+'}
                                {formatINR(p.amount)} ({p.method})
                              </span>
                              <span className="font-mono text-[11px] text-[#626a76]">{p.transactionId}</span>
                            </div>
                            <div className="text-[11px] text-[#626a76] mt-0.5">
                              {p.note} · {formatDateTimeIST(p.createdAt)}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="border border-[#d9dde3] rounded-[4px] p-4 space-y-2">
                    <h4 className="font-semibold text-[#20242b]">Internal Notes</h4>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newInternalNote}
                        onChange={(e) => setNewInternalNote(e.target.value)}
                        placeholder="Add staff note..."
                        className="flex-1 border border-[#d9dde3] rounded-[4px] px-2.5 py-1.5 text-[12.5px] bg-[#faf9f5]"
                      />
                      <button
                        type="button"
                        disabled={savingDetail || !newInternalNote.trim()}
                        onClick={() =>
                          handleUpdateBooking({ internalNote: newInternalNote.trim() }, 'Internal note saved.')
                        }
                        className="px-3 py-1.5 bg-[#20242b] text-white text-[12px] rounded-[4px] cursor-pointer disabled:opacity-50"
                      >
                        Add
                      </button>
                    </div>
                    <div className="space-y-1.5 max-h-[120px] overflow-y-auto">
                      {detailNotes.map((n) => (
                        <div key={n.noteId} className="p-2 rounded bg-[#faf9f5] border border-[#e8e4db] text-[12px]">
                          <p className="text-[#20242b]">{n.content}</p>
                          <p className="text-[10.5px] text-[#626a76]">
                            {n.authorUsername} · {formatDateTimeIST(n.createdAt)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MANUAL BOOKING MODAL */}
      {showManualModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-[#d9dde3] rounded-[6px] max-w-[580px] w-full max-h-[90vh] flex flex-col shadow-xl">
            <div className="px-5 py-4 border-b border-[#d9dde3] flex items-center justify-between">
              <h3 className="font-['Playfair_Display',Georgia,serif] text-[20px] text-[#20242b]">
                Add Manual Booking
              </h3>
              <button
                type="button"
                onClick={() => setShowManualModal(false)}
                className="p-1 text-[#626a76] hover:text-[#20242b] cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>
            <form onSubmit={handleCreateManualBooking} className="p-5 overflow-y-auto space-y-3 text-[13px]">
              {manualError && (
                <div className="p-3 bg-[#fef2f2] border border-[#fecaca] text-[#b91c1c] rounded-[4px]">
                  {manualError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium mb-1">Customer Name *</label>
                  <input
                    type="text"
                    required
                    value={manualForm.guestName}
                    onChange={(e) => setManualForm({ ...manualForm, guestName: e.target.value })}
                    className="w-full border border-[#d9dde3] rounded-[4px] px-3 py-2 bg-[#faf9f5]"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={manualForm.phone}
                    onChange={(e) => setManualForm({ ...manualForm, phone: e.target.value })}
                    placeholder="10-digit mobile"
                    className="w-full border border-[#d9dde3] rounded-[4px] px-3 py-2 bg-[#faf9f5]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium mb-1">Email Address</label>
                  <input
                    type="email"
                    value={manualForm.email}
                    onChange={(e) => setManualForm({ ...manualForm, email: e.target.value })}
                    className="w-full border border-[#d9dde3] rounded-[4px] px-3 py-2 bg-[#faf9f5]"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">Experience Type</label>
                  <select
                    value={manualForm.experienceId}
                    onChange={(e) => {
                      const id = e.target.value;
                      const unit = expBasePrice[id] || 15000;
                      setManualForm({
                        ...manualForm,
                        experienceId: id,
                        totalAmount: unit * manualForm.daysCount,
                      });
                    }}
                    className="w-full border border-[#d9dde3] rounded-[4px] px-3 py-2 bg-[#faf9f5]"
                  >
                    <option value="day-outing">Day Outing (₹15,000)</option>
                    <option value="celebrations">Birthdays & Celebrations (₹50,000)</option>
                    <option value="overnight-stay">Overnight Stay (₹22,000)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-medium mb-1">Check-in Date *</label>
                  <input
                    type="date"
                    required
                    value={manualForm.date}
                    onChange={(e) => setManualForm({ ...manualForm, date: e.target.value })}
                    className="w-full border border-[#d9dde3] rounded-[4px] px-3 py-2 bg-[#faf9f5]"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">Days</label>
                  <input
                    type="number"
                    min={1}
                    max={30}
                    value={manualForm.daysCount}
                    onChange={(e) => {
                      const days = Math.max(1, Number(e.target.value) || 1);
                      const unit = expBasePrice[manualForm.experienceId] || 15000;
                      setManualForm({
                        ...manualForm,
                        daysCount: days,
                        totalAmount: unit * days,
                      });
                    }}
                    className="w-full border border-[#d9dde3] rounded-[4px] px-3 py-2 bg-[#faf9f5]"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">Guests</label>
                  <input
                    type="number"
                    min={1}
                    max={250}
                    value={manualForm.guestCount}
                    onChange={(e) =>
                      setManualForm({ ...manualForm, guestCount: Math.max(1, Number(e.target.value) || 1) })
                    }
                    className="w-full border border-[#d9dde3] rounded-[4px] px-3 py-2 bg-[#faf9f5]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-medium mb-1">Total Amount (₹)</label>
                  <input
                    type="number"
                    min={0}
                    value={manualForm.totalAmount}
                    onChange={(e) =>
                      setManualForm({ ...manualForm, totalAmount: Number(e.target.value) || 0 })
                    }
                    className="w-full border border-[#d9dde3] rounded-[4px] px-3 py-2 bg-[#faf9f5]"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">Amount Paid (₹)</label>
                  <input
                    type="number"
                    min={0}
                    value={manualForm.amountPaid}
                    onChange={(e) =>
                      setManualForm({ ...manualForm, amountPaid: Number(e.target.value) || 0 })
                    }
                    className="w-full border border-[#d9dde3] rounded-[4px] px-3 py-2 bg-[#faf9f5]"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">Booking Status</label>
                  <select
                    value={manualForm.bookingStatus}
                    onChange={(e) =>
                      setManualForm({ ...manualForm, bookingStatus: e.target.value as BookingStatus })
                    }
                    className="w-full border border-[#d9dde3] rounded-[4px] px-3 py-2 bg-[#faf9f5]"
                  >
                    <option value="Confirmed">Confirmed</option>
                    <option value="Pending">Pending Hold</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-medium mb-1">Internal Note (optional)</label>
                <input
                  type="text"
                  value={manualForm.note}
                  onChange={(e) => setManualForm({ ...manualForm, note: e.target.value })}
                  placeholder="Walk-in / direct phone reservation"
                  className="w-full border border-[#d9dde3] rounded-[4px] px-3 py-2 bg-[#faf9f5]"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowManualModal(false)}
                  className="px-4 py-2 border border-[#d9dde3] rounded-[4px] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creatingManual}
                  className="px-5 py-2 bg-[#182653] hover:bg-[#7c510a] text-white font-medium rounded-[4px] cursor-pointer disabled:opacity-60"
                >
                  {creatingManual ? 'Saving...' : 'Create Booking'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

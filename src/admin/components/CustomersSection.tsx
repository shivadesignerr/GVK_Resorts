import React, { useState, useEffect, useCallback } from 'react';
import { Search, Eye, X, CheckCircle2 } from 'lucide-react';
import { adminFetch, formatDateTimeIST, formatINR, formatShortDate } from '../api';
import type { BookingRecord, CustomerRecord, EnquiryRecord, PaymentRecord } from '../types';

interface CustomersSectionProps {
  onOpenBookingRef?: (ref: string) => void;
}

export default function CustomersSection({ onOpenBookingRef }: CustomersSectionProps) {
  const [customers, setCustomers] = useState<CustomerRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQ, setSearchQ] = useState('');

  const [profile, setProfile] = useState<{
    customer: CustomerRecord;
    bookings: BookingRecord[];
    enquiries: EnquiryRecord[];
    payments: PaymentRecord[];
  } | null>(null);
  const [editNotes, setEditNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');

  const loadCustomers = useCallback(async () => {
    setLoading(true);
    try {
      const qs = searchQ.trim() ? `?q=${encodeURIComponent(searchQ.trim())}` : '';
      const data = await adminFetch<{ ok: boolean; customers: CustomerRecord[] }>(
        `/api/admin/customers${qs}`
      );
      setCustomers(data.customers || []);
    } finally {
      setLoading(false);
    }
  }, [searchQ]);

  useEffect(() => {
    loadCustomers();
  }, [loadCustomers]);

  const openProfile = async (customerId: string) => {
    setFeedback('');
    const data = await adminFetch<{
      ok: boolean;
      customer: CustomerRecord;
      bookings: BookingRecord[];
      enquiries: EnquiryRecord[];
      payments: PaymentRecord[];
    }>(`/api/admin/customers/${encodeURIComponent(customerId)}`);
    setProfile(data);
    setEditNotes(data.customer.notes || '');
  };

  const handleSaveNotes = async () => {
    if (!profile) return;
    setSaving(true);
    setFeedback('');
    try {
      await adminFetch(`/api/admin/customers/${encodeURIComponent(profile.customer.customerId)}`, {
        method: 'PATCH',
        body: JSON.stringify({ notes: editNotes }),
      });
      setFeedback('Customer notes updated.');
      await openProfile(profile.customer.customerId);
      await loadCustomers();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-white border border-[#d9dde3] rounded-[6px] p-4">
        <div className="relative max-w-[440px]">
          <Search className="size-4 text-[#626a76] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQ}
            onChange={(e) => setSearchQ(e.target.value)}
            placeholder="Search customers by name, phone, or email..."
            className="w-full pl-9 pr-3 py-2 border border-[#d9dde3] focus:border-[#7c510a] rounded-[4px] bg-[#faf9f5] text-[13.5px] outline-none"
          />
        </div>
      </div>

      <div className="bg-white border border-[#d9dde3] rounded-[6px] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[12.5px]">
            <thead className="bg-[#f7f5ef] border-b border-[#d9dde3] text-[11px] uppercase tracking-wider text-[#626a76]">
              <tr>
                <th className="py-3 px-4 font-semibold">Customer Name</th>
                <th className="py-3 px-4 font-semibold">Phone</th>
                <th className="py-3 px-4 font-semibold">Email</th>
                <th className="py-3 px-4 font-semibold">Total Bookings</th>
                <th className="py-3 px-4 font-semibold">Last Booking Date</th>
                <th className="py-3 px-4 font-semibold">Enquiries</th>
                <th className="py-3 px-4 font-semibold text-right">Profile</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-[#626a76]">
                    Loading customer directory...
                  </td>
                </tr>
              ) : customers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-[#626a76]">
                    No customer records found.
                  </td>
                </tr>
              ) : (
                customers.map((c) => (
                  <tr key={c.customerId} className="border-b border-[#f0ede6] hover:bg-[#faf9f5]">
                    <td className="py-3 px-4 font-medium text-[#20242b]">
                      {c.fullName}
                      <div className="text-[11px] font-mono text-[#7c510a]">{c.customerId}</div>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap text-[#4f5661]">{c.primaryPhone || '—'}</td>
                    <td className="py-3 px-4 text-[#4f5661]">{c.primaryEmail || '—'}</td>
                    <td className="py-3 px-4 font-semibold text-[#20242b]">{c.totalBookings}</td>
                    <td className="py-3 px-4 whitespace-nowrap text-[#4f5661]">
                      {c.lastBookingDate ? formatShortDate(c.lastBookingDate) : '—'}
                    </td>
                    <td className="py-3 px-4 text-[#4f5661]">{c.totalEnquiries}</td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => openProfile(c.customerId)}
                        className="px-3 py-1 border border-[#d9dde3] hover:border-[#7c510a] rounded-[3px] bg-white text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Eye className="size-3.5 text-[#7c510a]" />
                        <span>View Profile</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Profile Modal */}
      {profile && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-[#d9dde3] rounded-[6px] max-w-[760px] w-full max-h-[90vh] flex flex-col shadow-xl">
            <div className="px-5 py-4 border-b border-[#d9dde3] flex items-center justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#7c510a] font-semibold">
                  {profile.customer.customerId}
                </p>
                <h3 className="font-['Playfair_Display',Georgia,serif] text-[20px] text-[#20242b]">
                  {profile.customer.fullName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setProfile(null)}
                className="p-1 text-[#626a76] hover:text-[#20242b] cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-5 text-[13px]">
              {feedback && (
                <div className="p-2.5 rounded bg-[#f0fdf4] border border-[#bbf7d0] text-[#166534] flex items-center gap-2">
                  <CheckCircle2 className="size-4" />
                  <span>{feedback}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-[#faf9f5] border border-[#e8e4db] rounded-[4px]">
                <div>
                  <div className="text-[11px] uppercase text-[#626a76]">Contact Numbers</div>
                  <div className="font-medium text-[#20242b] mt-1">
                    {(profile.customer.phones?.length ? profile.customer.phones : [profile.customer.primaryPhone]).filter(Boolean).join(', ') || '—'}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] uppercase text-[#626a76]">Email Addresses</div>
                  <div className="font-medium text-[#20242b] mt-1">
                    {(profile.customer.emails?.length ? profile.customer.emails : [profile.customer.primaryEmail]).filter(Boolean).join(', ') || '—'}
                  </div>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#20242b] mb-1.5">Customer Notes</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    placeholder="Preferences, VIP notes, special requests..."
                    className="flex-1 border border-[#d9dde3] rounded-[4px] px-3 py-2 bg-[#faf9f5]"
                  />
                  <button
                    type="button"
                    disabled={saving}
                    onClick={handleSaveNotes}
                    className="px-4 py-2 bg-[#182653] hover:bg-[#7c510a] text-white rounded-[4px] font-medium cursor-pointer"
                  >
                    Save Note
                  </button>
                </div>
              </div>

              <div>
                <h4 className="font-['Playfair_Display',Georgia,serif] text-[16px] text-[#20242b] mb-2">
                  Booking History ({profile.bookings.length})
                </h4>
                {profile.bookings.length === 0 ? (
                  <p className="text-[#626a76]">No bookings linked to this customer.</p>
                ) : (
                  <div className="space-y-2">
                    {profile.bookings.map((b) => (
                      <div key={b.bookingRef} className="p-3 border border-[#e8e4db] rounded-[4px] flex items-center justify-between gap-2">
                        <div>
                          <span className="font-mono font-semibold text-[#7c510a]">{b.bookingRef}</span>
                          <span className="ml-2 font-medium text-[#20242b]">{b.experienceTitle}</span>
                          <div className="text-[12px] text-[#626a76]">
                            {formatShortDate(b.date)} · {b.bookingStatus} · Paid {formatINR(b.amountPaid)}
                          </div>
                        </div>
                        {onOpenBookingRef && (
                          <button
                            type="button"
                            onClick={() => {
                              setProfile(null);
                              onOpenBookingRef(b.bookingRef);
                            }}
                            className="text-[12px] text-[#182653] hover:underline cursor-pointer"
                          >
                            Open Booking →
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h4 className="font-['Playfair_Display',Georgia,serif] text-[16px] text-[#20242b] mb-2">
                  Enquiry History ({profile.enquiries.length})
                </h4>
                {profile.enquiries.length === 0 ? (
                  <p className="text-[#626a76]">No enquiries linked to this customer.</p>
                ) : (
                  <div className="space-y-2">
                    {profile.enquiries.map((e) => (
                      <div key={e.enquiryRef || e._id} className="p-3 border border-[#e8e4db] rounded-[4px]">
                        <div className="flex justify-between text-[12px] text-[#626a76]">
                          <span>{e.enquiryType || 'General Enquiry'} · Status: {e.status}</span>
                          <span>{formatDateTimeIST(e.createdAt)}</span>
                        </div>
                        <p className="text-[#20242b] mt-1">{e.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

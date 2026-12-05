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
    <div className="space-y-4 text-[14px]">
      <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-[8px] p-4">
        <div className="relative max-w-[440px]">
          <Search className="size-4 text-[#737373] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQ}
            onChange={(e) => setSearchQ(e.target.value)}
            placeholder="Search customers by name, phone, or email..."
            className="w-full pl-9 pr-3 py-2 border border-[#E5E5E5] focus:border-[#253775] rounded-[6px] bg-[#F5F5F5] text-[14px] outline-none"
          />
        </div>
      </div>

      <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-[8px] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13.5px]">
            <thead className="bg-[#F5F5F5] border-b border-[#E5E5E5] text-[12px] font-medium text-[#737373]">
              <tr>
                <th className="py-3 px-4 font-medium">Customer Name</th>
                <th className="py-3 px-4 font-medium">Phone</th>
                <th className="py-3 px-4 font-medium">Email</th>
                <th className="py-3 px-4 font-medium">Total Bookings</th>
                <th className="py-3 px-4 font-medium">Last Booking Date</th>
                <th className="py-3 px-4 font-medium">Enquiries</th>
                <th className="py-3 px-4 font-medium text-right">Profile</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-[#737373]">
                    Loading customer directory...
                  </td>
                </tr>
              ) : customers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-[#737373]">
                    No customer records found.
                  </td>
                </tr>
              ) : (
                customers.map((c) => (
                  <tr key={c.customerId} className="border-b border-[#E5E5E5] last:border-b-0 hover:bg-[#F5F5F5]">
                    <td className="py-3 px-4 font-medium text-[#20242B]">
                      {c.fullName}
                      <div className="text-[11.5px] font-mono text-[#253775]">{c.customerId}</div>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap text-[#20242B]">{c.primaryPhone || '—'}</td>
                    <td className="py-3 px-4 text-[#737373]">{c.primaryEmail || '—'}</td>
                    <td className="py-3 px-4 font-semibold text-[#20242B]">{c.totalBookings}</td>
                    <td className="py-3 px-4 whitespace-nowrap text-[#737373]">
                      {c.lastBookingDate ? formatShortDate(c.lastBookingDate) : '—'}
                    </td>
                    <td className="py-3 px-4 text-[#737373]">{c.totalEnquiries}</td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => openProfile(c.customerId)}
                        className="px-3 py-1.5 border border-[#E5E5E5] hover:border-[#253775] rounded-[6px] bg-[#FFFFFF] text-[13px] font-medium inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Eye className="size-3.5 text-[#253775]" />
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
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-[8px] max-w-[760px] w-full max-h-[90vh] flex flex-col shadow-xl">
            <div className="px-5 py-4 border-b border-[#E5E5E5] flex items-center justify-between">
              <div>
                <p className="text-[12px] font-medium text-[#253775]">
                  {profile.customer.customerId}
                </p>
                <h3 className="text-[18px] font-semibold text-[#20242B]">
                  {profile.customer.fullName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setProfile(null)}
                className="p-1 text-[#737373] hover:text-[#20242B] cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-5 text-[14px]">
              {feedback && (
                <div className="p-2.5 rounded-[6px] bg-[#F0FDF4] border border-[#16A34A]/30 text-[#16A34A] flex items-center gap-2 text-[13px]">
                  <CheckCircle2 className="size-4" />
                  <span>{feedback}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-[#F5F5F5] border border-[#E5E5E5] rounded-[6px]">
                <div>
                  <div className="text-[12px] font-medium text-[#737373]">Contact Numbers</div>
                  <div className="font-medium text-[#20242B] mt-1">
                    {(profile.customer.phones?.length ? profile.customer.phones : [profile.customer.primaryPhone]).filter(Boolean).join(', ') || '—'}
                  </div>
                </div>
                <div>
                  <div className="text-[12px] font-medium text-[#737373]">Email Addresses</div>
                  <div className="font-medium text-[#20242B] mt-1">
                    {(profile.customer.emails?.length ? profile.customer.emails : [profile.customer.primaryEmail]).filter(Boolean).join(', ') || '—'}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-medium text-[#20242B] mb-1.5">Customer Notes</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    placeholder="Preferences, VIP notes, special requests..."
                    className="flex-1 border border-[#E5E5E5] rounded-[6px] px-3 py-2 bg-[#F5F5F5] text-[14px]"
                  />
                  <button
                    type="button"
                    disabled={saving}
                    onClick={handleSaveNotes}
                    className="px-4 py-2 bg-[#253775] hover:bg-[#1D2B5C] text-[#FFFFFF] text-[14px] rounded-[6px] font-medium cursor-pointer"
                  >
                    Save Note
                  </button>
                </div>
              </div>

              <div>
                <h4 className="text-[16px] font-semibold text-[#20242B] mb-2">
                  Booking History ({profile.bookings.length})
                </h4>
                {profile.bookings.length === 0 ? (
                  <p className="text-[#737373] text-[13px]">No bookings linked to this customer.</p>
                ) : (
                  <div className="space-y-2">
                    {profile.bookings.map((b) => (
                      <div key={b.bookingRef} className="p-3 border border-[#E5E5E5] rounded-[6px] flex items-center justify-between gap-2">
                        <div>
                          <span className="font-mono font-semibold text-[#253775]">{b.bookingRef}</span>
                          <span className="ml-2 font-medium text-[#20242B]">{b.experienceTitle}</span>
                          <div className="text-[12.5px] text-[#737373]">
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
                            className="text-[13px] font-medium text-[#253775] hover:underline cursor-pointer"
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
                <h4 className="text-[16px] font-semibold text-[#20242B] mb-2">
                  Enquiry History ({profile.enquiries.length})
                </h4>
                {profile.enquiries.length === 0 ? (
                  <p className="text-[#737373] text-[13px]">No enquiries linked to this customer.</p>
                ) : (
                  <div className="space-y-2">
                    {profile.enquiries.map((e) => (
                      <div key={e.enquiryRef || e._id} className="p-3 border border-[#E5E5E5] rounded-[6px]">
                        <div className="flex justify-between text-[12px] text-[#737373]">
                          <span>{e.enquiryType || 'General Enquiry'} · Status: {e.status}</span>
                          <span>{formatDateTimeIST(e.createdAt)}</span>
                        </div>
                        <p className="text-[#20242B] mt-1">{e.message}</p>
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

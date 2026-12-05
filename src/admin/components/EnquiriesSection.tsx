import React, { useState, useEffect, useCallback } from 'react';
import { Search, Eye, Trash2, PhoneCall, X, CheckCircle2, MessageSquare } from 'lucide-react';
import { adminFetch, formatDateTimeIST, formatShortDate } from '../api';
import type { EnquiryRecord, EnquiryStatus, EnquiryType } from '../types';

interface EnquiriesSectionProps {
  onNewCountChange?: (count: number) => void;
  onDataChanged?: () => void;
  refreshTrigger?: number;
}

const ENQUIRY_TYPES: EnquiryType[] = [
  'General Enquiry',
  'Resort Information',
  'Booking Assistance',
  'Availability Question',
  'Group Enquiry',
  'Other',
];

const ENQUIRY_STATUSES: EnquiryStatus[] = [
  'New',
  'Contacted',
  'In Progress',
  'Resolved',
  'Closed',
];

const statusPill: Record<string, string> = {
  New: 'bg-[#FFFFFF] text-[#D97706] border-[#D97706]/40',
  Contacted: 'bg-[#FFFFFF] text-[#253775] border-[#253775]/40',
  'In Progress': 'bg-[#FFFFFF] text-[#253775] border-[#253775]/40',
  Resolved: 'bg-[#FFFFFF] text-[#16A34A] border-[#16A34A]/40',
  Closed: 'bg-[#F5F5F5] text-[#737373] border-[#E5E5E5]',
};

export default function EnquiriesSection({
  onNewCountChange,
  onDataChanged,
  refreshTrigger = 0,
}: EnquiriesSectionProps) {
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchQ, setSearchQ] = useState('');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const [selectedEnq, setSelectedEnq] = useState<EnquiryRecord | null>(null);
  const [editStatus, setEditStatus] = useState<EnquiryStatus>('New');
  const [editType, setEditType] = useState<EnquiryType>('General Enquiry');
  const [followUpDate, setFollowUpDate] = useState('');
  const [internalNote, setInternalNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [confirmDeleteRef, setConfirmDeleteRef] = useState<string | null>(null);

  const loadEnquiries = useCallback(async () => {
    setError('');
    try {
      const params = new URLSearchParams();
      if (searchQ.trim()) params.set('q', searchQ.trim());
      if (typeFilter !== 'ALL') params.set('enquiryType', typeFilter);
      if (statusFilter !== 'ALL') params.set('status', statusFilter);

      const data = await adminFetch<{
        ok: boolean;
        newCount: number;
        enquiries: EnquiryRecord[];
      }>(`/api/admin/enquiries?${params.toString()}`);

      setEnquiries(data.enquiries || []);
      if (onNewCountChange) onNewCountChange(data.newCount || 0);
    } catch (err: any) {
      setError(err?.message || 'Failed to load enquiries.');
    } finally {
      setLoading(false);
    }
  }, [searchQ, typeFilter, statusFilter, onNewCountChange]);

  useEffect(() => {
    loadEnquiries();
  }, [loadEnquiries, refreshTrigger]);

  const openModal = (enq: EnquiryRecord) => {
    setSelectedEnq(enq);
    setEditStatus(enq.status);
    setEditType(enq.enquiryType || 'General Enquiry');
    setFollowUpDate(enq.followUpDate || '');
    setInternalNote('');
    setFeedback('');
  };

  const handlePatchEnquiry = async (ref: string, payload: Record<string, any>, msg: string) => {
    setSaving(true);
    setFeedback('');
    setError('');
    try {
      const res = await adminFetch<{ ok: boolean; enquiry: EnquiryRecord }>(
        `/api/admin/enquiries/${encodeURIComponent(ref)}`,
        {
          method: 'PATCH',
          body: JSON.stringify(payload),
        }
      );
      if (selectedEnq && selectedEnq.enquiryRef === ref) {
        setSelectedEnq(res.enquiry);
        setEditStatus(res.enquiry.status);
        setEditType(res.enquiry.enquiryType);
        setFollowUpDate(res.enquiry.followUpDate || '');
        setInternalNote('');
      }
      setFeedback(msg);
      await loadEnquiries();
      if (onDataChanged) onDataChanged();
    } catch (err: any) {
      setError(err?.message || 'Failed to update enquiry.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteEnquiry = async (ref: string) => {
    setSaving(true);
    setError('');
    try {
      await adminFetch(`/api/admin/enquiries/${encodeURIComponent(ref)}`, { method: 'DELETE' });
      setConfirmDeleteRef(null);
      if (selectedEnq?.enquiryRef === ref) setSelectedEnq(null);
      await loadEnquiries();
      if (onDataChanged) onDataChanged();
    } catch (err: any) {
      setError(err?.message || 'Could not delete enquiry.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4 text-[14px]">
      <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-[8px] p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        <div className="md:col-span-6 relative">
          <Search className="size-4 text-[#737373] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQ}
            onChange={(e) => setSearchQ(e.target.value)}
            placeholder="Search by customer name, phone, or enquiry ID..."
            className="w-full pl-9 pr-3 py-2 border border-[#E5E5E5] focus:border-[#253775] rounded-[6px] bg-[#F5F5F5] text-[14px] outline-none"
          />
        </div>
        <div className="md:col-span-3">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            aria-label="Filter by enquiry type"
            className="w-full border border-[#E5E5E5] focus:border-[#253775] rounded-[6px] px-3 py-2 text-[13px] bg-[#F5F5F5] outline-none"
          >
            <option value="ALL">All Enquiry Types</option>
            {ENQUIRY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by enquiry status"
            className="w-full border border-[#E5E5E5] focus:border-[#253775] rounded-[6px] px-3 py-2 text-[13px] bg-[#F5F5F5] outline-none"
          >
            <option value="ALL">All Statuses</option>
            {ENQUIRY_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <div className="p-3 bg-[#FFF5F5] border border-[#FF0008]/30 rounded-[6px] text-[#FF0008] text-[13px] font-medium">
          {error}
        </div>
      )}

      {/* Compact Responsive Table (fits neatly inside 1440px) */}
      <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-[8px] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead className="bg-[#F5F5F5] border-b border-[#E5E5E5] text-[12px] font-medium text-[#737373]">
              <tr>
                <th className="py-2.5 px-2.5 font-medium">Enquiry ID</th>
                <th className="py-2.5 px-2.5 font-medium">Customer</th>
                <th className="py-2.5 px-2.5 font-medium">Type</th>
                <th className="py-2.5 px-2.5 font-medium">Message</th>
                <th className="py-2.5 px-2.5 font-medium">Submitted</th>
                <th className="py-2.5 px-2.5 font-medium">Status</th>
                <th className="py-2.5 px-2.5 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-[#737373]">
                    Loading enquiries...
                  </td>
                </tr>
              ) : enquiries.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-[#737373]">
                    No enquiries match the selected filters.
                  </td>
                </tr>
              ) : (
                enquiries.map((enq) => (
                  <tr key={enq.enquiryRef} className="border-b border-[#E5E5E5] last:border-b-0 hover:bg-[#F5F5F5]">
                    <td className="py-2.5 px-2.5 font-mono text-[12px] font-semibold text-[#253775]">
                      {enq.enquiryRef}
                      {enq.followUpDate && (
                        <div className="text-[11px] font-sans font-normal text-[#737373]">
                          Follow-up: {formatShortDate(enq.followUpDate)}
                        </div>
                      )}
                    </td>
                    <td className="py-2.5 px-2.5 max-w-[180px]">
                      <div className="font-medium text-[#20242B] truncate">{enq.fullName}</div>
                      <div className="text-[12px] text-[#737373]">{enq.phone}</div>
                      <div className="text-[11.5px] text-[#737373] truncate">{enq.email}</div>
                    </td>
                    <td className="py-2.5 px-2.5 max-w-[120px] text-[#737373] text-[12.5px]">
                      {enq.enquiryType || 'General Enquiry'}
                    </td>
                    <td className="py-2.5 px-2.5 max-w-[165px]">
                      <p className="line-clamp-2 text-[#20242B] m-0">{enq.message}</p>
                    </td>
                    <td className="py-2.5 px-2.5 text-[#737373] text-[12px] max-w-[115px]">
                      {formatDateTimeIST(enq.createdAt)}
                    </td>
                    <td className="py-2.5 px-2.5 whitespace-nowrap">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[11.5px] font-medium border ${
                          statusPill[enq.status] || ''
                        }`}
                      >
                        {enq.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-2.5 whitespace-nowrap text-right">
                      <div className="inline-flex items-center gap-1.5">
                        {enq.status === 'New' && (
                          <button
                            type="button"
                            disabled={saving}
                            onClick={() =>
                              handlePatchEnquiry(
                                enq.enquiryRef,
                                { status: 'Contacted' },
                                'Enquiry marked as Contacted.'
                              )
                            }
                            className="px-2.5 py-1 bg-[#253775] hover:bg-[#1D2B5C] text-[#FFFFFF] rounded-[6px] text-[12px] font-medium inline-flex items-center gap-1 cursor-pointer"
                          >
                            <PhoneCall className="size-3" />
                            <span>Mark Contacted</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => openModal(enq)}
                          className="px-2.5 py-1 border border-[#E5E5E5] hover:border-[#253775] bg-[#FFFFFF] text-[#20242B] rounded-[6px] text-[12px] font-medium inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Eye className="size-3.5 text-[#253775]" />
                          <span>Open</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteRef(enq.enquiryRef)}
                          className="p-1.5 border border-[#FF0008]/35 text-[#FF0008] hover:bg-[#FFF5F5] rounded-[6px] cursor-pointer"
                          aria-label={`Delete enquiry ${enq.enquiryRef}`}
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Enquiry Detail Modal */}
      {selectedEnq && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-[8px] max-w-[640px] w-full max-h-[90vh] flex flex-col shadow-xl">
            <div className="px-5 py-4 border-b border-[#E5E5E5] flex items-center justify-between">
              <div>
                <p className="text-[12px] font-medium text-[#253775]">{selectedEnq.enquiryRef}</p>
                <h3 className="text-[18px] font-semibold text-[#20242B]">
                  {selectedEnq.fullName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEnq(null)}
                className="p-1 text-[#737373] hover:text-[#20242B] cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4 text-[14px]">
              {feedback && (
                <div className="p-2.5 rounded-[6px] bg-[#F0FDF4] border border-[#16A34A]/30 text-[#16A34A] flex items-center gap-2 text-[13px]">
                  <CheckCircle2 className="size-4 shrink-0" />
                  <span>{feedback}</span>
                </div>
              )}

              <div className="p-4 rounded-[6px] bg-[#F5F5F5] border border-[#E5E5E5] space-y-1.5">
                <div className="flex flex-wrap justify-between gap-2 text-[13.5px]">
                  <span>
                    <strong>Phone:</strong> {selectedEnq.phone}
                  </span>
                  <span>
                    <strong>Email:</strong> {selectedEnq.email}
                  </span>
                </div>
                <div className="text-[12px] text-[#737373]">
                  Submitted {formatDateTimeIST(selectedEnq.createdAt)}
                </div>
                <div className="pt-2 border-t border-[#E5E5E5] text-[#20242B]">
                  <MessageSquare className="size-3.5 inline mr-1.5 text-[#253775]" />
                  {selectedEnq.message}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[13px] font-medium mb-1">Enquiry Status</label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as EnquiryStatus)}
                    className="w-full border border-[#E5E5E5] rounded-[6px] px-2.5 py-2 bg-[#F5F5F5] text-[14px]"
                  >
                    {ENQUIRY_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[13px] font-medium mb-1">Enquiry Type</label>
                  <select
                    value={editType}
                    onChange={(e) => setEditType(e.target.value as EnquiryType)}
                    className="w-full border border-[#E5E5E5] rounded-[6px] px-2.5 py-2 bg-[#F5F5F5] text-[14px]"
                  >
                    {ENQUIRY_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[13px] font-medium mb-1">Follow-Up Date</label>
                  <input
                    type="date"
                    value={followUpDate}
                    onChange={(e) => setFollowUpDate(e.target.value)}
                    className="w-full border border-[#E5E5E5] rounded-[6px] px-2.5 py-2 bg-[#F5F5F5] text-[14px]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-medium mb-1">Add Internal Note</label>
                <textarea
                  rows={2}
                  value={internalNote}
                  onChange={(e) => setInternalNote(e.target.value)}
                  placeholder="Call outcome, requested package details, follow-up plan..."
                  className="w-full border border-[#E5E5E5] rounded-[6px] px-3 py-2 bg-[#F5F5F5] text-[14px]"
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() =>
                    handlePatchEnquiry(
                      selectedEnq.enquiryRef,
                      {
                        status: editStatus,
                        enquiryType: editType,
                        followUpDate,
                        note: internalNote.trim() || undefined,
                      },
                      'Enquiry updated cleanly.'
                    )
                  }
                  className="px-5 py-2 bg-[#253775] hover:bg-[#1D2B5C] text-[#FFFFFF] text-[14px] font-medium rounded-[6px] cursor-pointer disabled:opacity-60"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>

              <div className="pt-3 border-t border-[#E5E5E5]">
                <h4 className="font-semibold text-[#20242B] text-[14px] mb-2">
                  Internal Notes ({selectedEnq.notes?.length || 0})
                </h4>
                {!selectedEnq.notes?.length ? (
                  <p className="text-[13px] text-[#737373]">No notes recorded yet.</p>
                ) : (
                  <div className="space-y-2 max-h-[150px] overflow-y-auto">
                    {selectedEnq.notes.map((n) => (
                      <div key={n.noteId} className="p-2.5 rounded-[6px] bg-[#F5F5F5] border border-[#E5E5E5] text-[13px]">
                        <p className="text-[#20242B]">{n.content}</p>
                        <p className="text-[11.5px] text-[#737373] mt-0.5">
                          {n.authorUsername} · {formatDateTimeIST(n.createdAt)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {confirmDeleteRef && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-[8px] max-w-[420px] w-full p-5 space-y-4 shadow-xl">
            <h3 className="text-[18px] font-semibold text-[#20242B]">
              Confirm Enquiry Deletion
            </h3>
            <p className="text-[14px] text-[#737373]">
              Are you sure you want to permanently delete enquiry{' '}
              <strong className="font-mono text-[#20242B]">{confirmDeleteRef}</strong>? This deletion will be recorded in the Activity Log.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmDeleteRef(null)}
                className="px-4 py-2 border border-[#E5E5E5] rounded-[6px] text-[14px] font-medium cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => handleDeleteEnquiry(confirmDeleteRef)}
                className="px-4 py-2 bg-[#FF0008] hover:bg-[#D90007] text-[#FFFFFF] rounded-[6px] text-[14px] font-medium cursor-pointer"
              >
                Delete Enquiry
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

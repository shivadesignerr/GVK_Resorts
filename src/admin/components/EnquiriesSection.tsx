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
  New: 'bg-[#fef3c7] text-[#92400e] border-[#fde68a]',
  Contacted: 'bg-[#dbeafe] text-[#1e40af] border-[#bfdbfe]',
  'In Progress': 'bg-[#ede9fe] text-[#5b21b6] border-[#ddd6fe]',
  Resolved: 'bg-[#dcfce7] text-[#166534] border-[#bbf7d0]',
  Closed: 'bg-[#f3f4f6] text-[#4b5563] border-[#e5e7eb]',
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
    <div className="space-y-4">
      {/* Filter Toolbar */}
      <div className="bg-white border border-[#d9dde3] rounded-[6px] p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        <div className="md:col-span-6 relative">
          <Search className="size-4 text-[#626a76] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQ}
            onChange={(e) => setSearchQ(e.target.value)}
            placeholder="Search by customer name, phone, or enquiry ID..."
            className="w-full pl-9 pr-3 py-2 border border-[#d9dde3] focus:border-[#7c510a] rounded-[4px] bg-[#faf9f5] text-[13.5px] outline-none"
          />
        </div>
        <div className="md:col-span-3">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            aria-label="Filter by enquiry type"
            className="w-full border border-[#d9dde3] rounded-[4px] px-3 py-2 text-[13px] bg-[#faf9f5]"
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
            className="w-full border border-[#d9dde3] rounded-[4px] px-3 py-2 text-[13px] bg-[#faf9f5]"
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
        <div className="p-3 bg-[#fef2f2] border border-[#fecaca] rounded-[4px] text-[#b91c1c] text-[13px]">
          {error}
        </div>
      )}

      {/* Enquiries Table */}
      <div className="bg-white border border-[#d9dde3] rounded-[6px] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[12.5px]">
            <thead className="bg-[#f7f5ef] border-b border-[#d9dde3] text-[11px] uppercase tracking-wider text-[#626a76]">
              <tr>
                <th className="py-3 px-3.5 font-semibold">Enquiry ID</th>
                <th className="py-3 px-3.5 font-semibold">Customer</th>
                <th className="py-3 px-3.5 font-semibold">Type</th>
                <th className="py-3 px-3.5 font-semibold">Message</th>
                <th className="py-3 px-3.5 font-semibold">Submitted</th>
                <th className="py-3 px-3.5 font-semibold">Follow-Up</th>
                <th className="py-3 px-3.5 font-semibold">Status</th>
                <th className="py-3 px-3.5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-[#626a76]">
                    Loading enquiries...
                  </td>
                </tr>
              ) : enquiries.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-[#626a76]">
                    No enquiries match the selected filters.
                  </td>
                </tr>
              ) : (
                enquiries.map((enq) => (
                  <tr key={enq.enquiryRef} className="border-b border-[#f0ede6] hover:bg-[#faf9f5]">
                    <td className="py-3 px-3.5 whitespace-nowrap font-mono font-semibold text-[#7c510a]">
                      {enq.enquiryRef}
                    </td>
                    <td className="py-3 px-3.5">
                      <div className="font-medium text-[#20242b]">{enq.fullName}</div>
                      <div className="text-[11px] text-[#4f5661]">{enq.phone}</div>
                      <div className="text-[11px] text-[#626a76]">{enq.email}</div>
                    </td>
                    <td className="py-3 px-3.5 whitespace-nowrap text-[#4f5661]">
                      {enq.enquiryType || 'General Enquiry'}
                    </td>
                    <td className="py-3 px-3.5 max-w-[260px]">
                      <p className="line-clamp-2 text-[#4f5661] m-0">{enq.message}</p>
                    </td>
                    <td className="py-3 px-3.5 whitespace-nowrap text-[#626a76]">
                      {formatDateTimeIST(enq.createdAt)}
                    </td>
                    <td className="py-3 px-3.5 whitespace-nowrap text-[#4f5661]">
                      {enq.followUpDate ? formatShortDate(enq.followUpDate) : '—'}
                    </td>
                    <td className="py-3 px-3.5 whitespace-nowrap">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${
                          statusPill[enq.status] || ''
                        }`}
                      >
                        {enq.status}
                      </span>
                    </td>
                    <td className="py-3 px-3.5 whitespace-nowrap text-right">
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
                            className="px-2.5 py-1 bg-[#182653] hover:bg-[#7c510a] text-white rounded-[3px] text-[11px] font-medium inline-flex items-center gap-1 cursor-pointer"
                          >
                            <PhoneCall className="size-3" />
                            <span>Mark Contacted</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => openModal(enq)}
                          className="px-2.5 py-1 border border-[#d9dde3] hover:border-[#7c510a] bg-white text-[#20242b] rounded-[3px] text-[11px] font-medium inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Eye className="size-3.5 text-[#7c510a]" />
                          <span>Open</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteRef(enq.enquiryRef)}
                          className="p-1.5 border border-[#fecaca] text-[#b91c1c] hover:bg-[#fef2f2] rounded-[3px] cursor-pointer"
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

      {/* ENQUIRY DETAIL & NOTES MODAL */}
      {selectedEnq && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-[#d9dde3] rounded-[6px] max-w-[640px] w-full max-h-[90vh] flex flex-col shadow-xl">
            <div className="px-5 py-4 border-b border-[#d9dde3] flex items-center justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#7c510a] font-semibold">
                  {selectedEnq.enquiryRef}
                </p>
                <h3 className="font-['Playfair_Display',Georgia,serif] text-[20px] text-[#20242b]">
                  {selectedEnq.fullName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEnq(null)}
                className="p-1 text-[#626a76] hover:text-[#20242b] cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4 text-[13px]">
              {feedback && (
                <div className="p-2.5 rounded bg-[#f0fdf4] border border-[#bbf7d0] text-[#166534] flex items-center gap-2">
                  <CheckCircle2 className="size-4 shrink-0" />
                  <span>{feedback}</span>
                </div>
              )}

              <div className="p-4 rounded-[4px] bg-[#faf9f5] border border-[#e8e4db] space-y-1.5">
                <div className="flex flex-wrap justify-between gap-2">
                  <span>
                    <strong>Phone:</strong> {selectedEnq.phone}
                  </span>
                  <span>
                    <strong>Email:</strong> {selectedEnq.email}
                  </span>
                </div>
                <div className="text-[12px] text-[#626a76]">
                  Submitted {formatDateTimeIST(selectedEnq.createdAt)}
                </div>
                <div className="pt-2 border-t border-[#e8e4db] text-[#20242b]">
                  <MessageSquare className="size-3.5 inline mr-1.5 text-[#7c510a]" />
                  {selectedEnq.message}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-medium mb-1">Enquiry Status</label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as EnquiryStatus)}
                    className="w-full border border-[#d9dde3] rounded-[4px] px-2.5 py-2 bg-[#faf9f5]"
                  >
                    {ENQUIRY_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-medium mb-1">Enquiry Type</label>
                  <select
                    value={editType}
                    onChange={(e) => setEditType(e.target.value as EnquiryType)}
                    className="w-full border border-[#d9dde3] rounded-[4px] px-2.5 py-2 bg-[#faf9f5]"
                  >
                    {ENQUIRY_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-medium mb-1">Follow-Up Date</label>
                  <input
                    type="date"
                    value={followUpDate}
                    onChange={(e) => setFollowUpDate(e.target.value)}
                    className="w-full border border-[#d9dde3] rounded-[4px] px-2.5 py-2 bg-[#faf9f5]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium mb-1">Add Internal Note</label>
                <textarea
                  rows={2}
                  value={internalNote}
                  onChange={(e) => setInternalNote(e.target.value)}
                  placeholder="Call outcome, requested package details, follow-up plan..."
                  className="w-full border border-[#d9dde3] rounded-[4px] px-3 py-2 bg-[#faf9f5]"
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
                  className="px-5 py-2 bg-[#182653] hover:bg-[#7c510a] text-white font-medium rounded-[4px] cursor-pointer disabled:opacity-60"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>

              {/* Internal Notes Timeline */}
              <div className="pt-3 border-t border-[#e8e4db]">
                <h4 className="font-semibold text-[#20242b] mb-2">
                  Internal Notes ({selectedEnq.notes?.length || 0})
                </h4>
                {!selectedEnq.notes?.length ? (
                  <p className="text-[12px] text-[#626a76]">No notes recorded yet.</p>
                ) : (
                  <div className="space-y-2 max-h-[150px] overflow-y-auto">
                    {selectedEnq.notes.map((n) => (
                      <div key={n.noteId} className="p-2.5 rounded bg-[#faf9f5] border border-[#e8e4db]">
                        <p className="text-[#20242b]">{n.content}</p>
                        <p className="text-[11px] text-[#626a76] mt-0.5">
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

      {/* DELETE CONFIRMATION MODAL */}
      {confirmDeleteRef && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white border border-[#d9dde3] rounded-[6px] max-w-[420px] w-full p-5 space-y-4 shadow-xl">
            <h3 className="font-['Playfair_Display',Georgia,serif] text-[19px] text-[#20242b]">
              Confirm Enquiry Deletion
            </h3>
            <p className="text-[13px] text-[#4f5661]">
              Are you sure you want to permanently delete enquiry{' '}
              <strong className="font-mono">{confirmDeleteRef}</strong>? This deletion will be recorded in the Activity Log.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmDeleteRef(null)}
                className="px-4 py-2 border border-[#d9dde3] rounded-[4px] text-[13px] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => handleDeleteEnquiry(confirmDeleteRef)}
                className="px-4 py-2 bg-[#b91c1c] hover:bg-[#991b1b] text-white rounded-[4px] text-[13px] cursor-pointer"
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

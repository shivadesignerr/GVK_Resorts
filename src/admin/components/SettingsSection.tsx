import React, { useState, useEffect } from 'react';
import { Lock, Settings, CheckCircle2, AlertCircle } from 'lucide-react';
import { adminFetch } from '../api';
import type { AdminUser } from '../types';

interface SettingsSectionProps {
  admin: AdminUser;
}

export default function SettingsSection({ admin }: SettingsSectionProps) {
  const [resortName, setResortName] = useState('GVK Resorts');
  const [pendingHoldMinutes, setPendingHoldMinutes] = useState(15);
  const [emailAlertsEnabled, setEmailAlertsEnabled] = useState(true);
  const [settingsMsg, setSettingsMsg] = useState('');
  const [settingsErr, setSettingsErr] = useState('');
  const [savingSettings, setSavingSettings] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwMsg, setPwMsg] = useState('');
  const [pwErr, setPwErr] = useState('');
  const [savingPw, setSavingPw] = useState(false);

  useEffect(() => {
    adminFetch<{ ok: boolean; settings: any }>('/api/admin/settings')
      .then((data) => {
        if (data.settings) {
          setResortName(data.settings.resortName || 'GVK Resorts');
          setPendingHoldMinutes(Number(data.settings.pendingHoldMinutes) || 15);
          setEmailAlertsEnabled(data.settings.emailAlertsEnabled !== false);
        }
      })
      .catch(() => {});
  }, []);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    setSettingsMsg('');
    setSettingsErr('');
    try {
      await adminFetch('/api/admin/settings', {
        method: 'PATCH',
        body: JSON.stringify({ resortName, pendingHoldMinutes, emailAlertsEnabled }),
      });
      setSettingsMsg('Resort configuration updated and logged.');
    } catch (err: any) {
      setSettingsErr(err?.message || 'Failed to update settings.');
    } finally {
      setSavingSettings(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwMsg('');
    setPwErr('');
    if (newPassword.length < 8) {
      setPwErr('New password must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwErr('New password confirmation does not match.');
      return;
    }

    setSavingPw(true);
    try {
      const res = await adminFetch<{ ok: boolean; message: string }>(
        '/api/admin/auth/change-password',
        {
          method: 'POST',
          body: JSON.stringify({ currentPassword, newPassword }),
        }
      );
      setPwMsg(res.message);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err: any) {
      setPwErr(err?.message || 'Could not update password.');
    } finally {
      setSavingPw(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start text-[14px]">
      <form
        onSubmit={handleSaveSettings}
        className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-[8px] p-5 space-y-4"
      >
        <div className="flex items-center gap-2 border-b border-[#E5E5E5] pb-3">
          <Settings className="size-4 text-[#253775]" />
          <h2 className="text-[18px] font-semibold text-[#20242B]">
            Resort & Reservation Settings
          </h2>
        </div>

        {settingsMsg && (
          <div className="p-2.5 bg-[#F0FDF4] border border-[#16A34A]/30 text-[#16A34A] rounded-[6px] text-[13px] flex items-center gap-2">
            <CheckCircle2 className="size-4" />
            <span>{settingsMsg}</span>
          </div>
        )}
        {settingsErr && (
          <div className="p-2.5 bg-[#FFF5F5] border border-[#FF0008]/30 text-[#FF0008] rounded-[6px] text-[13px] flex items-center gap-2">
            <AlertCircle className="size-4" />
            <span>{settingsErr}</span>
          </div>
        )}

        <div>
          <label className="block text-[13px] font-medium text-[#20242B] mb-1">Property Name</label>
          <input
            type="text"
            value={resortName}
            onChange={(e) => setResortName(e.target.value)}
            className="w-full border border-[#E5E5E5] focus:border-[#253775] rounded-[6px] px-3 py-2 bg-[#F5F5F5] outline-none"
          />
        </div>

        <div>
          <label className="block text-[13px] font-medium text-[#20242B] mb-1">
            Pending Hold Auto-Expiry (Minutes)
          </label>
          <input
            type="number"
            min={5}
            max={120}
            value={pendingHoldMinutes}
            onChange={(e) => setPendingHoldMinutes(Math.max(5, Number(e.target.value) || 15))}
            className="w-full border border-[#E5E5E5] focus:border-[#253775] rounded-[6px] px-3 py-2 bg-[#F5F5F5] outline-none"
          />
          <p className="text-[12px] text-[#737373] mt-1">
            Timezone is enforced strictly as Asia/Kolkata (IST). Expired holds auto-release.
          </p>
        </div>

        <label className="flex items-center gap-2.5 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={emailAlertsEnabled}
            onChange={(e) => setEmailAlertsEnabled(e.target.checked)}
            className="w-4 h-4 accent-[#253775]"
          />
          <span className="text-[#20242B]">Receive Email Alerts for Bookings & Enquiries</span>
        </label>

        <button
          type="submit"
          disabled={savingSettings}
          className="px-5 py-2.5 bg-[#253775] hover:bg-[#1D2B5C] text-[#FFFFFF] text-[14px] font-medium rounded-[6px] cursor-pointer"
        >
          {savingSettings ? 'Saving...' : 'Save Settings'}
        </button>
      </form>

      <form
        onSubmit={handleChangePassword}
        className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-[8px] p-5 space-y-4"
      >
        <div className="flex items-center gap-2 border-b border-[#E5E5E5] pb-3">
          <Lock className="size-4 text-[#253775]" />
          <h2 className="text-[18px] font-semibold text-[#20242B]">
            Administrator Security ({admin.username})
          </h2>
        </div>

        {pwMsg && (
          <div className="p-2.5 bg-[#F0FDF4] border border-[#16A34A]/30 text-[#16A34A] rounded-[6px] text-[13px] flex items-center gap-2">
            <CheckCircle2 className="size-4" />
            <span>{pwMsg}</span>
          </div>
        )}
        {pwErr && (
          <div className="p-2.5 bg-[#FFF5F5] border border-[#FF0008]/30 text-[#FF0008] rounded-[6px] text-[13px] flex items-center gap-2">
            <AlertCircle className="size-4" />
            <span>{pwErr}</span>
          </div>
        )}

        <div>
          <label className="block text-[13px] font-medium text-[#20242B] mb-1">Current Password</label>
          <input
            type="password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full border border-[#E5E5E5] focus:border-[#253775] rounded-[6px] px-3 py-2 bg-[#F5F5F5] outline-none"
          />
        </div>

        <div>
          <label className="block text-[13px] font-medium text-[#20242B] mb-1">
            New Password (min 8 characters)
          </label>
          <input
            type="password"
            required
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full border border-[#E5E5E5] focus:border-[#253775] rounded-[6px] px-3 py-2 bg-[#F5F5F5] outline-none"
          />
        </div>

        <div>
          <label className="block text-[13px] font-medium text-[#20242B] mb-1">Confirm New Password</label>
          <input
            type="password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full border border-[#E5E5E5] focus:border-[#253775] rounded-[6px] px-3 py-2 bg-[#F5F5F5] outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={savingPw}
          className="px-5 py-2.5 bg-[#253775] hover:bg-[#1D2B5C] text-[#FFFFFF] text-[14px] font-medium rounded-[6px] cursor-pointer"
        >
          {savingPw ? 'Updating Password...' : 'Update Password'}
        </button>
      </form>
    </div>
  );
}

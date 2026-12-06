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
        className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-xl p-6 space-y-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
      >
        <div className="flex items-center gap-3 border-b border-[#E5E5E5] pb-4">
          <div className="w-9 h-9 rounded-lg bg-[#F5F5F5] flex items-center justify-center shrink-0">
            <Settings className="size-4 text-[#253775]" />
          </div>
          <div>
            <h2 className="text-[18px] font-semibold text-[#20242B]">
              Resort & Reservation Settings
            </h2>
            <p className="text-[12.5px] text-[#737373]">
              Configure property metadata and automatic hold rules
            </p>
          </div>
        </div>

        {settingsMsg && (
          <div className="p-3 bg-[#F0FDF4] border border-[#16A34A]/30 text-[#16A34A] rounded-lg text-[13px] font-medium flex items-center gap-2">
            <CheckCircle2 className="size-4 shrink-0" />
            <span>{settingsMsg}</span>
          </div>
        )}
        {settingsErr && (
          <div className="p-3 bg-[#FFF5F5] border border-[#FF0008]/30 text-[#FF0008] rounded-lg text-[13px] font-medium flex items-center gap-2">
            <AlertCircle className="size-4 shrink-0" />
            <span>{settingsErr}</span>
          </div>
        )}

        <div>
          <label className="block text-[13px] font-medium text-[#20242B] mb-1.5">
            Property Name
          </label>
          <input
            type="text"
            value={resortName}
            onChange={(e) => setResortName(e.target.value)}
            className="w-full h-10 border border-[#E5E5E5] bg-[#FFFFFF] rounded-lg px-3 text-[14px] text-[#20242B] focus:border-[#253775] focus:ring-4 focus:ring-[#253775]/10 outline-none transition"
          />
        </div>

        <div>
          <label className="block text-[13px] font-medium text-[#20242B] mb-1.5">
            Pending Hold Auto-Expiry (Minutes)
          </label>
          <input
            type="number"
            min={5}
            max={120}
            value={pendingHoldMinutes}
            onChange={(e) => setPendingHoldMinutes(Math.max(5, Number(e.target.value) || 15))}
            className="w-full h-10 border border-[#E5E5E5] bg-[#FFFFFF] rounded-lg px-3 text-[14px] text-[#20242B] tabular-nums focus:border-[#253775] focus:ring-4 focus:ring-[#253775]/10 outline-none transition"
          />
          <p className="text-[12px] text-[#737373] mt-1.5">
            Timezone is enforced strictly as Asia/Kolkata (IST). Expired holds auto-release.
          </p>
        </div>

        <label className="flex items-center justify-between gap-3 p-3.5 rounded-lg border border-[#E5E5E5] bg-[#F5F5F5]/60 cursor-pointer select-none">
          <span className="text-[13.5px] font-medium text-[#20242B]">
            Receive Email Alerts for Bookings & Enquiries
          </span>
          <input
            type="checkbox"
            checked={emailAlertsEnabled}
            onChange={(e) => setEmailAlertsEnabled(e.target.checked)}
            className="w-4 h-4 accent-[#253775] cursor-pointer"
          />
        </label>

        <button
          type="submit"
          disabled={savingSettings}
          className="w-full sm:w-auto h-11 sm:h-10 px-5 bg-[#253775] hover:bg-[#1E2E63] text-[#FFFFFF] text-[14px] font-medium rounded-lg cursor-pointer shadow-xs transition-colors inline-flex items-center justify-center"
        >
          {savingSettings ? 'Saving...' : 'Save Settings'}
        </button>
      </form>

      <form
        onSubmit={handleChangePassword}
        className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-xl p-6 space-y-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
      >
        <div className="flex items-center gap-3 border-b border-[#E5E5E5] pb-4">
          <div className="w-9 h-9 rounded-lg bg-[#F5F5F5] flex items-center justify-center shrink-0">
            <Lock className="size-4 text-[#253775]" />
          </div>
          <div>
            <h2 className="text-[18px] font-semibold text-[#20242B]">
              Administrator Security ({admin.username})
            </h2>
            <p className="text-[12.5px] text-[#737373]">
              Update account credentials for the Admin Console
            </p>
          </div>
        </div>

        {pwMsg && (
          <div className="p-3 bg-[#F0FDF4] border border-[#16A34A]/30 text-[#16A34A] rounded-lg text-[13px] font-medium flex items-center gap-2">
            <CheckCircle2 className="size-4 shrink-0" />
            <span>{pwMsg}</span>
          </div>
        )}
        {pwErr && (
          <div className="p-3 bg-[#FFF5F5] border border-[#FF0008]/30 text-[#FF0008] rounded-lg text-[13px] font-medium flex items-center gap-2">
            <AlertCircle className="size-4 shrink-0" />
            <span>{pwErr}</span>
          </div>
        )}

        <div>
          <label className="block text-[13px] font-medium text-[#20242B] mb-1.5">
            Current Password
          </label>
          <input
            type="password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full h-10 border border-[#E5E5E5] bg-[#FFFFFF] rounded-lg px-3 text-[14px] text-[#20242B] focus:border-[#253775] focus:ring-4 focus:ring-[#253775]/10 outline-none transition"
          />
        </div>

        <div>
          <label className="block text-[13px] font-medium text-[#20242B] mb-1.5">
            New Password (min 8 characters)
          </label>
          <input
            type="password"
            required
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full h-10 border border-[#E5E5E5] bg-[#FFFFFF] rounded-lg px-3 text-[14px] text-[#20242B] focus:border-[#253775] focus:ring-4 focus:ring-[#253775]/10 outline-none transition"
          />
        </div>

        <div>
          <label className="block text-[13px] font-medium text-[#20242B] mb-1.5">
            Confirm New Password
          </label>
          <input
            type="password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full h-10 border border-[#E5E5E5] bg-[#FFFFFF] rounded-lg px-3 text-[14px] text-[#20242B] focus:border-[#253775] focus:ring-4 focus:ring-[#253775]/10 outline-none transition"
          />
        </div>

        <button
          type="submit"
          disabled={savingPw}
          className="w-full sm:w-auto h-11 sm:h-10 px-5 bg-[#253775] hover:bg-[#1E2E63] text-[#FFFFFF] text-[14px] font-medium rounded-lg cursor-pointer shadow-xs transition-colors inline-flex items-center justify-center"
        >
          {savingPw ? 'Updating Password...' : 'Update Password'}
        </button>
      </form>
    </div>
  );
}

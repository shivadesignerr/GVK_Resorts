import React, { useState } from 'react';
import { Lock, User, Eye, EyeOff, ShieldCheck, AlertCircle, KeyRound, ArrowLeft } from 'lucide-react';
import { adminFetch, setAdminCsrfToken } from './api';
import type { AdminUser } from './types';

interface AdminLoginProps {
  onLoginSuccess: (admin: AdminUser) => void;
  sessionNotice?: string;
}

const GVK_LOGO_COLOR =
  'https://ik.imagekit.io/shiva789/Resorts_website/assets/gvk-resorts-logo-color.png?updatedAt=1796280973663';

export default function AdminLogin({ onLoginSuccess, sessionNotice }: AdminLoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Password Reset State
  const [mode, setMode] = useState<'login' | 'forgot' | 'reset'>('login');
  const [resetUsername, setResetUsername] = useState('');
  const [resetCode, setResetCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [resetStatus, setResetStatus] = useState('');
  const [resetError, setResetError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!username.trim() || !password) {
      setError('Please enter your administrator username and password.');
      return;
    }

    setIsSubmitting(true);
    try {
      const data = await adminFetch<{
        ok: boolean;
        csrfToken: string;
        admin: AdminUser;
      }>('/api/admin/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username: username.trim(), password }),
      });

      setAdminCsrfToken(data.csrfToken);
      onLoginSuccess(data.admin);
    } catch (err: any) {
      setError(err?.message || 'Sign in failed. Please verify your credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRequestReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetError('');
    setResetStatus('');
    if (!resetUsername.trim()) {
      setResetError('Enter your administrator username.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await adminFetch<{ ok: boolean; message: string }>(
        '/api/admin/auth/forgot-password',
        {
          method: 'POST',
          body: JSON.stringify({ username: resetUsername.trim() }),
        }
      );
      setResetStatus(res.message);
      setMode('reset');
    } catch (err: any) {
      setResetError(err?.message || 'Could not initiate password reset.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetError('');
    setResetStatus('');
    if (!resetCode.trim() || newPassword.length < 8) {
      setResetError('Enter the 6-digit code and a new password of at least 8 characters.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await adminFetch<{ ok: boolean; message: string }>(
        '/api/admin/auth/reset-password',
        {
          method: 'POST',
          body: JSON.stringify({
            username: resetUsername.trim(),
            code: resetCode.trim(),
            newPassword,
          }),
        }
      );
      setResetStatus(res.message);
      setResetCode('');
      setNewPassword('');
      setMode('login');
      setError('');
    } catch (err: any) {
      setResetError(err?.message || 'Could not verify reset code.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] flex flex-col justify-center items-center px-4 py-10 font-['Inter',sans-serif] text-[#20242B]">
      <div className="w-full max-w-[420px]">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <img
            src={GVK_LOGO_COLOR}
            alt="GVK Resorts"
            className="h-11 w-auto object-contain mb-3"
          />
          <span className="text-[11px] tracking-[0.14em] uppercase text-[#253775] font-semibold">
            Admin Console
          </span>
          <h1 className="text-[24px] leading-[1.3] font-semibold text-[#20242B] mt-1">
            GVK Resorts Administration
          </h1>
        </div>

        {/* Minimal White Card */}
        <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-[8px] shadow-xs overflow-hidden">
          <div className="h-[3px] bg-[#253775] w-full" />

          <div className="p-6 sm:p-7">
            {sessionNotice && mode === 'login' && (
              <div className="mb-4 p-3 rounded-[6px] bg-[#FFFBEB] border border-[#FDE68A] text-[#D97706] text-[13px] font-medium flex items-start gap-2">
                <AlertCircle className="size-4 shrink-0 mt-0.5" />
                <span>{sessionNotice}</span>
              </div>
            )}

            {resetStatus && mode === 'login' && (
              <div className="mb-4 p-3 rounded-[6px] bg-[#F0FDF4] border border-[#BBF7D0] text-[#16A34A] text-[13px] font-medium">
                {resetStatus}
              </div>
            )}

            {mode === 'login' && (
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="mb-1">
                  <h2 className="text-[18px] font-semibold text-[#20242B]">
                    Administrator Sign In
                  </h2>
                  <p className="text-[14px] text-[#737373] mt-0.5">
                    Sign in to manage bookings, availability, and enquiries.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="admin-username"
                    className="block text-[13px] font-medium text-[#20242B] mb-1.5"
                  >
                    Username
                  </label>
                  <div className="flex items-center border border-[#E5E5E5] focus-within:border-[#253775] rounded-[6px] bg-[#F5F5F5] px-3 py-2.5 transition-colors">
                    <User className="size-4 text-[#737373] mr-2.5 shrink-0" />
                    <input
                      id="admin-username"
                      type="text"
                      autoComplete="username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Enter administrator username"
                      className="w-full bg-transparent text-[14px] text-[#20242B] outline-none placeholder:text-[#737373]"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="admin-password"
                    className="block text-[13px] font-medium text-[#20242B] mb-1.5"
                  >
                    Password
                  </label>
                  <div className="flex items-center border border-[#E5E5E5] focus-within:border-[#253775] rounded-[6px] bg-[#F5F5F5] px-3 py-2.5 transition-colors">
                    <Lock className="size-4 text-[#737373] mr-2.5 shrink-0" />
                    <input
                      id="admin-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      className="w-full bg-transparent text-[14px] text-[#20242B] outline-none placeholder:text-[#737373]"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((p) => !p)}
                      className="text-[#737373] hover:text-[#20242B] ml-2 cursor-pointer"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="p-3 rounded-[6px] bg-[#FFF5F5] border border-[#FF0008]/30 text-[#FF0008] text-[13px] font-medium flex items-start gap-2"
                  >
                    <AlertCircle className="size-4 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 bg-[#253775] hover:bg-[#1D2B5C] disabled:opacity-60 text-[#FFFFFF] text-[14px] font-medium rounded-[6px] transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="size-4" />
                  <span>{isSubmitting ? 'Verifying...' : 'Sign In'}</span>
                </button>

                <div className="pt-2 flex items-center justify-between text-[13px] border-t border-[#E5E5E5]">
                  <a
                    href="/"
                    className="text-[#737373] hover:text-[#20242B] no-underline flex items-center gap-1"
                  >
                    <ArrowLeft className="size-3.5" />
                    <span>Public Website</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('forgot');
                      setResetUsername(username);
                      setResetError('');
                      setResetStatus('');
                    }}
                    className="text-[#253775] hover:underline font-medium cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
              </form>
            )}

            {mode === 'forgot' && (
              <form onSubmit={handleRequestReset} className="space-y-4">
                <div className="flex items-center gap-2">
                  <KeyRound className="size-5 text-[#253775]" />
                  <h2 className="text-[18px] font-semibold text-[#20242B]">
                    Reset Admin Password
                  </h2>
                </div>
                <p className="text-[14px] text-[#737373]">
                  Enter your username to send a 6-digit verification code to your configured resort admin email.
                </p>

                <div>
                  <label className="block text-[13px] font-medium text-[#20242B] mb-1.5">
                    Administrator Username
                  </label>
                  <input
                    type="text"
                    value={resetUsername}
                    onChange={(e) => setResetUsername(e.target.value)}
                    placeholder="GVK_Resorts"
                    className="w-full border border-[#E5E5E5] focus:border-[#253775] rounded-[6px] bg-[#F5F5F5] px-3 py-2.5 text-[14px] outline-none"
                    required
                  />
                </div>

                {resetError && (
                  <p className="text-[13px] text-[#FF0008] bg-[#FFF5F5] border border-[#FF0008]/30 p-2.5 rounded-[6px]">
                    {resetError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 bg-[#253775] hover:bg-[#1D2B5C] text-[#FFFFFF] text-[14px] font-medium rounded-[6px] transition-colors cursor-pointer"
                >
                  {isSubmitting ? 'Sending Code...' : 'Send Verification Code'}
                </button>

                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className="w-full py-1.5 text-[13px] text-[#737373] hover:text-[#20242B] cursor-pointer"
                >
                  ← Back to Sign In
                </button>
              </form>
            )}

            {mode === 'reset' && (
              <form onSubmit={handleConfirmReset} className="space-y-4">
                <h2 className="text-[18px] font-semibold text-[#20242B]">
                  Enter Verification Code
                </h2>
                {resetStatus && (
                  <p className="text-[13px] text-[#16A34A] bg-[#F0FDF4] border border-[#BBF7D0] p-2.5 rounded-[6px]">
                    {resetStatus}
                  </p>
                )}
                <div>
                  <label className="block text-[13px] font-medium text-[#20242B] mb-1">
                    6-Digit Verification Code
                  </label>
                  <input
                    type="text"
                    maxLength={8}
                    value={resetCode}
                    onChange={(e) => setResetCode(e.target.value)}
                    placeholder="Enter 6-digit code"
                    className="w-full border border-[#E5E5E5] focus:border-[#253775] rounded-[6px] bg-[#F5F5F5] px-3 py-2.5 text-[14px] outline-none font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#20242B] mb-1">
                    New Password (min 8 characters)
                  </label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter strong password"
                    className="w-full border border-[#E5E5E5] focus:border-[#253775] rounded-[6px] bg-[#F5F5F5] px-3 py-2.5 text-[14px] outline-none"
                    required
                  />
                </div>
                {resetError && (
                  <p className="text-[13px] text-[#FF0008] bg-[#FFF5F5] border border-[#FF0008]/30 p-2.5 rounded-[6px]">
                    {resetError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 bg-[#253775] hover:bg-[#1D2B5C] text-[#FFFFFF] text-[14px] font-medium rounded-[6px] cursor-pointer"
                >
                  {isSubmitting ? 'Updating...' : 'Reset Password'}
                </button>
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className="w-full py-1.5 text-[13px] text-[#737373] hover:text-[#20242B] cursor-pointer"
                >
                  ← Back to Sign In
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

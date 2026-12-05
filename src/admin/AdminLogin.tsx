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
    <div className="min-h-screen bg-[#f7f5ef] flex flex-col justify-center items-center px-4 py-10 font-['Lora',Georgia,serif]">
      <div className="w-full max-w-[440px]">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <img
            src={GVK_LOGO_COLOR}
            alt="GVK Resorts"
            className="h-12 w-auto object-contain mb-3"
          />
          <p className="text-[11px] tracking-[0.18em] uppercase text-[#7c510a] font-semibold">
            PRIVATE MANAGEMENT PORTAL
          </p>
          <h1 className="font-['Playfair_Display',Georgia,serif] text-[26px] text-[#20242b] font-medium mt-1">
            GVK Resorts Admin
          </h1>
        </div>

        {/* Auth Card */}
        <div className="bg-white border border-[#d9dde3] rounded-[6px] shadow-sm overflow-hidden">
          <div className="h-[3px] bg-[#7c510a] w-full" />

          <div className="p-6 sm:p-8">
            {sessionNotice && mode === 'login' && (
              <div className="mb-4 p-3 rounded-[4px] bg-[#fffbeb] border border-[#fde68a] text-[#92400e] text-[13px] flex items-start gap-2">
                <AlertCircle className="size-4 shrink-0 mt-0.5" />
                <span>{sessionNotice}</span>
              </div>
            )}

            {resetStatus && mode === 'login' && (
              <div className="mb-4 p-3 rounded-[4px] bg-[#f0fdf4] border border-[#bbf7d0] text-[#166534] text-[13px]">
                {resetStatus}
              </div>
            )}

            {mode === 'login' && (
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="mb-2">
                  <h2 className="font-['Playfair_Display',Georgia,serif] text-[20px] text-[#20242b] font-medium">
                    Administrator Sign In
                  </h2>
                  <p className="text-[13px] text-[#626a76] mt-0.5">
                    Authorized personnel only. All access attempts are logged.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="admin-username"
                    className="block text-[13px] font-medium text-[#20242b] mb-1.5"
                  >
                    Username
                  </label>
                  <div className="flex items-center border border-[#d9dde3] focus-within:border-[#7c510a] rounded-[4px] bg-[#faf9f5] px-3 py-2.5">
                    <User className="size-4 text-[#626a76] mr-2.5 shrink-0" />
                    <input
                      id="admin-username"
                      type="text"
                      autoComplete="username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Enter administrator username"
                      className="w-full bg-transparent text-[14px] text-[#20242b] outline-none placeholder:text-[#8c949f]"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="admin-password"
                    className="block text-[13px] font-medium text-[#20242b] mb-1.5"
                  >
                    Password
                  </label>
                  <div className="flex items-center border border-[#d9dde3] focus-within:border-[#7c510a] rounded-[4px] bg-[#faf9f5] px-3 py-2.5">
                    <Lock className="size-4 text-[#626a76] mr-2.5 shrink-0" />
                    <input
                      id="admin-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      className="w-full bg-transparent text-[14px] text-[#20242b] outline-none placeholder:text-[#8c949f]"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((p) => !p)}
                      className="text-[#626a76] hover:text-[#20242b] ml-2 cursor-pointer"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="p-3 rounded-[4px] bg-[#fef2f2] border border-[#fecaca] text-[#b91c1c] text-[13px] flex items-start gap-2"
                  >
                    <AlertCircle className="size-4 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-[#182653] hover:bg-[#7c510a] disabled:opacity-60 text-white text-[13px] font-medium tracking-[0.08em] uppercase rounded-[4px] transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="size-4" />
                  <span>{isSubmitting ? 'Verifying...' : 'Sign In to Admin Panel'}</span>
                </button>

                <div className="pt-2 flex items-center justify-between text-[12.5px]">
                  <a
                    href="/"
                    className="text-[#626a76] hover:text-[#20242b] no-underline flex items-center gap-1"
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
                    className="text-[#7c510a] hover:underline cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
              </form>
            )}

            {mode === 'forgot' && (
              <form onSubmit={handleRequestReset} className="space-y-4">
                <div className="flex items-center gap-2 mb-1">
                  <KeyRound className="size-5 text-[#7c510a]" />
                  <h2 className="font-['Playfair_Display',Georgia,serif] text-[20px] text-[#20242b] font-medium">
                    Reset Admin Password
                  </h2>
                </div>
                <p className="text-[13px] text-[#4f5661]">
                  Enter your administrator username to dispatch a 6-digit verification code to your configured admin email.
                </p>

                <div>
                  <label className="block text-[13px] font-medium text-[#20242b] mb-1.5">
                    Administrator Username
                  </label>
                  <input
                    type="text"
                    value={resetUsername}
                    onChange={(e) => setResetUsername(e.target.value)}
                    placeholder="GVK_Resorts"
                    className="w-full border border-[#d9dde3] focus:border-[#7c510a] rounded-[4px] bg-[#faf9f5] px-3 py-2.5 text-[14px] outline-none"
                    required
                  />
                </div>

                {resetError && (
                  <p className="text-[13px] text-[#b91c1c] bg-[#fef2f2] border border-[#fecaca] p-2.5 rounded-[4px]">
                    {resetError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 bg-[#182653] hover:bg-[#7c510a] text-white text-[13px] font-medium uppercase tracking-wider rounded-[4px] transition-colors cursor-pointer"
                >
                  {isSubmitting ? 'Sending Code...' : 'Send Verification Code'}
                </button>

                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className="w-full py-2 text-[13px] text-[#4f5661] hover:text-[#20242b] cursor-pointer"
                >
                  ← Back to Sign In
                </button>
              </form>
            )}

            {mode === 'reset' && (
              <form onSubmit={handleConfirmReset} className="space-y-4">
                <h2 className="font-['Playfair_Display',Georgia,serif] text-[20px] text-[#20242b] font-medium">
                  Enter Verification Code
                </h2>
                {resetStatus && (
                  <p className="text-[12.5px] text-[#166534] bg-[#f0fdf4] border border-[#bbf7d0] p-2.5 rounded-[4px]">
                    {resetStatus}
                  </p>
                )}
                <div>
                  <label className="block text-[13px] font-medium text-[#20242b] mb-1">
                    6-Digit Verification Code
                  </label>
                  <input
                    type="text"
                    maxLength={8}
                    value={resetCode}
                    onChange={(e) => setResetCode(e.target.value)}
                    placeholder="Enter 6-digit code"
                    className="w-full border border-[#d9dde3] focus:border-[#7c510a] rounded-[4px] bg-[#faf9f5] px-3 py-2.5 text-[14px] outline-none font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#20242b] mb-1">
                    New Password (min 8 characters)
                  </label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter strong password"
                    className="w-full border border-[#d9dde3] focus:border-[#7c510a] rounded-[4px] bg-[#faf9f5] px-3 py-2.5 text-[14px] outline-none"
                    required
                  />
                </div>
                {resetError && (
                  <p className="text-[13px] text-[#b91c1c] bg-[#fef2f2] border border-[#fecaca] p-2.5 rounded-[4px]">
                    {resetError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 bg-[#182653] hover:bg-[#7c510a] text-white text-[13px] font-medium uppercase tracking-wider rounded-[4px] cursor-pointer"
                >
                  {isSubmitting ? 'Updating...' : 'Reset Password'}
                </button>
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className="w-full py-2 text-[13px] text-[#4f5661] hover:text-[#20242b] cursor-pointer"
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

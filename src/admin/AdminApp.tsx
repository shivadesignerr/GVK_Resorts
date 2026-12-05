import React, { useState, useEffect, useCallback } from 'react';
import {
  LayoutDashboard,
  CalendarCheck,
  CalendarDays,
  MessageSquare,
  Users,
  BarChart3,
  ClipboardList,
  Settings,
  LogOut,
  Menu,
  X,
  RefreshCw,
} from 'lucide-react';
import { adminFetch, setAdminCsrfToken, setOnUnauthorizedHandler } from './api';
import AdminLogin from './AdminLogin';
import OverviewSection from './components/OverviewSection';
import BookingsSection from './components/BookingsSection';
import AvailabilitySection from './components/AvailabilitySection';
import EnquiriesSection from './components/EnquiriesSection';
import CustomersSection from './components/CustomersSection';
import ReportsSection from './components/ReportsSection';
import ActivityLogSection from './components/ActivityLogSection';
import SettingsSection from './components/SettingsSection';
import type { AdminUser, OverviewPayload } from './types';

type AdminTab =
  | 'overview'
  | 'bookings'
  | 'availability'
  | 'enquiries'
  | 'customers'
  | 'reports'
  | 'activity'
  | 'settings';

const GVK_LOGO_WHITE =
  'https://ik.imagekit.io/shiva789/Resorts_website/assets/gvk-resorts-logo-white.png?updatedAt=1796280973635';

export default function AdminApp() {
  const [authChecked, setAuthChecked] = useState(false);
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [sessionNotice, setSessionNotice] = useState('');

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [overviewData, setOverviewData] = useState<OverviewPayload | null>(null);
  const [overviewLoading, setOverviewLoading] = useState(false);
  const [newEnquiryCount, setNewEnquiryCount] = useState(0);
  const [enquiryRefreshTrigger, setEnquiryRefreshTrigger] = useState(0);
  const [targetBookingRef, setTargetBookingRef] = useState('');

  // Auto-handle expired/revoked sessions on any 401
  useEffect(() => {
    setOnUnauthorizedHandler(() => {
      setAdmin(null);
      setOverviewData(null);
      setSessionNotice('Your session expired. Please sign in again.');
    });
  }, []);

  // Verify existing HttpOnly cookie session on initial load
  useEffect(() => {
    let active = true;
    adminFetch<{
      ok: boolean;
      authenticated: boolean;
      csrfToken: string;
      admin: AdminUser;
    }>('/api/admin/auth/session')
      .then((res) => {
        if (active && res.authenticated) {
          setAdminCsrfToken(res.csrfToken);
          setAdmin(res.admin);
        }
      })
      .catch(() => {
        if (active) setAdmin(null);
      })
      .finally(() => {
        if (active) setAuthChecked(true);
      });

    return () => {
      active = false;
    };
  }, []);

  const fetchOverview = useCallback(async () => {
    if (!admin) return;
    setOverviewLoading(true);
    try {
      const res = await adminFetch<OverviewPayload & { ok: boolean }>('/api/admin/overview');
      setOverviewData(res);
      setNewEnquiryCount(res.stats?.newEnquiries || 0);
    } catch {
      // Handled by global 401/error handler if session ended
    } finally {
      setOverviewLoading(false);
    }
  }, [admin]);

  useEffect(() => {
    if (admin) {
      fetchOverview();
    }
  }, [admin, fetchOverview]);

  // Background polling (15s) to refresh live enquiry badge & dashboard without full page reload
  useEffect(() => {
    if (!admin) return;
    const timer = setInterval(() => {
      fetchOverview();
      if (activeTab === 'enquiries') {
        setEnquiryRefreshTrigger((n) => n + 1);
      }
    }, 15000);
    return () => clearInterval(timer);
  }, [admin, activeTab, fetchOverview]);

  const handleLogout = async () => {
    try {
      await adminFetch('/api/admin/auth/logout', { method: 'POST' });
    } catch {
      // Clear local state regardless
    } finally {
      setAdminCsrfToken('');
      setAdmin(null);
      setOverviewData(null);
      setSessionNotice('You have signed out cleanly.');
    }
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#f7f5ef] flex items-center justify-center font-['Lora',Georgia,serif] text-[#4f5661] text-[14px]">
        Verifying administrator session...
      </div>
    );
  }

  if (!admin) {
    return (
      <AdminLogin
        sessionNotice={sessionNotice}
        onLoginSuccess={(loggedInAdmin) => {
          setSessionNotice('');
          setAdmin(loggedInAdmin);
          setActiveTab('overview');
        }}
      />
    );
  }

  const navItems: Array<{
    id: AdminTab;
    num: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }> = [
    { id: 'overview', num: '01', label: 'Overview', icon: LayoutDashboard },
    { id: 'bookings', num: '02', label: 'Bookings', icon: CalendarCheck },
    { id: 'availability', num: '03', label: 'Availability Calendar', icon: CalendarDays },
    { id: 'enquiries', num: '04', label: 'Enquiries', icon: MessageSquare, badge: newEnquiryCount },
    { id: 'customers', num: '05', label: 'Customers', icon: Users },
    { id: 'reports', num: '06', label: 'Reports', icon: BarChart3 },
    { id: 'activity', num: '07', label: 'Activity Log', icon: ClipboardList },
    { id: 'settings', num: '08', label: 'Settings', icon: Settings },
  ];

  const activeNavItem = navItems.find((n) => n.id === activeTab) || navItems[0];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#182653] text-white">
      <div className="px-5 py-5 border-b border-white/15 flex items-center justify-between">
        <div>
          <img src={GVK_LOGO_WHITE} alt="GVK Resorts" className="h-9 w-auto object-contain" />
          <p className="text-[10.5px] uppercase tracking-[0.16em] text-[#e8dac7] mt-1.5">
            Admin Console
          </p>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden p-1 text-white/80 hover:text-white cursor-pointer"
          aria-label="Close navigation drawer"
        >
          <X className="size-5" />
        </button>
      </div>

      <nav aria-label="Admin Navigation" className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveTab(item.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-[4px] text-[13px] transition-colors cursor-pointer text-left ${
                isActive
                  ? 'bg-[#7c510a] text-white font-medium'
                  : 'text-white/85 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span className="text-[10.5px] font-mono opacity-65 shrink-0">{item.num}</span>
                <Icon className="size-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </span>
              {typeof item.badge === 'number' && item.badge > 0 && (
                <span
                  aria-label={`${item.badge} unread enquiries`}
                  className="px-2 py-0.5 text-[11px] font-semibold rounded-full bg-[#fef3c7] text-[#92400e] shrink-0"
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/15">
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-[4px] text-[13px] text-white/90 hover:bg-[#b91c1c] hover:text-white transition-colors cursor-pointer"
        >
          <span className="text-[10.5px] font-mono opacity-65">09</span>
          <LogOut className="size-4 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f7f5ef] text-[#20242b] font-['Lora',Georgia,serif] flex overflow-x-clip">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[260px] shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-[270px] h-full shadow-2xl">{sidebarContent}</div>
          <div
            className="flex-1 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
          />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 bg-white border-b border-[#d9dde3] px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-[4px] border border-[#d9dde3] text-[#20242b] cursor-pointer"
              aria-label="Open navigation menu"
            >
              <Menu className="size-4" />
            </button>
            <div className="min-w-0">
              <p className="text-[10.5px] uppercase tracking-[0.15em] text-[#7c510a] font-semibold">
                GVK Resorts · Admin Panel
              </p>
              <h1 className="font-['Playfair_Display',Georgia,serif] text-[20px] sm:text-[22px] text-[#20242b] font-medium leading-tight truncate">
                {activeNavItem.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {newEnquiryCount > 0 && (
              <button
                type="button"
                onClick={() => setActiveTab('enquiries')}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#fef3c7] border border-[#fde68a] text-[#92400e] text-[12px] font-medium cursor-pointer"
              >
                <MessageSquare className="size-3.5" />
                <span>{newEnquiryCount} New Enquiry</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                fetchOverview();
                if (activeTab === 'enquiries') setEnquiryRefreshTrigger((n) => n + 1);
              }}
              className="p-2 border border-[#d9dde3] hover:border-[#7c510a] rounded-[4px] text-[#4f5661] cursor-pointer"
              title="Refresh data"
              aria-label="Refresh dashboard data"
            >
              <RefreshCw className={`size-4 ${overviewLoading ? 'animate-spin' : ''}`} />
            </button>
            <div className="hidden md:block text-right text-[12px] leading-tight">
              <div className="font-semibold text-[#20242b]">{admin.username}</div>
              <div className="text-[#626a76]">Asia/Kolkata (IST)</div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-[1440px] w-full mx-auto">
          {activeTab === 'overview' && (
            <OverviewSection
              data={overviewData}
              loading={overviewLoading}
              onNavigate={(tab) => setActiveTab(tab as AdminTab)}
            />
          )}

          {activeTab === 'bookings' && (
            <BookingsSection
              initialBookingRef={targetBookingRef}
              onClearInitialBookingRef={() => setTargetBookingRef('')}
              onDataChanged={fetchOverview}
            />
          )}

          {activeTab === 'availability' && (
            <AvailabilitySection
              onOpenBookingRef={(ref) => {
                setTargetBookingRef(ref);
                setActiveTab('bookings');
              }}
              onDataChanged={fetchOverview}
            />
          )}

          {activeTab === 'enquiries' && (
            <EnquiriesSection
              onNewCountChange={setNewEnquiryCount}
              onDataChanged={fetchOverview}
              refreshTrigger={enquiryRefreshTrigger}
            />
          )}

          {activeTab === 'customers' && (
            <CustomersSection
              onOpenBookingRef={(ref) => {
                setTargetBookingRef(ref);
                setActiveTab('bookings');
              }}
            />
          )}

          {activeTab === 'reports' && <ReportsSection />}

          {activeTab === 'activity' && <ActivityLogSection />}

          {activeTab === 'settings' && <SettingsSection admin={admin} />}
        </main>
      </div>
    </div>
  );
}

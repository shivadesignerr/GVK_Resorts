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

const GVK_LOGO_COLOR =
  'https://ik.imagekit.io/shiva789/Resorts_website/assets/gvk-resorts-logo-color.png?updatedAt=1796280973663';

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

  useEffect(() => {
    setOnUnauthorizedHandler(() => {
      setAdmin(null);
      setOverviewData(null);
      setSessionNotice('Your session expired. Please sign in again.');
    });
  }, []);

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
      // Handled by 401 handler
    } finally {
      setOverviewLoading(false);
    }
  }, [admin]);

  useEffect(() => {
    if (admin) {
      fetchOverview();
    }
  }, [admin, fetchOverview]);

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
      <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center font-['Inter',sans-serif] text-[#737373] text-[14px]">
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
    subtitle: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
    group: 'operations' | 'insights';
  }> = [
    { id: 'overview', num: '01', label: 'Overview', subtitle: 'Live metrics & upcoming stays', icon: LayoutDashboard, group: 'operations' },
    { id: 'bookings', num: '02', label: 'Bookings', subtitle: 'Manage reservations & payments', icon: CalendarCheck, group: 'operations' },
    { id: 'availability', num: '03', label: 'Availability Calendar', subtitle: 'Control resort-wide dates', icon: CalendarDays, group: 'operations' },
    { id: 'enquiries', num: '04', label: 'Enquiries', subtitle: 'Track and respond to leads', icon: MessageSquare, badge: newEnquiryCount, group: 'operations' },
    { id: 'customers', num: '05', label: 'Customers', subtitle: 'Guest profiles & history', icon: Users, group: 'insights' },
    { id: 'reports', num: '06', label: 'Reports', subtitle: 'Recorded revenue & CSV exports', icon: BarChart3, group: 'insights' },
    { id: 'activity', num: '07', label: 'Activity Log', subtitle: 'Immutable security audit trail', icon: ClipboardList, group: 'insights' },
    { id: 'settings', num: '08', label: 'Settings', subtitle: 'Security & property preferences', icon: Settings, group: 'insights' },
  ];

  const activeNavItem = navItems.find((n) => n.id === activeTab) || navItems[0];

  const renderNavGroup = (items: typeof navItems) =>
    items.map((item) => {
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
          className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-lg text-[13.5px] transition-all cursor-pointer text-left ${
            isActive
              ? 'bg-[#253775] text-[#FFFFFF] font-medium shadow-xs'
              : 'text-[#20242B] hover:bg-[#F5F5F5] font-normal'
          }`}
        >
          <span className="flex items-center gap-2.5 min-w-0">
            <Icon
              className={`size-4 shrink-0 ${
                isActive ? 'text-[#FFFFFF]' : 'text-[#737373]'
              }`}
            />
            <span className="truncate">{item.label}</span>
          </span>
          {typeof item.badge === 'number' && item.badge > 0 && (
            <span
              aria-label={`${item.badge} unread enquiries`}
              className={`px-2 py-0.5 text-[11px] font-semibold rounded-full shrink-0 ${
                isActive
                  ? 'bg-[#FFFFFF] text-[#253775]'
                  : 'bg-[#FFFBEB] text-[#D97706] border border-[#D97706]/30'
              }`}
            >
              {item.badge}
            </span>
          )}
        </button>
      );
    });

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#FFFFFF] border-r border-[#E5E5E5] text-[#20242B]">
      {/* Brand Lockup */}
      <div className="px-5 py-4 border-b border-[#E5E5E5] flex items-center justify-between">
        <div className="flex items-center gap-2.5 min-w-0">
          <img src={GVK_LOGO_COLOR} alt="GVK Resorts" className="h-8 w-auto object-contain" />
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden p-1.5 text-[#737373] hover:text-[#20242B] rounded-lg hover:bg-[#F5F5F5] cursor-pointer"
          aria-label="Close navigation drawer"
        >
          <X className="size-5" />
        </button>
      </div>

      {/* Grouped Navigation */}
      <nav aria-label="Admin Navigation" className="flex-1 px-3 py-4 space-y-5 overflow-y-auto">
        <div>
          <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#737373]">
            Operations
          </p>
          <div className="space-y-1">
            {renderNavGroup(navItems.filter((i) => i.group === 'operations'))}
          </div>
        </div>

        <div>
          <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#737373]">
            Insights & System
          </p>
          <div className="space-y-1">
            {renderNavGroup(navItems.filter((i) => i.group === 'insights'))}
          </div>
        </div>
      </nav>

      {/* Admin Identity Card + Logout */}
      <div className="p-3 border-t border-[#E5E5E5] space-y-2">
        <div className="px-3 py-2.5 rounded-lg bg-[#F5F5F5] flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-[#253775] text-[#FFFFFF] flex items-center justify-center text-[12px] font-semibold shrink-0">
            {admin.username.slice(0, 2).toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="text-[13px] font-semibold text-[#20242B] truncate">{admin.username}</div>
            <div className="text-[11px] text-[#737373] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
              <span>Administrator</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13.5px] font-medium text-[#20242B] hover:bg-[#FFF5F5] hover:text-[#FF0008] transition-colors cursor-pointer"
        >
          <LogOut className="size-4 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#20242B] font-['Inter',sans-serif] flex overflow-x-clip">
      <aside className="hidden lg:block w-[256px] shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-[268px] h-full shadow-xl">{sidebarContent}</div>
          <div
            className="flex-1 bg-black/40 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
          />
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col bg-[#FFFFFF]">
        <header className="sticky top-0 z-30 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#E5E5E5] px-4 sm:px-7 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-[#E5E5E5] text-[#20242B] hover:bg-[#F5F5F5] cursor-pointer"
              aria-label="Open navigation menu"
            >
              <Menu className="size-4" />
            </button>
            <div className="min-w-0">
              <h1 className="text-[24px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#20242B] truncate">
                {activeNavItem.label}
              </h1>
              <p className="text-[13px] text-[#737373] truncate">{activeNavItem.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {newEnquiryCount > 0 && (
              <button
                type="button"
                onClick={() => setActiveTab('enquiries')}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[#D97706]/40 hover:border-[#D97706] text-[#D97706] text-[13px] font-medium cursor-pointer transition-colors"
              >
                <span className="w-2 h-2 rounded-full bg-[#D97706]" />
                <span>{newEnquiryCount} New Enquiries</span>
              </button>
            )}

            <span className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F5F5F5] text-[#737373] text-[12px] font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
              Asia/Kolkata (IST)
            </span>

            <button
              type="button"
              onClick={() => {
                fetchOverview();
                if (activeTab === 'enquiries') setEnquiryRefreshTrigger((n) => n + 1);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#E5E5E5] hover:border-[#253775] bg-[#FFFFFF] hover:bg-[#F5F5F5] rounded-lg text-[#20242B] text-[13px] font-medium cursor-pointer transition-colors"
              title="Refresh data"
              aria-label="Refresh dashboard data"
            >
              <RefreshCw className={`size-3.5 text-[#253775] ${overviewLoading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-7 max-w-[1440px] w-full mx-auto bg-[#FFFFFF]">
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

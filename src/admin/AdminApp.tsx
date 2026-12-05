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
      // Handled by global 401 handler
    } finally {
      setOverviewLoading(false);
    }
  }, [admin]);

  useEffect(() => {
    if (admin) {
      fetchOverview();
    }
  }, [admin, fetchOverview]);

  // 15s polling for live unread enquiry badge and dashboard metrics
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
    <div className="flex flex-col h-full bg-[#FFFFFF] border-r border-[#E5E5E5] text-[#20242B]">
      {/* Brand Header */}
      <div className="px-5 py-4 border-b border-[#E5E5E5] flex items-center justify-between">
        <div>
          <img src={GVK_LOGO_COLOR} alt="GVK Resorts" className="h-9 w-auto object-contain" />
          <p className="text-[11px] uppercase tracking-[0.12em] text-[#253775] font-semibold mt-1.5">
            Admin Panel
          </p>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden p-1.5 text-[#737373] hover:text-[#20242B] rounded-[4px] cursor-pointer"
          aria-label="Close navigation drawer"
        >
          <X className="size-5" />
        </button>
      </div>

      {/* Navigation Links */}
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
              className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-[6px] text-[14px] transition-colors cursor-pointer text-left ${
                isActive
                  ? 'bg-[#253775] text-[#FFFFFF] font-medium'
                  : 'text-[#20242B] hover:bg-[#F5F5F5] font-normal'
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span
                  className={`text-[11px] font-mono shrink-0 ${
                    isActive ? 'text-white/75' : 'text-[#737373]'
                  }`}
                >
                  {item.num}
                </span>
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
                      : 'bg-[#FFFBEB] text-[#D97706] border border-[#FDE68A]'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Logout Item */}
      <div className="p-3 border-t border-[#E5E5E5]">
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-[6px] text-[14px] font-medium text-[#20242B] hover:bg-[#FFF5F5] hover:text-[#FF0008] transition-colors cursor-pointer"
        >
          <span className="text-[11px] font-mono text-[#737373]">09</span>
          <LogOut className="size-4 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#20242B] font-['Inter',sans-serif] flex overflow-x-clip">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[256px] shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-[268px] h-full shadow-lg">{sidebarContent}</div>
          <div
            className="flex-1 bg-black/40"
            onClick={() => setMobileMenuOpen(false)}
          />
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex-1 min-w-0 flex flex-col bg-[#FFFFFF]">
        <header className="sticky top-0 z-30 bg-[#FFFFFF] border-b border-[#E5E5E5] px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-[6px] border border-[#E5E5E5] text-[#20242B] hover:bg-[#F5F5F5] cursor-pointer"
              aria-label="Open navigation menu"
            >
              <Menu className="size-4" />
            </button>
            <div className="min-w-0">
              <p className="text-[12px] font-medium text-[#253775] leading-none mb-1">
                GVK Resorts Administration
              </p>
              <h1 className="text-[24px] leading-[1.25] font-semibold text-[#20242B] truncate">
                {activeNavItem.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {newEnquiryCount > 0 && (
              <button
                type="button"
                onClick={() => setActiveTab('enquiries')}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFBEB] border border-[#FDE68A] text-[#D97706] text-[13px] font-medium cursor-pointer"
              >
                <MessageSquare className="size-3.5" />
                <span>{newEnquiryCount} New Enquiries</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                fetchOverview();
                if (activeTab === 'enquiries') setEnquiryRefreshTrigger((n) => n + 1);
              }}
              className="p-2 border border-[#E5E5E5] hover:border-[#253775] bg-[#FFFFFF] hover:bg-[#F5F5F5] rounded-[6px] text-[#20242B] cursor-pointer"
              title="Refresh data"
              aria-label="Refresh dashboard data"
            >
              <RefreshCw className={`size-4 ${overviewLoading ? 'animate-spin' : ''}`} />
            </button>
            <div className="hidden md:block text-right text-[13px] leading-tight pl-1 border-l border-[#E5E5E5]">
              <div className="font-semibold text-[#20242B] pl-2">{admin.username}</div>
              <div className="text-[12px] text-[#737373] pl-2">Asia/Kolkata (IST)</div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-[1440px] w-full mx-auto bg-[#FFFFFF]">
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

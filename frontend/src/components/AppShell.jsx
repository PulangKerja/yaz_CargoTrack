import React, { useState, useEffect, useCallback, useRef, useLayoutEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useTheme } from '../context/ThemeContext';
import { apiFetch, getInitials } from '../lib/api';

const NAV_GROUPS = [
  {
    title: 'Operasional',
    items: [
      { to: '/', label: 'Dasbor', icon: 'dashboard', end: true },
      { to: '/purchase-orders', label: 'Purchase Order', icon: 'receipt_long' },
      { to: '/shipments', label: 'Shipment & Pelacakan', icon: 'local_shipping' },
      { to: '/exceptions', label: 'Exception Queue', icon: 'report_problem', badgeKey: 'exceptions' },
    ],
  },
  {
    title: 'Kepabeanan & Gudang',
    items: [
      { to: '/customs', label: 'Customs Clearance', icon: 'gavel' },
      { to: '/documents', label: 'Dokumen', icon: 'folder_open' },
      { to: '/warehouse', label: 'Penerimaan Gudang', icon: 'warehouse' },
      { to: '/costs', label: 'Biaya & Invoice', icon: 'payments' },
    ],
  },
  {
    title: 'Analitik & Tata Kelola',
    items: [
      { to: '/reports', label: 'Laporan', icon: 'bar_chart' },
      { to: '/admin', label: 'Admin & Audit', icon: 'admin_panel_settings', roles: ['ADMIN', 'MANAGEMENT'] },
    ],
  },
];

export default function AppShell({ children, onGlobalShipmentCreated }) {
  const { user, logout, login } = useAuth();
  const { showToast } = useToast();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    try {
      return localStorage.getItem('yaz_sidebar_collapsed') === '1';
    } catch {
      return false;
    }
  });
  const [openExceptionsCount, setOpenExceptionsCount] = useState(0);
  const navRef = useRef(null);
  const [pillStyle, setPillStyle] = useState({ top: 0, height: 42, visible: false });
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [auditOpen, setAuditOpen] = useState(false);
  const [createShipOpen, setCreateShipOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [pwdModalOpen, setPwdModalOpen] = useState(false);
  const [pwdForm, setPwdForm] = useState({ current_password: '', new_password: '' });
  const [demoAccounts, setDemoAccounts] = useState([]);
  const [recentAudits, setRecentAudits] = useState([]);
  const [poList, setPoList] = useState([]);
  const [routeTick, setRouteTick] = useState(0);

  const [shipForm, setShipForm] = useState({
    shipment_type: 'Impor',
    mode: 'Laut',
    po_number: '',
    qty_to_ship: '',
    supplier_name: 'Shenzhen TechParts Ltd',
    origin_country: 'Tiongkok',
    forwarder_name: 'Maersk Logistics Indonesia',
    broker_name: 'PT Mitra Kepabeanan',
    origin_port_code: 'CNSHA',
    origin_port_name: 'Shanghai (CNSHA)',
    destination_port_code: 'IDTPP',
    destination_port_name: 'Tanjung Priok (IDTPP)',
    etd: new Date().toISOString().slice(0, 10),
    eta_initial: new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10),
    bl_or_awb: '',
    container_number: '',
    cargo_summary: '',
  });
  const [submittingShip, setSubmittingShip] = useState(false);

  const loadNotifications = useCallback(async () => {
    try {
      const res = await apiFetch('/notifications');
      setNotifications(res.data || []);
      setUnreadCount(res.unread_count || 0);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    setRouteTick((t) => t + 1);
    setNotifOpen(false);
    setProfileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    loadNotifications();
    fetch('/api/health')
      .then((r) => r.json())
      .then((h) => setOpenExceptionsCount(h.open_exceptions || 0))
      .catch(() => {});
    apiFetch('/auth/demo-accounts')
      .then((res) => setDemoAccounts(res.data || []))
      .catch(() => {});
  }, [loadNotifications, location.pathname]);

  const toggleSidebarCollapse = () => {
    setSidebarCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('yaz_sidebar_collapsed', next ? '1' : '0');
      } catch {}
      return next;
    });
  };

  // Global Ctrl+K shortcut for instant search
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const el = document.getElementById('global-search-input');
        if (el) el.focus();
        setSearchOpen(true);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Debounced live search across all entities (KF-19)
  useEffect(() => {
    const q = searchQuery.trim();
    if (!q) {
      setSearchResults([]);
      return;
    }
    const timer = setTimeout(() => {
      apiFetch(`/search?q=${encodeURIComponent(q)}`)
        .then((res) => {
          setSearchResults(res.data || []);
          setSearchOpen(true);
        })
        .catch(() => {});
    }, 180);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    try {
      const res = await apiFetch('/auth/change-password', { method: 'POST', body: pwdForm });
      if (res.token) localStorage.setItem('cargotrack_token', res.token);
      setPwdModalOpen(false);
      setPwdForm({ current_password: '', new_password: '' });
      showToast('Kata sandi berhasil diperbarui!');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const openCreateShipment = async () => {
    setCreateShipOpen(true);
    try {
      const res = await apiFetch('/purchase-orders');
      setPoList((res.data || []).filter((p) => !['Closed', 'Cancelled'].includes(p.status)));
    } catch {
      // ignore
    }
  };

  const openAuditModal = async () => {
    setAuditOpen(true);
    try {
      const res = await apiFetch('/audit?limit=30');
      setRecentAudits(res.data || []);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleGlobalSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    if (q.toUpperCase().startsWith('PO-')) {
      navigate(`/purchase-orders?q=${encodeURIComponent(q)}`);
    } else if (q.toUpperCase().startsWith('PIB-') || q.toUpperCase().startsWith('PEB-')) {
      navigate(`/customs?q=${encodeURIComponent(q)}`);
    } else {
      navigate(`/shipments?q=${encodeURIComponent(q)}`);
    }
  };

  const handleMarkAllRead = async () => {
    await apiFetch('/notifications/read-all', { method: 'POST' });
    loadNotifications();
    showToast('Semua notifikasi ditandai sudah dibaca');
  };

  const handleSwitchRole = async (email) => {
    try {
      await login(email, 'password123');
      setProfileOpen(false);
      showToast(`Beralih akun ke ${email}`);
      window.location.reload();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleCreateShipment = async (e) => {
    e.preventDefault();
    setSubmittingShip(true);
    try {
      const res = await apiFetch('/shipments', {
        method: 'POST',
        body: shipForm,
      });
      setCreateShipOpen(false);
      showToast(`Shipment ${res.data.shipment_number} berhasil dibuat!`);
      if (onGlobalShipmentCreated) onGlobalShipmentCreated(res.data);
      navigate(`/shipments/${res.data.id}`);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSubmittingShip(false);
    }
  };

  const visibleGroups = NAV_GROUPS.map((g) => ({
    ...g,
    items: g.items.filter((item) => !item.roles || item.roles.includes(user?.role)),
  })).filter((g) => g.items.length > 0);

  // Measure active link position for pixel-perfect gliding indicator across groups
  useLayoutEffect(() => {
    const container = navRef.current;
    if (!container) return;
    const activeEl = container.querySelector('[aria-current="page"]');
    if (activeEl) {
      setPillStyle({
        top: activeEl.offsetTop,
        height: activeEl.offsetHeight,
        visible: true,
      });
    } else {
      setPillStyle((s) => ({ ...s, visible: false }));
    }
  }, [location.pathname, sidebarCollapsed, user?.role]);

  const renderNavLinks = (onItemClick, isDesktop = false) => {
    const collapsed = isDesktop && sidebarCollapsed;
    return (
      <nav
        ref={isDesktop ? navRef : null}
        aria-label="Navigasi Utama"
        className="relative flex flex-col gap-3"
      >
        {/* Pixel-Perfect Gliding Active Pill (Desktop) */}
        {isDesktop && pillStyle.visible && (
          <div
            aria-hidden="true"
            className="nav-pill-glide pointer-events-none absolute left-0 right-0 top-0 rounded-xl bg-primary-fixed/60 flex items-center"
            style={{
              height: `${pillStyle.height}px`,
              transform: `translateY(${pillStyle.top}px)`,
            }}
          >
            <span className="w-1 h-5 rounded-r-full bg-primary" />
          </div>
        )}

        {visibleGroups.map((group) => (
          <div key={group.title} className="flex flex-col gap-0.5">
            {!collapsed ? (
              <span className="px-3 pb-1 pt-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-on-surface-variant/70 select-none">
                {group.title}
              </span>
            ) : (
              <div className="mx-auto my-1 w-6 h-px bg-outline-variant/40" />
            )}
            {group.items.map((item) => {
              const badgeVal = item.badgeKey === 'exceptions' ? openExceptionsCount : 0;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  title={collapsed ? item.label : undefined}
                  onClick={onItemClick}
                  className={({ isActive }) =>
                    `group relative z-10 h-[40px] flex items-center ${
                      collapsed ? 'justify-center px-0' : 'justify-between px-3'
                    } rounded-xl font-label-lg text-label-lg transition-colors duration-200 active:scale-[0.98] ${
                      isActive
                        ? isDesktop
                          ? 'text-primary font-semibold'
                          : 'bg-primary-fixed/55 text-primary font-semibold'
                        : 'text-on-surface-variant hover:bg-surface-container-low/75 hover:text-on-surface'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`material-symbols-outlined text-[20px] transition-transform duration-200 shrink-0 ${
                            isActive ? 'icon-filled scale-105' : 'group-hover:scale-110'
                          }`}
                        >
                          {item.icon}
                        </span>
                        {!collapsed && (
                          <span className="truncate transition-transform duration-200 group-hover:translate-x-0.5">
                            {item.label}
                          </span>
                        )}
                      </div>
                      {badgeVal > 0 && !collapsed && (
                        <span className="ml-2 px-2 py-0.5 rounded-full bg-error-container text-on-error-container text-[10px] font-bold tabular-nums">
                          {badgeVal}
                        </span>
                      )}
                      {badgeVal > 0 && collapsed && (
                        <span className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-error ring-2 ring-surface-container-lowest" />
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>
    );
  };

  return (
    <div className="flex min-h-screen w-full overflow-x-hidden bg-background text-on-background">
      {/* Top Route Transition Progress Bar */}
      {routeTick > 0 && (
        <div
          key={routeTick}
          aria-hidden="true"
          className="route-progress-bar fixed top-0 left-0 right-0 h-[3px] z-50 bg-gradient-to-r from-primary via-primary-container to-secondary-container pointer-events-none"
        />
      )}
      {/* Desktop Sidebar (Collapsible) */}
      <aside
        className={`hidden lg:flex flex-col justify-between gap-4 h-screen sticky top-0 p-3.5 bg-surface-container-lowest shadow-sm shrink-0 z-30 overflow-y-auto transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          sidebarCollapsed ? 'w-[78px]' : 'w-64'
        }`}
      >
        <div className="flex flex-col gap-5">
          {/* Brand Header + Collapse Toggle */}
          <div className={`flex items-center ${sidebarCollapsed ? 'justify-center' : 'justify-between px-1.5'} pt-1`}>
            <div
              onClick={() => navigate('/')}
              className="flex items-center gap-3 cursor-pointer min-w-0"
            >
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-on-primary shadow-sm shrink-0">
                <span className="material-symbols-outlined icon-filled">local_shipping</span>
              </div>
              {!sidebarCollapsed && (
                <div className="flex flex-col min-w-0">
                  <span className="text-title-md font-title-md text-on-surface font-bold tracking-tight truncate">
                    YAZ CargoTrack
                  </span>
                  <span className="text-label-sm font-label-sm text-on-surface-variant truncate">
                    Import &amp; Export Ops
                  </span>
                </div>
              )}
            </div>
            {!sidebarCollapsed && (
              <button
                type="button"
                onClick={toggleSidebarCollapse}
                title="Ciutkan Sidebar"
                className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">left_panel_close</span>
              </button>
            )}
          </div>

          {sidebarCollapsed && (
            <button
              type="button"
              onClick={toggleSidebarCollapse}
              title="Perluas Sidebar"
              className="mx-auto p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">left_panel_open</span>
            </button>
          )}

          {renderNavLinks(undefined, true)}
        </div>

        {/* Bottom Port Capacity Status Widget */}
        {!sidebarCollapsed ? (
          <div className="bg-surface-container-low rounded-xl p-3.5 flex flex-col items-center text-center gap-2">
            <div className="relative w-14 h-14 flex items-center justify-center">
              <svg className="w-14 h-14 -rotate-90" viewBox="0 0 64 64">
                <circle
                  className="text-surface-container-highest"
                  cx="32"
                  cy="32"
                  fill="none"
                  r="26"
                  stroke="currentColor"
                  strokeWidth="6"
                />
                <circle
                  className="text-primary"
                  cx="32"
                  cy="32"
                  fill="none"
                  r="26"
                  stroke="currentColor"
                  strokeDasharray="163.36"
                  strokeDashoffset="22.87"
                  strokeLinecap="round"
                  strokeWidth="6"
                />
              </svg>
              <span className="absolute text-label-md font-bold text-on-surface tabular-nums">
                86%
              </span>
            </div>
            <div>
              <p className="text-label-md text-on-surface font-semibold">Kapasitas Pelabuhan</p>
              <p className="text-body-sm text-on-surface-variant">Tanjung Priok • Normal</p>
            </div>
            <div className="w-full pt-2 mt-0.5 border-t border-outline-variant/30 flex items-center justify-between text-label-sm">
              <span className="text-on-surface-variant">CEISA 4.0</span>
              <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-semibold">
                <span className="status-dot status-dot-sm dot-emerald" />
                Aktif
              </span>
            </div>
          </div>
        ) : (
          <div
            title="Kapasitas Pelabuhan: 86% • CEISA 4.0 Aktif"
            className="mx-auto w-11 h-11 rounded-xl bg-surface-container-low flex items-center justify-center relative"
          >
            <span className="text-label-sm font-bold text-primary tabular-nums">86%</span>
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-tertiary ring-2 ring-surface-container-lowest" />
          </div>
        )}
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Sticky TopNavBar */}
        <header className="sticky top-0 z-20 flex justify-between items-center w-full px-4 md:px-6 h-16 bg-surface-container-lowest shadow-sm">
          {/* Left: Mobile menu + Global Search */}
          <div className="flex items-center gap-3 flex-1 max-w-xl">
            <button
              aria-label="Buka Menu"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-xl text-on-surface-variant hover:bg-surface-container-low transition-all active:scale-95"
              type="button"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <form onSubmit={handleGlobalSearch} className="relative flex items-center w-full">
              <span className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-[20px]">
                search
              </span>
              <input
                id="global-search-input"
                value={searchQuery}
                onFocus={() => searchResults.length > 0 && setSearchOpen(true)}
                onBlur={() => setTimeout(() => setSearchOpen(false), 180)}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-16 py-2 rounded-full bg-surface-container-low text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant border-0 focus:ring-2 focus:ring-primary/30 transition-all"
                placeholder="Cari PO, Shipment, Kontainer, BL/AWB, PIB..."
                type="text"
              />
              <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md bg-surface-container-highest text-on-surface-variant text-[10px] font-semibold absolute right-3 pointer-events-none">
                Ctrl K
              </kbd>

              {searchOpen && searchResults.length > 0 && (
                <div className="absolute left-0 right-0 top-12 rounded-xl bg-surface-container-lowest floating-shadow border border-outline-variant/25 z-50 overflow-hidden">
                  <div className="px-3.5 py-2 bg-surface-container-low/70 text-label-sm text-on-surface-variant flex items-center justify-between">
                    <span>Hasil Pencarian Instan ({searchResults.length})</span>
                    <span>Enter untuk cari di tabel</span>
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-outline-variant/15">
                    {searchResults.map((r) => (
                      <button
                        key={`${r.type}-${r.id}`}
                        type="button"
                        onMouseDown={() => {
                          setSearchOpen(false);
                          setSearchQuery('');
                          navigate(r.route);
                        }}
                        className="w-full text-left px-3.5 py-2.5 hover:bg-surface-container-low flex items-center gap-3 transition-colors"
                      >
                        <span className="w-8 h-8 rounded-lg bg-primary-fixed/60 text-primary flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-[18px]">{r.icon}</span>
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-label-lg font-semibold text-on-surface truncate">{r.title}</span>
                            <span className="px-1.5 py-0.5 rounded bg-surface-container text-on-surface-variant text-[10px] font-semibold">
                              {r.type}
                            </span>
                          </div>
                          <p className="text-body-sm text-on-surface-variant truncate">{r.subtitle}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Right: Notifications, Audit, CTA, Profile */}
          <div className="flex items-center gap-2 md:gap-3 ml-3 relative">
            {/* Notifications */}
            <div className="relative">
              <button
                aria-label="Notifikasi"
                onClick={() => {
                  setNotifOpen((v) => !v);
                  setProfileOpen(false);
                }}
                className="p-2 rounded-full text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-all active:scale-95 relative"
                type="button"
              >
                <span className="material-symbols-outlined text-[22px]">notifications</span>
                {unreadCount > 0 && (
                  <span className="status-dot dot-red absolute top-1.5 right-1.5 ring-2 ring-surface-container-lowest" />
                )}
              </button>

              {notifOpen && (
                <div className="dropdown-panel absolute right-0 mt-2 w-80 sm:w-96 rounded-xl bg-surface-container-lowest floating-shadow border border-outline-variant/20 z-40 overflow-hidden">
                  <div className="px-4 py-3 bg-surface-container-low/60 flex items-center justify-between">
                    <span className="font-title-md text-title-md text-on-surface">
                      Pusat Notifikasi ({unreadCount} Baru)
                    </span>
                    <button
                      onClick={handleMarkAllRead}
                      className="text-label-sm text-primary hover:underline"
                      type="button"
                    >
                      Tandai dibaca
                    </button>
                  </div>
                  <div className="max-h-80 overflow-y-auto divide-y divide-outline-variant/20">
                    {notifications.length === 0 ? (
                      <p className="p-4 text-body-sm text-on-surface-variant text-center">
                        Tidak ada notifikasi aktif.
                      </p>
                    ) : (
                      notifications.map((n) => (
                        <div
                          key={n.id}
                          onClick={async () => {
                            await apiFetch(`/notifications/${n.id}/read`, { method: 'PATCH' });
                            setNotifOpen(false);
                            loadNotifications();
                            if (n.entity_type === 'SHIPMENT' && n.entity_id) {
                              navigate(`/shipments/${n.entity_id}`);
                            } else if (n.entity_type === 'CUSTOMS') {
                              navigate('/customs');
                            } else if (n.entity_type === 'RECEIPT') {
                              navigate('/warehouse');
                            }
                          }}
                          className={`p-3.5 cursor-pointer hover:bg-surface-container-low/60 transition-colors flex items-start gap-3 ${
                            !n.is_read ? 'bg-primary-fixed/15' : ''
                          }`}
                        >
                          <span
                            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                              n.severity === 'CRITICAL'
                                ? 'bg-error-container text-on-error-container'
                                : n.severity === 'HIGH'
                                ? 'bg-secondary-fixed text-on-secondary-fixed-variant'
                                : 'bg-primary-fixed text-on-primary-fixed-variant'
                            }`}
                          >
                            <span className="material-symbols-outlined text-[18px]">
                              {n.category === 'CUSTOMS'
                                ? 'gavel'
                                : n.category === 'DOCUMENT'
                                ? 'description'
                                : n.category === 'RECEIPT'
                                ? 'warehouse'
                                : 'schedule'}
                            </span>
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="text-label-lg text-on-surface font-medium truncate">
                              {n.title}
                            </p>
                            <p className="text-body-sm text-on-surface-variant line-clamp-2">
                              {n.message}
                            </p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Mode Malam / Mode Terang Toggle */}
            <button
              aria-label={isDark ? 'Aktifkan Mode Terang' : 'Aktifkan Mode Malam'}
              title={isDark ? 'Beralih ke Mode Terang' : 'Beralih ke Mode Malam'}
              onClick={toggleTheme}
              className="p-2 rounded-full text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-all active:scale-95"
              type="button"
            >
              <span className="material-symbols-outlined text-[22px]">
                {isDark ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            {/* Audit Trail Quick Button */}
            <button
              aria-label="Jejak Audit"
              title="Jejak Audit Sistem"
              onClick={openAuditModal}
              className="hidden sm:flex p-2 rounded-full text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-all active:scale-95"
              type="button"
            >
              <span className="material-symbols-outlined text-[22px]">history</span>
            </button>

            {/* Primary Dark CTA Button */}
            <button
              onClick={openCreateShipment}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-inverse-surface text-inverse-on-surface hover:opacity-90 dark:bg-primary dark:text-on-primary dark:hover:bg-primary-container text-label-lg font-label-lg transition-all active:scale-95 shadow-sm"
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">add</span>
              <span className="hidden sm:inline">Shipment Baru</span>
            </button>

            {/* User Profile + Role Switcher */}
            <div className="relative">
              <button
                onClick={() => {
                  setProfileOpen((v) => !v);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-full hover:bg-surface-container-low transition-colors"
                type="button"
              >
                <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center font-title-md text-label-lg font-bold ring-2 ring-surface-container-high">
                  {getInitials(user?.full_name)}
                </div>
                <div className="hidden xl:flex flex-col text-left leading-tight">
                  <span className="text-label-md font-semibold text-on-surface">
                    {user?.full_name}
                  </span>
                  <span className="text-label-sm text-primary">{user?.role}</span>
                </div>
              </button>

              {profileOpen && (
                <div className="dropdown-panel absolute right-0 mt-2 w-72 rounded-xl bg-surface-container-lowest floating-shadow border border-outline-variant/20 z-40 overflow-hidden">
                  <div className="p-4 bg-surface-container-low/60 border-b border-outline-variant/20">
                    <p className="font-title-md text-on-surface">{user?.full_name}</p>
                    <p className="text-body-sm text-on-surface-variant">{user?.email}</p>
                    <span className="inline-block mt-1.5 px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-label-sm font-semibold">
                      Role: {user?.role}
                    </span>
                  </div>
                  <div className="p-2">
                    <p className="px-2.5 py-1.5 text-label-sm text-on-surface-variant uppercase">
                      Ganti Peran RBAC (Demo)
                    </p>
                    <div className="max-h-48 overflow-y-auto space-y-0.5">
                      {demoAccounts.map((acc) => (
                        <button
                          key={acc.email}
                          onClick={() => handleSwitchRole(acc.email)}
                          className={`w-full text-left px-2.5 py-1.5 rounded-lg text-body-sm flex items-center justify-between hover:bg-surface-container-low ${
                            acc.email === user?.email ? 'bg-primary-fixed/40 font-semibold text-primary' : 'text-on-surface'
                          }`}
                          type="button"
                        >
                          <span className="truncate">{acc.full_name}</span>
                          <span className="text-label-sm text-on-surface-variant ml-2">{acc.role}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="p-2 border-t border-outline-variant/20 space-y-1">
                    <button
                      onClick={() => {
                        setProfileOpen(false);
                        setPwdModalOpen(true);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-on-surface hover:bg-surface-container-low text-label-lg font-medium"
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[18px]">key</span>
                      <span>Ganti Kata Sandi</span>
                    </button>
                    <button
                      onClick={logout}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-error hover:bg-error-container/40 text-label-lg font-medium"
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[18px]">logout</span>
                      <span>Keluar</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main View with Smooth Page Transition */}
        <main className="p-4 md:p-6 flex-1 max-w-[1600px] w-full mx-auto">
          <div key={location.pathname} className="page-enter">
            {children}
          </div>
        </main>
      </div>

      {/* Smooth Slide-In Mobile Drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-on-surface/40 backdrop-blur-sm"
        />
        <aside
          className={`relative flex flex-col justify-between w-64 h-full p-4 bg-surface-container-lowest shadow-xl z-10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between px-2 pt-1">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-on-primary">
                  <span className="material-symbols-outlined text-[20px]">local_shipping</span>
                </div>
                <span className="text-title-md font-title-md text-on-surface font-bold">
                  YAZ CargoTrack
                </span>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
                type="button"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            {renderNavLinks(() => setMobileOpen(false))}
          </div>
        </aside>
      </div>

      {/* Global Create Shipment Modal */}
      {createShipOpen && (
        <div className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-sm p-4">
          <div className="modal-panel bg-surface-container-lowest rounded-xl floating-shadow w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Buat Shipment Baru
                </h3>
                <p className="text-body-sm text-on-surface-variant">
                  Hubungkan PO ke pengiriman impor/ekspor dan inisialisasi 9 milestone tracking.
                </p>
              </div>
              <button
                onClick={() => setCreateShipOpen(false)}
                className="p-1.5 rounded-full text-on-surface-variant hover:bg-surface-container-low"
                type="button"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleCreateShipment} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Jenis</label>
                <select
                  value={shipForm.shipment_type}
                  onChange={(e) => setShipForm({ ...shipForm, shipment_type: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md focus:ring-2 focus:ring-primary"
                >
                  <option value="Impor">Impor</option>
                  <option value="Ekspor">Ekspor</option>
                </select>
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Moda Transportasi</label>
                <select
                  value={shipForm.mode}
                  onChange={(e) => setShipForm({ ...shipForm, mode: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md focus:ring-2 focus:ring-primary"
                >
                  <option value="Laut">Laut (Sea Freight)</option>
                  <option value="Udara">Udara (Air Freight)</option>
                  <option value="Darat">Darat (Land Trucking)</option>
                </select>
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Hubungkan PO (Opsional)</label>
                <select
                  value={shipForm.po_number}
                  onChange={(e) => {
                    const po = poList.find((p) => p.po_number === e.target.value);
                    setShipForm({
                      ...shipForm,
                      po_number: e.target.value,
                      supplier_name: po ? po.supplier_name : shipForm.supplier_name,
                      origin_country: po ? po.origin_country : shipForm.origin_country,
                      shipment_type: po ? po.po_type : shipForm.shipment_type,
                    });
                  }}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md focus:ring-2 focus:ring-primary"
                >
                  <option value="">-- Tanpa PO / Konsolidasi --</option>
                  {poList.map((po) => (
                    <option key={po.id} value={po.po_number}>
                      {po.po_number} — {po.supplier_name} (Sisa: {po.qty_open} {po.unit})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Kuantitas Dialokasikan</label>
                <input
                  type="number"
                  min="0"
                  placeholder="Contoh: 200"
                  value={shipForm.qty_to_ship}
                  onChange={(e) => setShipForm({ ...shipForm, qty_to_ship: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Pemasok</label>
                <input
                  required
                  value={shipForm.supplier_name}
                  onChange={(e) => setShipForm({ ...shipForm, supplier_name: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Freight Forwarder</label>
                <input
                  required
                  value={shipForm.forwarder_name}
                  onChange={(e) => setShipForm({ ...shipForm, forwarder_name: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Pelabuhan / Bandara Asal</label>
                <input
                  required
                  value={shipForm.origin_port_name}
                  onChange={(e) => setShipForm({ ...shipForm, origin_port_name: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Pelabuhan / Bandara Tujuan</label>
                <input
                  required
                  value={shipForm.destination_port_name}
                  onChange={(e) => setShipForm({ ...shipForm, destination_port_name: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">ETD (Keberangkatan)</label>
                <input
                  type="date"
                  required
                  value={shipForm.etd}
                  onChange={(e) => setShipForm({ ...shipForm, etd: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">ETA Awal (Kedatangan)</label>
                <input
                  type="date"
                  required
                  value={shipForm.eta_initial}
                  onChange={(e) => setShipForm({ ...shipForm, eta_initial: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Nomor BL / AWB</label>
                <input
                  placeholder="Otomatis jika dikosongkan"
                  value={shipForm.bl_or_awb}
                  onChange={(e) => setShipForm({ ...shipForm, bl_or_awb: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Nomor Kontainer / ULD</label>
                <input
                  placeholder="Contoh: MSKU9012345 (40' HC)"
                  value={shipForm.container_number}
                  onChange={(e) => setShipForm({ ...shipForm, container_number: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="sm:col-span-2 flex justify-end gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => setCreateShipOpen(false)}
                  className="px-4 py-2 rounded-full text-label-lg text-on-surface-variant hover:bg-surface-container-low"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submittingShip}
                  className="px-6 py-2 rounded-full bg-primary text-on-primary text-label-lg hover:bg-primary-container active:scale-95 transition-all disabled:opacity-60"
                >
                  {submittingShip ? 'Menyimpan...' : 'Simpan Shipment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {pwdModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest rounded-xl floating-shadow w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline-sm text-on-surface">Ganti Kata Sandi</h3>
              <button onClick={() => setPwdModalOpen(false)} type="button" className="p-1 rounded-lg hover:bg-surface-container-low">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleChangePassword} className="space-y-3">
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Kata Sandi Saat Ini</label>
                <input
                  type="password"
                  required
                  value={pwdForm.current_password}
                  onChange={(e) => setPwdForm({ ...pwdForm, current_password: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Kata Sandi Baru (min. 8 karakter)</label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={pwdForm.new_password}
                  onChange={(e) => setPwdForm({ ...pwdForm, new_password: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setPwdModalOpen(false)} className="px-4 py-2 rounded-full text-on-surface-variant">Batal</button>
                <button type="submit" className="px-5 py-2 rounded-full bg-primary text-on-primary">Simpan Sandi</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* System Audit Trail Drawer/Modal */}
      {auditOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest rounded-xl floating-shadow w-full max-w-2xl p-6 max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Jejak Audit Sistem (Append-Only)
                </h3>
                <p className="text-body-sm text-on-surface-variant">
                  Riwayat kronologis perubahan data PO, shipment, kepabeanan, dokumen &amp; biaya.
                </p>
              </div>
              <button
                onClick={() => setAuditOpen(false)}
                className="p-1.5 rounded-full text-on-surface-variant hover:bg-surface-container-low"
                type="button"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="overflow-y-auto space-y-3 flex-1 pr-1">
              {recentAudits.map((a) => (
                <div key={a.id} className="p-3.5 rounded-xl bg-surface-container-low/60 border border-outline-variant/20">
                  <div className="flex items-center justify-between text-label-sm">
                    <span className="font-semibold text-on-surface">{a.actor_name}</span>
                    <span className="text-on-surface-variant">{new Date(a.occurred_at).toLocaleString('id-ID')}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-body-sm">
                    <span className="px-2 py-0.5 rounded bg-primary-fixed text-on-primary-fixed-variant font-label-sm">
                      {a.action}
                    </span>
                    <span className="text-on-surface-variant">
                      {a.entity_type} • <strong className="text-on-surface">{a.entity_id}</strong>
                    </span>
                  </div>
                  {a.reason && (
                    <p className="mt-1 text-body-sm text-on-surface-variant italic">&ldquo;{a.reason}&rdquo;</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

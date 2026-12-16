import React, { useState, useEffect, useCallback } from 'react';
import { apiFetch, downloadFile, formatDateTimeID } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const ROLES = ['ADMIN', 'PROCUREMENT', 'LOGISTICS', 'CUSTOMS_BROKER', 'WAREHOUSE', 'FINANCE', 'MANAGEMENT', 'SUPPLIER', 'FORWARDER'];

export default function AdminPage() {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [tab, setTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [partners, setPartners] = useState([]);
  const [ports, setPorts] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [audits, setAudits] = useState([]);

  const [auditFilter, setAuditFilter] = useState({ entity_type: 'Semua', search: '' });

  // Create & Edit User Modal
  const [userModal, setUserModal] = useState(false);
  const [uForm, setUForm] = useState({ full_name: '', email: '', role: 'LOGISTICS', department: 'Operasional', password: 'password123' });
  const [editUser, setEditUser] = useState(null);

  // Create Master Data Modals
  const [partnerModal, setPartnerModal] = useState(false);
  const [pForm, setPForm] = useState({ name: '', partner_type: 'SUPPLIER', country_code: 'CN', country_name: 'Tiongkok', contact_email: '' });

  const [portModal, setPortModal] = useState(false);
  const [portForm, setPortForm] = useState({ code: '', name: '', country: '', port_type: 'SEA' });

  const [whModal, setWhModal] = useState(false);
  const [whForm, setWhForm] = useState({ code: '', name: '', city: '', capacity_docks: 6 });

  const loadData = useCallback(async () => {
    try {
      const [uRes, pRes, ptRes, wRes] = await Promise.all([
        apiFetch('/auth/users'),
        apiFetch('/master/partners?include_inactive=1'),
        apiFetch('/master/ports'),
        apiFetch('/master/warehouses'),
      ]);
      setUsers(uRes.data || []);
      setPartners(pRes.data || []);
      setPorts(ptRes.data || []);
      setWarehouses(wRes.data || []);
    } catch (err) {
      showToast(err.message, 'error');
    }
  }, [showToast]);

  const loadAudits = useCallback(async () => {
    try {
      const p = new URLSearchParams();
      if (auditFilter.entity_type !== 'Semua') p.set('entity_type', auditFilter.entity_type);
      if (auditFilter.search) p.set('search', auditFilter.search);
      const res = await apiFetch(`/audit?${p.toString()}`);
      setAudits(res.data || []);
    } catch (err) {
      showToast(err.message, 'error');
    }
  }, [auditFilter, showToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    if (tab === 'audit') loadAudits();
  }, [tab, loadAudits]);

  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      await apiFetch('/auth/users', { method: 'POST', body: uForm });
      setUserModal(false);
      setUForm({ full_name: '', email: '', role: 'LOGISTICS', department: 'Operasional', password: 'password123' });
      showToast('Pengguna baru berhasil ditambahkan!');
      loadData();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleToggleUser = async (u) => {
    try {
      await apiFetch(`/auth/users/${u.id}`, { method: 'PATCH', body: { is_active: !u.is_active } });
      showToast(`Status pengguna ${u.full_name} diperbarui.`);
      loadData();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleRoleChange = async (u, nextRole) => {
    try {
      await apiFetch(`/auth/users/${u.id}`, { method: 'PATCH', body: { role: nextRole } });
      showToast(`Peran ${u.full_name} diubah menjadi ${nextRole}.`);
      loadData();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleRevokeSessions = async (u) => {
    try {
      const res = await apiFetch(`/auth/users/${u.id}/revoke-sessions`, { method: 'POST' });
      showToast(res.message);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleSaveEditUser = async (e) => {
    e.preventDefault();
    if (!editUser) return;
    try {
      await apiFetch(`/auth/users/${editUser.id}`, {
        method: 'PATCH',
        body: {
          full_name: editUser.full_name,
          email: editUser.email,
          department: editUser.department,
          role: editUser.role,
          ...(editUser.new_password?.trim() ? { new_password: editUser.new_password.trim() } : {}),
        },
      });
      setEditUser(null);
      showToast(`Data pengguna ${editUser.full_name} berhasil diperbarui!`);
      loadData();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleCreatePartner = async (e) => {
    e.preventDefault();
    try {
      await apiFetch('/master/partners', { method: 'POST', body: pForm });
      setPartnerModal(false);
      setPForm({ name: '', partner_type: 'SUPPLIER', country_code: 'CN', country_name: 'Tiongkok', contact_email: '' });
      showToast('Mitra master data berhasil ditambahkan.');
      loadData();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleCreatePort = async (e) => {
    e.preventDefault();
    try {
      await apiFetch('/master/ports', { method: 'POST', body: portForm });
      setPortModal(false);
      setPortForm({ code: '', name: '', country: '', port_type: 'SEA' });
      showToast('Pelabuhan / Bandara baru berhasil ditambahkan.');
      loadData();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleCreateWarehouse = async (e) => {
    e.preventDefault();
    try {
      await apiFetch('/master/warehouses', { method: 'POST', body: whForm });
      setWhModal(false);
      setWhForm({ code: '', name: '', city: '', capacity_docks: 6 });
      showToast('Gudang baru berhasil ditambahkan.');
      loadData();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  if (!['ADMIN', 'MANAGEMENT'].includes(user?.role)) {
    return (
      <div className="bg-surface-container-lowest rounded-xl p-10 ambient-card text-center">
        <span className="material-symbols-outlined text-[42px] text-secondary">lock</span>
        <h2 className="font-headline-sm text-on-surface mt-2">Akses Dibatasi (RBAC)</h2>
        <p className="text-body-md text-on-surface-variant mt-1">
          Halaman Administrasi Sistem, Master Data, dan Audit Log penuh hanya dapat diakses oleh peran ADMIN atau MANAGEMENT.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline-md text-headline-md text-on-surface">Admin, Master Data &amp; Audit</h1>
          <p className="font-body-md text-on-surface-variant mt-1">
            Kelola akun RBAC, mitra logistik, pelabuhan UN/LOCODE, gudang, backup database, dan jejak audit penuh.
          </p>
        </div>
        {user?.role === 'ADMIN' && (
          <button
            type="button"
            onClick={() => downloadFile('/master/backup/database', `yaz-cargotrack-backup-${new Date().toISOString().slice(0, 10)}.db`)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-inverse-surface text-inverse-on-surface dark:bg-primary dark:text-on-primary text-label-lg hover:opacity-90 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">backup</span>
            <span>Unduh Backup Database (.db)</span>
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="inline-flex items-center p-1 rounded-full bg-surface-container-lowest ambient-card">
        {[
          { id: 'users', label: 'Pengguna & RBAC', icon: 'group' },
          { id: 'master', label: 'Master Data', icon: 'hub' },
          { id: 'audit', label: 'Audit Log Lengkap', icon: 'policy' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-label-lg transition-all ${
              tab === t.id ? 'bg-primary text-on-primary shadow-sm' : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">{t.icon}</span>
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: USERS & RBAC */}
      {tab === 'users' && (
        <section className="bg-surface-container-lowest rounded-xl ambient-card overflow-hidden">
          <div className="p-5 flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant/20">
            <div>
              <h2 className="font-headline-sm text-on-surface">Daftar Pengguna Organisasi ({users.length})</h2>
              <p className="text-body-sm text-on-surface-variant">
                Proteksi aktif: Administrator terakhir tidak dapat dinonaktifkan atau diturunkan perannya.
              </p>
            </div>
            {user?.role === 'ADMIN' && (
              <button
                type="button"
                onClick={() => setUserModal(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary text-label-md hover:bg-primary-container"
              >
                <span className="material-symbols-outlined text-[18px]">person_add</span>
                <span>Tambah Pengguna</span>
              </button>
            )}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low/60 text-label-sm text-on-surface-variant uppercase">
                  <th className="py-3.5 px-5">Nama &amp; Email</th>
                  <th className="py-3.5 px-4">Departemen</th>
                  <th className="py-3.5 px-4">Peran RBAC</th>
                  <th className="py-3.5 px-4">Status &amp; Login Terakhir</th>
                  <th className="py-3.5 px-5 text-right">Aksi Keamanan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/20 text-body-md">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-surface-container-low/40">
                    <td className="py-3.5 px-5">
                      <div className="font-semibold text-on-surface">{u.full_name}</div>
                      <div className="text-body-sm text-on-surface-variant">{u.email}</div>
                    </td>
                    <td className="py-3.5 px-4 text-on-surface-variant">{u.department}</td>
                    <td className="py-3.5 px-4">
                      {user?.role === 'ADMIN' ? (
                        <select
                          value={u.role}
                          onChange={(e) => handleRoleChange(u, e.target.value)}
                          className="rounded-lg bg-surface-container-low border-none text-label-md text-primary font-semibold py-1.5 px-2.5"
                        >
                          {ROLES.map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-label-sm">
                          {u.role}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-label-sm font-medium ${
                          u.is_active
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300'
                            : 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300'
                        }`}
                      >
                        <span className={u.is_active ? 'status-dot status-dot-sm dot-emerald' : 'status-dot status-dot-sm dot-red'} />
                        {u.is_active ? 'Aktif' : 'Nonaktif'}
                      </span>
                      <div className="text-body-sm text-on-surface-variant mt-0.5">
                        {u.last_login_at ? formatDateTimeID(u.last_login_at) : 'Belum pernah login'}
                      </div>
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      {user?.role === 'ADMIN' && (
                        <div className="inline-flex flex-wrap justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              setEditUser({
                                id: u.id,
                                full_name: u.full_name,
                                email: u.email,
                                department: u.department,
                                role: u.role,
                                new_password: '',
                              })
                            }
                            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-label-sm hover:opacity-90"
                          >
                            <span className="material-symbols-outlined text-[14px]">edit</span>
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRevokeSessions(u)}
                            className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface text-label-sm hover:bg-surface-container"
                          >
                            Cabut Sesi
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleUser(u)}
                            className={`px-3 py-1 rounded-full text-label-sm ${
                              u.is_active
                                ? 'bg-secondary-fixed text-on-secondary-fixed-variant'
                                : 'bg-tertiary-fixed text-on-tertiary-fixed-variant'
                            }`}
                          >
                            {u.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* TAB 2: MASTER DATA */}
      {tab === 'master' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Partners */}
          <section className="lg:col-span-12 bg-surface-container-lowest rounded-xl p-5 ambient-card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-headline-sm text-on-surface">Mitra Pemasok, Forwarder &amp; Broker ({partners.length})</h2>
              <button
                type="button"
                onClick={() => setPartnerModal(true)}
                className="px-4 py-1.5 rounded-full bg-primary text-on-primary text-label-md hover:bg-primary-container"
              >
                + Tambah Mitra
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {partners.map((p) => (
                <div key={p.id} className="p-3.5 rounded-xl bg-surface-container-low flex items-start justify-between gap-2">
                  <div>
                    <div className="font-semibold text-on-surface">{p.name}</div>
                    <div className="text-body-sm text-on-surface-variant">
                      {p.country_name} ({p.country_code}) • {p.contact_email || '-'}
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-label-sm shrink-0">
                    {p.partner_type}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Ports */}
          <section className="lg:col-span-7 bg-surface-container-lowest rounded-xl p-5 ambient-card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-headline-sm text-on-surface">Pelabuhan &amp; Bandara UN/LOCODE ({ports.length})</h2>
              <button
                type="button"
                onClick={() => setPortModal(true)}
                className="px-3.5 py-1.5 rounded-full bg-surface-container-low text-primary text-label-md hover:bg-primary-fixed"
              >
                + Tambah Lokasi
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ports.map((pt) => (
                <div key={pt.id} className="p-3 rounded-lg bg-surface-container-low flex items-center justify-between text-body-sm">
                  <div>
                    <span className="font-semibold text-primary mr-2">{pt.code}</span>
                    <span className="text-on-surface">{pt.name}</span>
                  </div>
                  <span className="text-label-sm text-on-surface-variant">{pt.port_type}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Warehouses */}
          <section className="lg:col-span-5 bg-surface-container-lowest rounded-xl p-5 ambient-card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-headline-sm text-on-surface">Gudang Tujuan ({warehouses.length})</h2>
              <button
                type="button"
                onClick={() => setWhModal(true)}
                className="px-3.5 py-1.5 rounded-full bg-surface-container-low text-primary text-label-md hover:bg-primary-fixed"
              >
                + Tambah Gudang
              </button>
            </div>
            <div className="space-y-2.5">
              {warehouses.map((w) => (
                <div key={w.id} className="p-3 rounded-lg bg-surface-container-low flex items-center justify-between text-body-sm">
                  <div>
                    <div className="font-semibold text-on-surface">{w.name}</div>
                    <div className="text-on-surface-variant">{w.code} • {w.city}</div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant text-label-sm">
                    {w.capacity_docks} Dock
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: FULL AUDIT LOG */}
      {tab === 'audit' && (
        <section className="bg-surface-container-lowest rounded-xl ambient-card overflow-hidden">
          <div className="p-5 flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant/20">
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={auditFilter.entity_type}
                onChange={(e) => setAuditFilter({ ...auditFilter, entity_type: e.target.value })}
                className="rounded-lg bg-surface-container-low border-none text-body-md py-2 px-3"
              >
                <option value="Semua">Semua Entitas</option>
                <option value="PURCHASE_ORDER">Purchase Order</option>
                <option value="SHIPMENT">Shipment</option>
                <option value="EXCEPTION">Exception</option>
                <option value="DOCUMENT">Dokumen</option>
                <option value="RECEIPT">Goods Receipt</option>
                <option value="COST">Biaya</option>
                <option value="USER">Pengguna</option>
              </select>
              <input
                type="text"
                placeholder="Cari aktor, aksi, ID, request ID..."
                value={auditFilter.search}
                onChange={(e) => setAuditFilter({ ...auditFilter, search: e.target.value })}
                className="rounded-lg bg-surface-container-low border-none text-body-md py-2 px-3 w-64"
              />
            </div>
            <button
              type="button"
              onClick={() => downloadFile('/audit/export/csv', 'audit-trail-yaz-cargotrack.csv')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary text-label-md hover:bg-primary-container"
            >
              <span className="material-symbols-outlined text-[16px]">download</span>
              <span>Ekspor Audit CSV</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low/60 text-label-sm text-on-surface-variant uppercase">
                  <th className="py-3 px-4">Waktu</th>
                  <th className="py-3 px-4">Pengguna</th>
                  <th className="py-3 px-4">Tindakan &amp; Entitas</th>
                  <th className="py-3 px-4">Alasan / Perubahan</th>
                  <th className="py-3 px-4">Request ID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/20 text-body-sm">
                {audits.map((a) => (
                  <tr key={a.id} className="hover:bg-surface-container-low/40">
                    <td className="py-3 px-4 whitespace-nowrap text-on-surface-variant tabular-nums">
                      {formatDateTimeID(a.occurred_at)}
                    </td>
                    <td className="py-3 px-4 font-medium text-on-surface">{a.actor_name}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded bg-primary-fixed text-on-primary-fixed-variant text-label-sm mr-2">
                        {a.action}
                      </span>
                      <span className="text-on-surface-variant">
                        {a.entity_type} • <strong className="text-on-surface">{a.entity_id}</strong>
                      </span>
                    </td>
                    <td className="py-3 px-4 text-on-surface-variant max-w-xs truncate">{a.reason || '-'}</td>
                    <td className="py-3 px-4 font-mono text-label-sm text-on-surface-variant">{a.request_id || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Modals */}
      {editUser && (
        <div className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-sm p-4">
          <div className="modal-panel bg-surface-container-lowest rounded-xl floating-shadow w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline-sm text-on-surface">Edit Pengguna</h3>
              <button type="button" onClick={() => setEditUser(null)} className="p-1 rounded-lg hover:bg-surface-container-low">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleSaveEditUser} className="space-y-3">
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Nama Lengkap</label>
                <input
                  required
                  value={editUser.full_name}
                  onChange={(e) => setEditUser({ ...editUser, full_name: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Email Korporat</label>
                <input
                  required
                  type="email"
                  value={editUser.email}
                  onChange={(e) => setEditUser({ ...editUser, email: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Departemen</label>
                <input
                  required
                  value={editUser.department}
                  onChange={(e) => setEditUser({ ...editUser, department: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">Peran RBAC</label>
                <select
                  value={editUser.role}
                  onChange={(e) => setEditUser({ ...editUser, role: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md"
                >
                  {ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">
                  Reset Kata Sandi (Opsional — kosongkan jika tidak diubah)
                </label>
                <input
                  type="password"
                  minLength={8}
                  placeholder="Minimal 8 karakter..."
                  value={editUser.new_password}
                  onChange={(e) => setEditUser({ ...editUser, new_password: e.target.value })}
                  className="w-full rounded-lg bg-surface-container-low border-none text-body-md"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setEditUser(null)} className="px-4 py-2 rounded-full text-on-surface-variant">
                  Batal
                </button>
                <button type="submit" className="px-5 py-2 rounded-full bg-primary text-on-primary hover:bg-primary-container">
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {userModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest rounded-xl floating-shadow w-full max-w-md p-6">
            <h3 className="font-headline-sm text-on-surface mb-4">Tambah Pengguna Baru</h3>
            <form onSubmit={handleCreateUser} className="space-y-3">
              <input required placeholder="Nama Lengkap" value={uForm.full_name} onChange={(e) => setUForm({ ...uForm, full_name: e.target.value })} className="w-full rounded-lg bg-surface-container-low border-none text-body-md" />
              <input required type="email" placeholder="Email Korporat" value={uForm.email} onChange={(e) => setUForm({ ...uForm, email: e.target.value })} className="w-full rounded-lg bg-surface-container-low border-none text-body-md" />
              <input required placeholder="Departemen" value={uForm.department} onChange={(e) => setUForm({ ...uForm, department: e.target.value })} className="w-full rounded-lg bg-surface-container-low border-none text-body-md" />
              <select value={uForm.role} onChange={(e) => setUForm({ ...uForm, role: e.target.value })} className="w-full rounded-lg bg-surface-container-low border-none text-body-md">
                {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
              <input required minLength={8} placeholder="Kata Sandi Awal (min 8 karakter)" value={uForm.password} onChange={(e) => setUForm({ ...uForm, password: e.target.value })} className="w-full rounded-lg bg-surface-container-low border-none text-body-md" />
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setUserModal(false)} className="px-4 py-2 rounded-full text-on-surface-variant">Batal</button>
                <button type="submit" className="px-5 py-2 rounded-full bg-primary text-on-primary">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {partnerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest rounded-xl floating-shadow w-full max-w-md p-6">
            <h3 className="font-headline-sm text-on-surface mb-4">Tambah Mitra Master Data</h3>
            <form onSubmit={handleCreatePartner} className="space-y-3">
              <input required placeholder="Nama Perusahaan Mitra" value={pForm.name} onChange={(e) => setPForm({ ...pForm, name: e.target.value })} className="w-full rounded-lg bg-surface-container-low border-none text-body-md" />
              <select value={pForm.partner_type} onChange={(e) => setPForm({ ...pForm, partner_type: e.target.value })} className="w-full rounded-lg bg-surface-container-low border-none text-body-md">
                <option value="SUPPLIER">SUPPLIER</option>
                <option value="FORWARDER">FORWARDER</option>
                <option value="BROKER">BROKER (PPJK)</option>
                <option value="CARRIER">CARRIER</option>
              </select>
              <div className="grid grid-cols-2 gap-2">
                <input required placeholder="Kode Negara (CN/ID)" value={pForm.country_code} onChange={(e) => setPForm({ ...pForm, country_code: e.target.value })} className="w-full rounded-lg bg-surface-container-low border-none text-body-md" />
                <input required placeholder="Nama Negara" value={pForm.country_name} onChange={(e) => setPForm({ ...pForm, country_name: e.target.value })} className="w-full rounded-lg bg-surface-container-low border-none text-body-md" />
              </div>
              <input placeholder="Email Kontak" value={pForm.contact_email} onChange={(e) => setPForm({ ...pForm, contact_email: e.target.value })} className="w-full rounded-lg bg-surface-container-low border-none text-body-md" />
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setPartnerModal(false)} className="px-4 py-2 rounded-full text-on-surface-variant">Batal</button>
                <button type="submit" className="px-5 py-2 rounded-full bg-primary text-on-primary">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {portModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest rounded-xl floating-shadow w-full max-w-md p-6">
            <h3 className="font-headline-sm text-on-surface mb-4">Tambah Pelabuhan / Bandara</h3>
            <form onSubmit={handleCreatePort} className="space-y-3">
              <input required placeholder="Kode UN/LOCODE (mis: JPTYO)" value={portForm.code} onChange={(e) => setPortForm({ ...portForm, code: e.target.value })} className="w-full rounded-lg bg-surface-container-low border-none text-body-md" />
              <input required placeholder="Nama Lokasi (mis: Tokyo Port)" value={portForm.name} onChange={(e) => setPortForm({ ...portForm, name: e.target.value })} className="w-full rounded-lg bg-surface-container-low border-none text-body-md" />
              <input required placeholder="Negara" value={portForm.country} onChange={(e) => setPortForm({ ...portForm, country: e.target.value })} className="w-full rounded-lg bg-surface-container-low border-none text-body-md" />
              <select value={portForm.port_type} onChange={(e) => setPortForm({ ...portForm, port_type: e.target.value })} className="w-full rounded-lg bg-surface-container-low border-none text-body-md">
                <option value="SEA">Pelabuhan Laut (SEA)</option>
                <option value="AIR">Bandara Kargo (AIR)</option>
                <option value="LAND">Terminal Darat (LAND)</option>
              </select>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setPortModal(false)} className="px-4 py-2 rounded-full text-on-surface-variant">Batal</button>
                <button type="submit" className="px-5 py-2 rounded-full bg-primary text-on-primary">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {whModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest rounded-xl floating-shadow w-full max-w-md p-6">
            <h3 className="font-headline-sm text-on-surface mb-4">Tambah Gudang Tujuan</h3>
            <form onSubmit={handleCreateWarehouse} className="space-y-3">
              <input required placeholder="Kode Gudang (mis: WH-SMG-01)" value={whForm.code} onChange={(e) => setWhForm({ ...whForm, code: e.target.value })} className="w-full rounded-lg bg-surface-container-low border-none text-body-md" />
              <input required placeholder="Nama Gudang" value={whForm.name} onChange={(e) => setWhForm({ ...whForm, name: e.target.value })} className="w-full rounded-lg bg-surface-container-low border-none text-body-md" />
              <input required placeholder="Kota" value={whForm.city} onChange={(e) => setWhForm({ ...whForm, city: e.target.value })} className="w-full rounded-lg bg-surface-container-low border-none text-body-md" />
              <input required type="number" min="1" placeholder="Jumlah Slot Dock" value={whForm.capacity_docks} onChange={(e) => setWhForm({ ...whForm, capacity_docks: Number(e.target.value) })} className="w-full rounded-lg bg-surface-container-low border-none text-body-md" />
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setWhModal(false)} className="px-4 py-2 rounded-full text-on-surface-variant">Batal</button>
                <button type="submit" className="px-5 py-2 rounded-full bg-primary text-on-primary">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

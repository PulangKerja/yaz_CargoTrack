import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { ThemeProvider } from './context/ThemeContext';
import AppShell from './components/AppShell';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import PurchaseOrdersPage from './pages/PurchaseOrdersPage';
import ShipmentsPage from './pages/ShipmentsPage';
import ShipmentDetailPage from './pages/ShipmentDetailPage';
import CustomsDocumentsPage from './pages/CustomsDocumentsPage';
import WarehouseCostsPage from './pages/WarehouseCostsPage';
import ReportsAnalyticsPage from './pages/ReportsAnalyticsPage';
import ExceptionQueuePage from './pages/ExceptionQueuePage';
import AdminPage from './pages/AdminPage';

function AuthenticatedRoutes() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary text-on-primary flex items-center justify-center animate-pulse">
            <span className="material-symbols-outlined">local_shipping</span>
          </div>
          <p className="text-body-md text-on-surface-variant">Memuat YAZ CargoTrack...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage />;
  }

  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/purchase-orders" element={<PurchaseOrdersPage />} />
        <Route path="/shipments" element={<ShipmentsPage />} />
        <Route path="/shipments/:id" element={<ShipmentDetailPage />} />
        <Route path="/customs" element={<CustomsDocumentsPage focusMode="customs" />} />
        <Route path="/documents" element={<CustomsDocumentsPage focusMode="documents" />} />
        <Route path="/warehouse" element={<WarehouseCostsPage focusSection="warehouse" />} />
        <Route path="/costs" element={<WarehouseCostsPage focusSection="costs" />} />
        <Route path="/reports" element={<ReportsAnalyticsPage />} />
        <Route path="/exceptions" element={<ExceptionQueuePage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ToastProvider>
          <AuthProvider>
            <AuthenticatedRoutes />
          </AuthProvider>
        </ToastProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}

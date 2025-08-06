import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

// Layout Components
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import LoadingSpinner from './components/Common/LoadingSpinner';

// Page Components
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import LoginPage from './pages/Auth/LoginPage';
import RegisterPage from './pages/Auth/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import CartPage from './pages/CartPage';
import OrdersPage from './pages/OrdersPage';
import ReservationsPage from './pages/ReservationsPage';
import QRScannerPage from './pages/QRScannerPage';

// Admin Pages
import AdminDashboard from './pages/Admin/AdminDashboard';
import AdminMenuManager from './pages/Admin/AdminMenuManager';
import AdminOrderManager from './pages/Admin/AdminOrderManager';
import AdminReservationManager from './pages/Admin/AdminReservationManager';
import AdminInventoryManager from './pages/Admin/AdminInventoryManager';
import AdminAnalytics from './pages/Admin/AdminAnalytics';

// Chef Pages
import ChefDashboard from './pages/Chef/ChefDashboard';
import ChefOrderManager from './pages/Chef/ChefOrderManager';

// Protected Route Component
const ProtectedRoute = ({ children, roles = [] }) => {
  const { user, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (roles.length > 0 && !roles.includes(user?.role)) {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

// Public Route Component (redirect if already authenticated)
const PublicRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

function App() {
  const { isLoading, checkAuthStatus } = useAuth();

  useEffect(() => {
    // Delay authentication check to avoid immediate logout after login
    const timeoutId = setTimeout(() => {
      checkAuthStatus();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [checkAuthStatus]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="App">
      <Navbar />
      
      <main style={{ minHeight: 'calc(100vh - 140px)' }}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/qr-scanner" element={<QRScannerPage />} />
          
          {/* Auth Routes (redirect if authenticated) */}
          <Route 
            path="/login" 
            element={
              <PublicRoute>
                <LoginPage />
              </PublicRoute>
            } 
          />
          <Route 
            path="/register" 
            element={
              <PublicRoute>
                <RegisterPage />
              </PublicRoute>
            } 
          />
          
          {/* Protected Routes */}
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/cart" 
            element={
              <ProtectedRoute>
                <CartPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/orders" 
            element={
              <ProtectedRoute>
                <OrdersPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/reservations" 
            element={
              <ProtectedRoute>
                <ReservationsPage />
              </ProtectedRoute>
            } 
          />
          
          {/* Admin Routes */}
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute roles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/menu" 
            element={
              <ProtectedRoute roles={['admin', 'chef']}>
                <AdminMenuManager />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/orders" 
            element={
              <ProtectedRoute roles={['admin', 'chef', 'staff']}>
                <AdminOrderManager />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/reservations" 
            element={
              <ProtectedRoute roles={['admin', 'staff']}>
                <AdminReservationManager />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/inventory" 
            element={
              <ProtectedRoute roles={['admin', 'chef']}>
                <AdminInventoryManager />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/analytics" 
            element={
              <ProtectedRoute roles={['admin']}>
                <AdminAnalytics />
              </ProtectedRoute>
            } 
          />
          
          {/* Chef Routes */}
          <Route 
            path="/chef" 
            element={
              <ProtectedRoute roles={['chef']}>
                <ChefDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/chef/orders" 
            element={
              <ProtectedRoute roles={['chef']}>
                <ChefOrderManager />
              </ProtectedRoute>
            } 
          />
          
          {/* 404 Route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;

import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BestVendors from './components/BestVendors';
import Collections from './components/Collection';
import PlatformStats from './components/PlatformStats';
import JoinCircle from './components/JoinCircle';
import Footer from './components/Footer';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import Profile from './pages/Profile'; 
import VendorJoinForm from './pages/VendorJoinForm';
import VendorDashboard from './pages/VendorDashboard';
import VendorOverview from './components/VendorOverview'; 
import VendorAnalytics from './pages/VendorAnalytics'; // New Import
import VendorApprovalPending from './pages/VendorApprovalPending';
import AddProduct from './pages/AddProduct';
import Inventory from './pages/Inventory';
import VendorOrders from './pages/VendorOrders'; 
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail'; 
import Cart from './pages/Cart'; 
import MyOrders from './pages/MyOrders'; 

const AdminRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem('user'));
  return user && user.role === 'admin' ? children : <Navigate to="/" />;
};

const VendorRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem('user'));
  return user && (user.role === 'vendor' || user.role === 'pending_vendor') ? children : <Navigate to="/" />;
};

const PrivateRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem('user'));
  return user ? children : <Navigate to="/login" />;
};

function AppContent() {
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/admin');
  const isVendorPath = location.pathname.startsWith('/vendor');

  // Scroll to top logic implemented directly here
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <main className="bg-[#f8fafc] min-h-screen selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden">
      {!isAdminPath && !isVendorPath && <Navbar />}
      
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <BestVendors />
            <Collections />
            <PlatformStats />
            <JoinCircle />
          </>
        } />

        <Route path="/login" element={<Login />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />

        <Route 
          path="/my-orders" 
          element={
            <PrivateRoute>
              <MyOrders />
            </PrivateRoute>
          } 
        />

        <Route 
          path="/join-vendor" 
          element={
            <PrivateRoute>
              <VendorJoinForm />
            </PrivateRoute>
          } 
        />

        <Route path="/approval-pending" element={<VendorApprovalPending />} />

        <Route 
          path="/profile" 
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          } 
        />

        <Route 
          path="/admin/dashboard" 
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          } 
        />
        <Route 
          path="/admin/revenue" 
          element={
            <AdminRoute>
              <AdminDashboard defaultTab="revenue" />
            </AdminRoute>
          } 
        />
        <Route 
          path="/admin/inventory" 
          element={
            <AdminRoute>
              <AdminDashboard defaultTab="inventory" />
            </AdminRoute>
          } 
        />

        {/* NESTED VENDOR ROUTES */}
        <Route 
          path="/vendor" 
          element={
            <VendorRoute>
              <VendorDashboard />
            </VendorRoute>
          } 
        >
          <Route index element={<VendorOverview />} /> 
          <Route path="dashboard" element={<VendorOverview />} />
          <Route path="add-product" element={<AddProduct />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="orders" element={<VendorOrders />} />
          <Route path="analytics" element={<VendorAnalytics />} /> {/* New Route */}
        </Route>
      </Routes>
      
      {!isAdminPath && !isVendorPath && <Footer />}
    </main>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
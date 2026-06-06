import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Marketplace from './pages/Marketplace';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Sell from './pages/Sell';
import Checkout from './pages/Checkout';
import Profile from './pages/Profile';
import { useAuthStore } from './store/useAuthStore';
import { Toaster } from 'react-hot-toast';
import ChatWidget from './components/chat/ChatWidget';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user } = useAuthStore();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

// Layout wrapper for authenticated pages
const AppLayout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen modern-bg">
      <Navbar />
      <Toaster position="top-center" reverseOrder={false} />
      <main className="flex-grow pt-24 pb-12 relative z-10">
        {children}
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
};

function App() {
  const { user } = useAuthStore();

  return (
    <Router>
      <div className="flex flex-col min-h-screen text-gray-900 bg-gray-50">
        <Routes>
          {/* Public Auth Routes */}
          <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login />} />
          <Route path="/register" element={user ? <Navigate to="/" replace /> : <Register />} />

          {/* Protected Routes inside AppLayout */}
          <Route path="/" element={
            <ProtectedRoute>
              <AppLayout><Home /></AppLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/marketplace" element={
            <ProtectedRoute>
              <AppLayout><Marketplace /></AppLayout>
            </ProtectedRoute>
          } />

          <Route path="/sell" element={
            <ProtectedRoute>
              <AppLayout><Sell /></AppLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/product/:id" element={
            <ProtectedRoute>
              <AppLayout><ProductDetail /></AppLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/cart" element={
            <ProtectedRoute>
              <AppLayout><Cart /></AppLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/checkout" element={
            <ProtectedRoute>
              <AppLayout><Checkout /></AppLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/profile" element={
            <ProtectedRoute>
              <AppLayout><Profile /></AppLayout>
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider }  from './context/AuthContext';
import Navbar            from './components/Navbar';
import ProtectedRoute    from './components/ProtectedRoute';
import Home              from './pages/Home';
import Products          from './pages/Products';
import ProductDetail     from './pages/ProductDetail';
import { ProductOverview, ProductReviews, ProductSpecs } from './pages/ProductNested';
import Contact           from './pages/Contact';
import Login             from './pages/Login';
import Dashboard         from './pages/Dashboard';
import DeploymentGuide   from './pages/DeploymentGuide';
import NotFound          from './pages/NotFound';
import './App.css';

export default function App() {
  return (
    <AuthProvider>
      <Navbar />
      <Routes>
        <Route path="/"           element={<Home />} />
        <Route path="/products"   element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />}>
          <Route index             element={<ProductOverview />} />
          <Route path="reviews"    element={<ProductReviews />} />
          <Route path="specs"      element={<ProductSpecs />} />
        </Route>
        <Route path="/contact"    element={<ProtectedRoute><Contact /></ProtectedRoute>} />
        <Route path="/dashboard"  element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/deployment" element={<DeploymentGuide />} />
        <Route path="/login"      element={<Login />} />
        <Route path="*"           element={<NotFound />} />
      </Routes>
    </AuthProvider>
  );
}

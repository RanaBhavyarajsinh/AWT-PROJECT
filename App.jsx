import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './AuthContext';
import Users from './users';
import UserLogin from './user_login';
import UserReg from './user_reg';
import Products from './products';
import P1 from './p1';
import P2 from './p2';
import P3 from './p3';
import Cart from './cart';
import AdminApp from './admin/AdminApp';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Users />} />
          <Route path="/login" element={<UserLogin />} />
          <Route path="/register" element={<UserReg />} />
          <Route path="/products" element={<Products />} />
          <Route path="/p1" element={<P1 />} />
          <Route path="/p2" element={<P2 />} />
          <Route path="/p3" element={<P3 />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/admin/*" element={<AdminApp />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

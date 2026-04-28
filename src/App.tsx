/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import FundFlow from "./pages/FundFlow";
import EarlyWarning from "./pages/EarlyWarning";
import Architecture from "./pages/Architecture";
import Security from "./pages/Security";
import Demo from "./pages/Demo";
import Login from "./pages/Login";
import UserDashboard from "./pages/UserDashboard";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route path="/" element={
            <ProtectedRoute allowedRoles={["EMPLOYEE", "ADMIN"]}>
              <Layout><Home /></Layout>
            </ProtectedRoute>
          } />
          
          <Route path="/dashboard" element={
            <ProtectedRoute allowedRoles={["EMPLOYEE", "ADMIN"]}>
              <Layout><Dashboard /></Layout>
            </ProtectedRoute>
          } />
          
          <Route path="/fund-flow" element={
            <ProtectedRoute allowedRoles={["EMPLOYEE", "ADMIN"]}>
              <Layout><FundFlow /></Layout>
            </ProtectedRoute>
          } />
          
          <Route path="/early-warning" element={
            <ProtectedRoute allowedRoles={["EMPLOYEE", "ADMIN"]}>
              <Layout><EarlyWarning /></Layout>
            </ProtectedRoute>
          } />
          
          <Route path="/architecture" element={
            <ProtectedRoute allowedRoles={["EMPLOYEE", "ADMIN", "USER"]}>
              <Layout><Architecture /></Layout>
            </ProtectedRoute>
          } />
          
          <Route path="/security" element={
            <ProtectedRoute allowedRoles={["EMPLOYEE", "ADMIN", "USER"]}>
              <Layout><Security /></Layout>
            </ProtectedRoute>
          } />
          
          <Route path="/demo" element={
            <ProtectedRoute allowedRoles={["EMPLOYEE", "ADMIN"]}>
              <Layout><Demo /></Layout>
            </ProtectedRoute>
          } />

          <Route path="/user/dashboard" element={
            <ProtectedRoute allowedRoles={["USER"]}>
              <Layout><UserDashboard /></Layout>
            </ProtectedRoute>
          } />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}



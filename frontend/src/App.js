import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Books from './pages/Books';
import Customers from './pages/Customers';
import Transactions from './pages/Transactions';
import Users from './pages/Users';

import Layout from './components/Layout';
import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={
          <PrivateRoute>
            <Layout>
              <Navigate to="/dashboard" replace />
            </Layout>
          </PrivateRoute>
        } />

        <Route path="/dashboard" element={
          <PrivateRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </PrivateRoute>
        } />

        <Route path="/books" element={
          <PrivateRoute>
            <Layout>
              <Books />
            </Layout>
          </PrivateRoute>
        } />

        <Route path="/customers" element={
          <PrivateRoute>
            <Layout>
              <Customers />
            </Layout>
          </PrivateRoute>
        } />

        <Route path="/transactions" element={
          <PrivateRoute>
            <Layout>
              <Transactions />
            </Layout>
          </PrivateRoute>
        } />

        <Route path="/users" element={
          <PrivateRoute requireAdmin={true}>
            <Layout>
              <Users />
            </Layout>
          </PrivateRoute>
        } />

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
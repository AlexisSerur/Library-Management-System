import { useState, useEffect } from 'react';
import { booksAPI, customersAPI, borrowsAPI } from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalBooks: 0,
    availableBooks: 0,
    totalCustomers: 0,
    activeBorrows: 0,
    overdueBooks: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [books, customers, borrows] = await Promise.all([
        booksAPI.getAll(),
        customersAPI.getAll(),
        borrowsAPI.getAll({ status: 'active' })
      ]);

      // Calculate stats
      const totalBooks = books.reduce((sum, book) => sum + book.totalCopies, 0);
      const availableBooks = books.reduce((sum, book) => sum + book.availableCopies, 0);
      
      const now = new Date();
      const overdueBooks = borrows.filter(b => 
        !b.returnedAt && new Date(b.dueAt) < now
      ).length;

      setStats({
        totalBooks,
        availableBooks,
        totalCustomers: customers.length,
        activeBorrows: borrows.length,
        overdueBooks
      });
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Books</h3>
          <div className="stat-value">{stats.totalBooks}</div>
        </div>
        
        <div className="stat-card">
          <h3>Available Copies</h3>
          <div className="stat-value">{stats.availableBooks}</div>
        </div>
        
        <div className="stat-card">
          <h3>Total Customers</h3>
          <div className="stat-value">{stats.totalCustomers}</div>
        </div>
        
        <div className="stat-card">
          <h3>Active Borrows</h3>
          <div className="stat-value">{stats.activeBorrows}</div>
        </div>
        
        <div className="stat-card warning">
          <h3>Overdue Books</h3>
          <div className="stat-value">{stats.overdueBooks}</div>
        </div>
      </div>

      <div className="dashboard-info">
        <h2>Welcome to the Library Management System</h2>
        <p>Use the navigation above to manage books, customers, and transactions.</p>
      </div>
    </div>
  );
};

export default Dashboard;
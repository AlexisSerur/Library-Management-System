import { useState, useEffect } from 'react';
import { borrowsAPI, booksAPI, customersAPI } from '../services/api';

const Transactions = () => {
  const [borrows, setBorrows] = useState([]);
  const [books, setBooks] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');

  const [formData, setFormData] = useState({
    customerId: '',
    bookId: '',
    durationDays: 14
  });

  useEffect(() => {
    loadData();
  }, [filterStatus]);

  const loadData = async () => {
    try {
      setLoading(true);
      const params = filterStatus !== 'all' ? { status: filterStatus } : {};
      
      const [borrowsData, booksData, customersData] = await Promise.all([
        borrowsAPI.getAll(params),
        booksAPI.getAll(),
        customersAPI.getAll()
      ]);

      setBorrows(borrowsData);
      setBooks(booksData);
      setCustomers(customersData);
      setError('');
    } catch (err) {
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = () => {
    setFormData({
      customerId: '',
      bookId: '',
      durationDays: 14
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      await borrowsAPI.create(formData);
      await loadData();
      handleCloseModal();
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to create borrow');
    }
  };

  const handleReturn = async (borrowId) => {
    if (!window.confirm('Mark this book as returned?')) {
      return;
    }

    try {
      await borrowsAPI.returnBook(borrowId);
      await loadData();
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to return book');
    }
  };

  const availableBooks = books.filter(b => b.availableCopies > 0);

  const isOverdue = (borrow) => {
    if (borrow.returnedAt) return false;
    return new Date(borrow.dueAt) < new Date();
  };

  if (loading && borrows.length === 0) {
    return <div className="loading">Loading transactions...</div>;
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Borrow Transactions</h1>
        <button onClick={handleOpenModal} className="btn-primary">
          New Borrow
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="filters">
        <label>Filter:</label>
        <select 
          value={filterStatus} 
          onChange={(e) => setFilterStatus(e.target.value)}
          className="filter-select"
        >
          <option value="all">All Transactions</option>
          <option value="active">Active Borrows</option>
          <option value="returned">Returned</option>
        </select>
      </div>

      {borrows.length === 0 ? (
        <div className="empty-state">
          <p>No transactions found</p>
        </div>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Book</th>
              <th>Borrowed</th>
              <th>Due Date</th>
              <th>Returned</th>
              <th>Penalty</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {borrows.map(borrow => (
              <tr key={borrow.id} className={isOverdue(borrow) ? 'row-overdue' : ''}>
                <td>{borrow.customerName}</td>
                <td>{borrow.bookTitle}</td>
                <td>{new Date(borrow.borrowedAt).toLocaleDateString()}</td>
                <td>{new Date(borrow.dueAt).toLocaleDateString()}</td>
                <td>
                  {borrow.returnedAt 
                    ? new Date(borrow.returnedAt).toLocaleDateString()
                    : '-'
                  }
                </td>
                <td>
                  {borrow.penaltyAmount > 0 
                    ? `$${borrow.penaltyAmount.toFixed(2)}`
                    : '-'
                  }
                </td>
                <td>
                  {borrow.returnedAt ? (
                    <span className="status-returned">Returned</span>
                  ) : isOverdue(borrow) ? (
                    <span className="status-overdue">Overdue</span>
                  ) : (
                    <span className="status-active">Active</span>
                  )}
                </td>
                <td>
                  {!borrow.returnedAt && (
                    <button 
                      onClick={() => handleReturn(borrow.id)} 
                      className="btn-small btn-success"
                    >
                      Return
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>New Borrow Transaction</h2>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Customer *</label>
                <select
                  value={formData.customerId}
                  onChange={(e) => setFormData({...formData, customerId: e.target.value})}
                  required
                >
                  <option value="">Select Customer</option>
                  {customers.map(customer => (
                    <option key={customer.id} value={customer.id}>
                      {customer.fullName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Book *</label>
                <select
                  value={formData.bookId}
                  onChange={(e) => setFormData({...formData, bookId: e.target.value})}
                  required
                >
                  <option value="">Select Book</option>
                  {availableBooks.map(book => (
                    <option key={book.id} value={book.id}>
                      {book.title} - {book.author} ({book.availableCopies} available)
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Borrow Duration (days) *</label>
                <input
                  type="number"
                  min="1"
                  max="90"
                  value={formData.durationDays}
                  onChange={(e) => setFormData({...formData, durationDays: e.target.value})}
                  required
                />
              </div>

              <div className="modal-actions">
                <button type="button" onClick={handleCloseModal} className="btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Create Borrow
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Transactions;
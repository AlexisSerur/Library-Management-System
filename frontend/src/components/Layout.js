import { Link, useNavigate, useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-brand">
          <h2>📚 Library Management</h2>
        </div>
        <div className="nav-links">
          <Link 
            to="/dashboard" 
            className={isActive('/dashboard') ? 'active' : ''}
          >
            Dashboard
          </Link>
          <Link 
            to="/books" 
            className={isActive('/books') ? 'active' : ''}
          >
            Books
          </Link>
          <Link 
            to="/customers" 
            className={isActive('/customers') ? 'active' : ''}
          >
            Customers
          </Link>
          <Link 
            to="/transactions" 
            className={isActive('/transactions') ? 'active' : ''}
          >
            Transactions
          </Link>
          {user.role === 'ADMIN' && (
            <Link 
              to="/users" 
              className={isActive('/users') ? 'active' : ''}
            >
              Users
            </Link>
          )}
        </div>
        <div className="nav-user">
          <span className="user-name">{user.name} ({user.role})</span>
          <button onClick={handleLogout} className="btn-logout">
            Logout
          </button>
        </div>
      </nav>
      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

export default Layout;
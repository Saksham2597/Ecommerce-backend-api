import { Link, useNavigate } from 'react-router-dom';

export default function Navbar({ token, setToken }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    setToken(null);
    localStorage.removeItem('token');
    navigate('/auth');
  };

  return (
    <nav className="navbar glass-panel" style={{ borderRadius: 0, borderTop: 'none', borderLeft: 'none', borderRight: 'none', background: 'rgba(15, 23, 42, 0.8)', backdropFilter: 'blur(20px)', position: 'sticky', top: 0, zIndex: 100 }}>
      <Link to="/" className="navbar-brand text-gradient">
        Nexus Store
      </Link>
      <div className="nav-links">
        {token ? (
          <>
            <Link to="/" className="nav-link">Products</Link>
            <Link to="/cart" className="nav-link">Cart</Link>
            <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/auth" className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
            Sign In
          </Link>
        )}
      </div>
    </nav>
  );
}

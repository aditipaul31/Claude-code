import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Icon from '../components/Icon/Icon';
import Button from '../components/Button/Button';
import './Navbar.css';

export default function Navbar({ onToggleSidebar }) {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="navbar__left">
        <button className="navbar__menu-btn" onClick={onToggleSidebar} aria-label="Toggle sidebar">
          <Icon name="menu" />
        </button>
        <Link to="/" className="navbar__brand">
          <Icon name="graduation" size={24} />
          <span>Student Portal</span>
        </Link>
      </div>

      <nav className="navbar__right">
        {isAuthenticated ? (
          <>
            <span className="navbar__user">
              <Icon name="user" size={18} />
              {user.username}
              <span className="navbar__role">{user.role}</span>
            </span>
            <Button variant="ghost" onClick={handleLogout}>
              <Icon name="logout" size={18} /> Logout
            </Button>
          </>
        ) : (
          <>
            <Link to="/login" className="navbar__link">Login</Link>
            <Link to="/register" className="navbar__link navbar__link--cta">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}

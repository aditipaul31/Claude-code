import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { canAccess } from '../utils/roles';
import Icon from '../components/Icon/Icon';
import './Sidebar.css';

// Nav items with the RBAC feature key each one maps to.
const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: 'home', feature: 'home' },
  { to: '/dashboard', label: 'Dashboard', icon: 'dashboard', feature: 'dashboard' },
  { to: '/register', label: 'Register Student', icon: 'add', feature: 'register' },
];

export default function Sidebar({ open }) {
  const { role, isAuthenticated } = useAuth();

  return (
    <aside className={`sidebar ${open ? 'sidebar--open' : ''}`}>
      <nav className="sidebar__nav">
        {NAV_ITEMS.map((item) => {
          // Hide items the current role cannot access.
          if (!canAccess(item.feature, role)) return null;
          // Hide auth-only items when logged out (except public ones).
          if (!isAuthenticated && item.feature === 'dashboard') return null;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `sidebar__item ${isActive ? 'sidebar__item--active' : ''}`
              }
            >
              <Icon name={item.icon} size={18} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar__footer">
        <p className="sidebar__hint">
          {role === 'ADMIN'
            ? 'Admin access: full control'
            : isAuthenticated
            ? 'Student access: view only'
            : 'Please log in'}
        </p>
      </div>
    </aside>
  );
}

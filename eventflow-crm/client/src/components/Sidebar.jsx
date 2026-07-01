import { NavLink } from 'react-router-dom';
import { LuLayoutDashboard, LuUsers, LuUserPlus, LuUser, LuCalendarDays, LuX } from 'react-icons/lu';
import '../styles/Sidebar.css';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LuLayoutDashboard },
  { to: '/leads', label: 'Leads', icon: LuUsers },
  { to: '/leads/new', label: 'Add Lead', icon: LuUserPlus },
  { to: '/profile', label: 'Profile', icon: LuUser },
];

const Sidebar = ({ open, onClose }) => {
  return (
    <>
      {open && <div className="sidebar-overlay" onClick={onClose} />}
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="sidebar-brand">
          <span className="sidebar-brand-icon">
            <LuCalendarDays size={20} />
          </span>
          <div>
            <h2>EventFlow</h2>
            <p>CRM for Planners</p>
          </div>
          <button className="sidebar-close" onClick={onClose} aria-label="Close menu">
            <LuX size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/dashboard'}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={onClose}
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <p>EventFlow CRM v1.0</p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;

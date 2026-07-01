import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LuMenu, LuLogOut, LuChevronDown, LuUser } from 'react-icons/lu';
import useAuth from '../hooks/useAuth';
import { getInitials } from '../utils/format';
import '../styles/Navbar.css';

const PAGE_TITLES = {
  '/dashboard': 'Dashboard',
  '/leads': 'Leads',
  '/leads/new': 'Add Lead',
  '/profile': 'Profile',
};

const Navbar = ({ onMenuClick, title }) => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button className="navbar-menu-btn" onClick={onMenuClick} aria-label="Open menu">
          <LuMenu size={20} />
        </button>
        <h1>{title}</h1>
      </div>

      <div className="navbar-right" ref={menuRef}>
        <button className="navbar-profile" onClick={() => setMenuOpen((o) => !o)}>
          <span className="navbar-avatar">
            {admin?.profilePicture ? (
              <img src={admin.profilePicture} alt={admin.name} />
            ) : (
              getInitials(admin?.name || 'Admin')
            )}
          </span>
          <span className="navbar-name">{admin?.name || 'Admin'}</span>
          <LuChevronDown size={16} />
        </button>

        {menuOpen && (
          <div className="navbar-dropdown">
            <button onClick={() => { setMenuOpen(false); navigate('/profile'); }}>
              <LuUser size={16} /> My Profile
            </button>
            <button onClick={handleLogout} className="danger">
              <LuLogOut size={16} /> Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
export { PAGE_TITLES };

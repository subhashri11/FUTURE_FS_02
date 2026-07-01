import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const getTitle = () => {
    const { pathname } = location;
    if (pathname === '/dashboard') return 'Dashboard';
    if (pathname === '/leads') return 'Leads';
    if (pathname === '/leads/new') return 'Add Lead';
    if (pathname === '/profile') return 'Profile';
    if (pathname.startsWith('/leads/') && pathname.endsWith('/edit')) return 'Edit Lead';
    if (pathname.startsWith('/leads/')) return 'Lead Details';
    return 'EventFlow CRM';
  };

  const title = getTitle();

  return (
    <div className="app-shell">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-content">
        <Navbar onMenuClick={() => setSidebarOpen(true)} title={title} />
        <div className="page-body">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;

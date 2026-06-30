import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Footer from './Footer';
import './MainLayout.css';

/**
 * Shared app shell: Navbar (top), Sidebar (left), Footer (bottom) on every page.
 */
export default function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="layout">
      <Navbar onToggleSidebar={() => setSidebarOpen((o) => !o)} />
      <div className="layout__body">
        <Sidebar open={sidebarOpen} />
        {sidebarOpen && (
          <div className="layout__overlay" onClick={() => setSidebarOpen(false)} />
        )}
        <main className="layout__content">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}

import React from 'react';
import { LayoutDashboard, BookOpen, CalendarDays, MessageSquare, Folder, LogOut } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', active: false },
    { icon: <BookOpen size={20} />, label: 'Courses', active: true },
    { icon: <CalendarDays size={20} />, label: 'Schedule', active: false },
    { icon: <MessageSquare size={20} />, label: 'Messages', active: false },
    { icon: <Folder size={20} />, label: 'Resources', active: false },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">
           <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="3" y="3" width="6" height="6" rx="1.5" fill="currentColor"/>
            <rect x="15" y="3" width="6" height="6" rx="1.5" fill="currentColor"/>
            <rect x="3" y="15" width="6" height="6" rx="1.5" fill="currentColor"/>
            <rect x="15" y="15" width="6" height="6" rx="1.5" fill="currentColor"/>
          </svg>
        </div>
        <span className="logo-text">SUCCESS</span>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item, index) => (
          <a
            key={index}
            href="#"
            className={`nav-item ${item.active ? 'active' : ''}`}
          >
            <div className="nav-icon">{item.icon}</div>
            <span className="nav-label">{item.label}</span>
          </a>
        ))}
      </nav>

      <div className="sidebar-footer">
        <a href="#" className="nav-item logout">
          <div className="nav-icon"><LogOut size={20} /></div>
          <span className="nav-label">Log out</span>
        </a>
      </div>
    </aside>
  );
};

export default Sidebar;

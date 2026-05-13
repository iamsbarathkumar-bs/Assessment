import React from 'react';
import { Bell } from 'lucide-react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <h1 className="page-title">Courses.</h1>
      
      <div className="header-profile">
        <button className="notification-btn">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>
        
        <div className="user-info">
          <span className="user-name">Grace Walker</span>
          <div className="user-avatar">GW</div>
        </div>
      </div>
    </header>
  );
};

export default Header;

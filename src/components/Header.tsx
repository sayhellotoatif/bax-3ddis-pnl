import React from 'react';
import { Search, Bell, Menu } from 'lucide-react';
import './Header.css';

interface HeaderProps {
  onMenuToggle: () => void;
  sidebarCollapsed: boolean;
}

const Header: React.FC<HeaderProps> = ({ onMenuToggle, sidebarCollapsed }) => {
  return (
    <header className="header">
      <div className="header-left">
        <button 
          className="menu-toggle"
          onClick={onMenuToggle}
          aria-label="Toggle sidebar"
        >
          <Menu size={20} />
        </button>
        <div className="header-brand">
          <div className="brand-logo">C</div>
          <span className="brand-name">AxisPanel</span>
        </div>
      </div>

      <div className="header-center">
        <div className="search-container">
          <Search size={16} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="search-input"
          />
        </div>
      </div>

      <div className="header-right">
        <button className="header-icon-btn" aria-label="Search">
          <Search size={18} />
        </button>
        <button className="header-icon-btn notification-btn" aria-label="Notifications">
          <Bell size={18} />
          <span className="notification-badge"></span>
        </button>
        <div className="user-profile">
          <div className="user-info">
            <span className="user-name">Ferda Alexandra</span>
            <span className="user-role">Admin store</span>
          </div>
          <div className="user-avatar">
            <img src="https://i.pinimg.com/736x/d0/a2/44/d0a244ecd129083cb54bb7957019d078.jpg" 
              alt="Ferda Alexandra"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
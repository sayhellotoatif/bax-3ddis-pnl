import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  BarChart3, 
  FileText, 
  Package, 
  Users, 
  CreditCard, 
  FileBarChart, 
  Settings, 
  MessageCircle, 
  HelpCircle 
} from 'lucide-react';
import UpgradeCard from './UpgradeCard';
import './Sidebar.css';

interface SidebarProps {
  collapsed: boolean;
  onUpgrade: () => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3, path: '/dashboard', section: 'MENU' },
  { id: 'report', label: 'Report', icon: FileText, path: '/report', section: 'MENU' },
  { id: 'products', label: 'Products', icon: Package, path: '/products', section: 'MENU' },
  { id: 'consumer', label: 'Consumer', icon: Users, path: '/consumer', section: 'MENU' },
  { id: 'transactions', label: 'Transactions', icon: CreditCard, path: '/transactions', section: 'FINANCIAL' },
  { id: 'invoices', label: 'Invoices', icon: FileBarChart, path: '/invoices', section: 'FINANCIAL' },
  { id: 'settings', label: 'Settings', icon: Settings, path: '/settings', section: 'TOOLS' },
  { id: 'feedback', label: 'Feedback', icon: MessageCircle, path: '/feedback', section: 'TOOLS' },
  { id: 'help', label: 'Help', icon: HelpCircle, path: '/help', section: 'TOOLS' },
];

const Sidebar: React.FC<SidebarProps> = ({ collapsed, onUpgrade }) => {
  const sections = ['MENU', 'FINANCIAL', 'TOOLS'];

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="sidebar-brand">
          <div className="brand-logo">C</div>
          {!collapsed && <span className="brand-name">AxisPanel</span>}
        </div>
      </div>

      <nav className="sidebar-nav">
        {sections.map(section => {
          const sectionItems = menuItems.filter(item => item.section === section);
          
          return (
            <div key={section} className="nav-section">
              {!collapsed && (
                <div className="section-title">{section}</div>
              )}
              <div className="nav-items">
                {sectionItems.map(item => (
                  <NavLink
                    key={item.id}
                    to={item.path}
                    className={({ isActive }) => 
                      `nav-item ${isActive ? 'active' : ''}`
                    }
                    title={collapsed ? item.label : undefined}
                  >
                    <item.icon size={18} className="nav-icon" />
                    {!collapsed && <span className="nav-label">{item.label}</span>}
                  </NavLink>
                ))}
              </div>
            </div>
          );
        })}
      </nav>

      {!collapsed && (
        <div className="sidebar-footer">
          <UpgradeCard onUpgrade={onUpgrade} />
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
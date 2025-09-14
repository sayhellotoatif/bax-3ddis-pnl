import React from 'react';
import { User, Bell, Lock, CreditCard, Globe, Palette } from 'lucide-react';

const Settings: React.FC = () => {
  const settingsSections = [
    {
      title: 'Account Settings',
      icon: <User size={20} />,
      items: [
        { label: 'Profile Information', description: 'Update your personal details and avatar' },
        { label: 'Email Preferences', description: 'Manage your email notification settings' },
        { label: 'Password & Security', description: 'Change password and enable two-factor authentication' }
      ]
    },
    {
      title: 'Notifications',
      icon: <Bell size={20} />,
      items: [
        { label: 'Push Notifications', description: 'Receive notifications about important updates' },
        { label: 'Email Notifications', description: 'Get updates via email' },
        { label: 'SMS Notifications', description: 'Receive text message alerts' }
      ]
    },
    {
      title: 'Security',
      icon: <Lock size={20} />,
      items: [
        { label: 'Two-Factor Authentication', description: 'Add an extra layer of security' },
        { label: 'Login History', description: 'View recent account activity' },
        { label: 'API Keys', description: 'Manage your API access keys' }
      ]
    },
    {
      title: 'Billing',
      icon: <CreditCard size={20} />,
      items: [
        { label: 'Subscription Plan', description: 'Manage your current subscription' },
        { label: 'Payment Methods', description: 'Add or remove payment methods' },
        { label: 'Billing History', description: 'View past invoices and payments' }
      ]
    },
    {
      title: 'Preferences',
      icon: <Palette size={20} />,
      items: [
        { label: 'Theme', description: 'Choose between light and dark mode' },
        { label: 'Language', description: 'Select your preferred language' },
        { label: 'Time Zone', description: 'Set your local time zone' }
      ]
    }
  ];

  return (
    <div className="page-container animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Manage your account and application preferences</p>
        </div>
      </div>
      <br></br>

      <div className="settings-grid">
        {settingsSections.map((section, index) => (
          <div 
            key={section.title} 
            className="card settings-section animate-slide-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="section-header">
              <div className="section-icon">{section.icon}</div>
              <h3 className="section-title">{section.title}</h3>
            </div>
            
            <div className="section-items">
              {section.items.map((item, itemIndex) => (
                <div key={itemIndex} className="setting-item">
                  <div className="setting-info">
                    <div className="setting-label">{item.label}</div>
                    <div className="setting-description">{item.description}</div>
                  </div>
                  <button className="setting-action">Configure</button>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Profile Card */}
        <div className="card profile-card animate-slide-in" style={{ animationDelay: '0.5s' }}>
          <div className="profile-header">
            <div className="profile-avatar">
              <img 
                src="https://i.pinimg.com/736x/d0/a2/44/d0a244ecd129083cb54bb7957019d078.jpg" 
                alt="Profile"
              />
            </div>
            <div className="profile-info">
              <h3 className="profile-name">Ferda Alexandra</h3>
              <p className="profile-role">Admin store</p>
              <p className="profile-email">ferda.alexandra@example.com</p>
            </div>
          </div>
          
          <div className="profile-stats">
            <div className="stat-item">
              <div className="stat-value">2.5K</div>
              <div className="stat-label">Orders</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">89%</div>
              <div className="stat-label">Success Rate</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">156</div>
              <div className="stat-label">Reviews</div>
            </div>
          </div>
          
          <button className="btn-primary" style={{ width: '100%', marginTop: 'var(--spacing-l)' }}>
            Edit Profile
          </button>
        </div>
      </div>

      <style>{`
        .settings-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: var(--spacing-l);
        }

        .settings-section {
          padding: var(--spacing-l);
        }

        .section-header {
          display: flex;
          align-items: center;
          gap: var(--spacing-m);
          margin-bottom: var(--spacing-l);
          padding-bottom: var(--spacing-m);
          border-bottom: 1px solid var(--subtle-border);
        }

        .section-icon {
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, var(--primary-blue) 0%, var(--primary-purple) 100%);
          border-radius: var(--radius-s);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .section-title {
          font-size: var(--font-size-h2);
          font-weight: var(--font-weight-semibold);
          color: var(--neutral-900);
        }

        .section-items {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-m);
        }

        .setting-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--spacing-m);
          border: 1px solid var(--subtle-border);
          border-radius: var(--radius-s);
          transition: all 0.2s ease;
        }

        .setting-item:hover {
          background: var(--background-body);
          border-color: var(--primary-blue);
        }

        .setting-info {
          flex: 1;
        }

        .setting-label {
          font-size: var(--font-size-body);
          font-weight: var(--font-weight-semibold);
          color: var(--neutral-900);
          margin-bottom: 2px;
        }

        .setting-description {
          font-size: var(--font-size-caption);
          color: var(--neutral-700);
          line-height: 1.4;
        }

        .setting-action {
          background: var(--background-body);
          border: 1px solid var(--subtle-border);
          border-radius: var(--radius-s);
          padding: var(--spacing-s) var(--spacing-m);
          font-size: var(--font-size-caption);
          font-weight: var(--font-weight-semibold);
          color: var(--neutral-700);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .setting-action:hover {
          background: var(--primary-blue);
          border-color: var(--primary-blue);
          color: white;
        }

        .profile-card {
          padding: var(--spacing-l);
          height: fit-content;
        }

        .profile-header {
          text-align: center;
          margin-bottom: var(--spacing-l);
        }

        .profile-avatar {
          width: 80px;
          height: 80px;
          border-radius: var(--radius-full);
          overflow: hidden;
          margin: 0 auto var(--spacing-m);
          border: 4px solid var(--subtle-border);
        }

        .profile-avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .profile-name {
          font-size: var(--font-size-h2);
          font-weight: var(--font-weight-semibold);
          color: var(--neutral-900);
          margin-bottom: 4px;
        }

        .profile-role {
          font-size: var(--font-size-body);
          color: var(--primary-blue);
          font-weight: var(--font-weight-semibold);
          margin-bottom: 2px;
        }

        .profile-email {
          font-size: var(--font-size-caption);
          color: var(--neutral-700);
        }

        .profile-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--spacing-m);
          padding: var(--spacing-l) 0;
          border-top: 1px solid var(--subtle-border);
        }

        .stat-item {
          text-align: center;
        }

        .stat-value {
          font-size: 20px;
          font-weight: var(--font-weight-bold);
          color: var(--neutral-900);
          margin-bottom: 4px;
        }

        .stat-label {
          font-size: var(--font-size-caption);
          color: var(--neutral-700);
        }

        @media (max-width: 1024px) {
          .settings-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Settings;
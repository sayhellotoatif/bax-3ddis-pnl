import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Report from './pages/Report';
import Products from './pages/Products';
import Consumer from './pages/Consumer';
import Transactions from './pages/Transactions';
import Invoices from './pages/Invoices';
import Settings from './pages/Settings';
import Feedback from './pages/Feedback';
import Help from './pages/Help';
import UpgradeModal from './components/UpgradeModal';
import './styles/globals.css';

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  return (
    <Router>
      <div className="app">
        <Header 
          onMenuToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          sidebarCollapsed={sidebarCollapsed}
        />
        <div className="app-body">
          <Sidebar 
            collapsed={sidebarCollapsed}
            onUpgrade={() => setShowUpgradeModal(true)}
          />
          <main className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/report" element={<Report />} />
              <Route path="/products" element={<Products />} />
              <Route path="/consumer" element={<Consumer />} />
              <Route path="/transactions" element={<Transactions />} />
              <Route path="/invoices" element={<Invoices />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/feedback" element={<Feedback />} />
              <Route path="/help" element={<Help />} />
            </Routes>
          </main>
        </div>
        {showUpgradeModal && (
          <UpgradeModal onClose={() => setShowUpgradeModal(false)} />
        )}
      </div>
    </Router>
  );
}

export default App;
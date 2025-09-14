import React from 'react';
import { Crown } from 'lucide-react';
import './UpgradeCard.css';

interface UpgradeCardProps {
  onUpgrade: () => void;
}

const UpgradeCard: React.FC<UpgradeCardProps> = ({ onUpgrade }) => {
  return (
    <div className="upgrade-card">
      <div className="upgrade-icon">
        <Crown size={24} />
      </div>
      <div className="upgrade-content">
        <h3 className="upgrade-title">Upgrade Pro</h3>
        <p className="upgrade-description">
          Discover the features of all components
        </p>
        <button 
          className="upgrade-btn"
          onClick={onUpgrade}
        >
          Upgrade $30
        </button>
      </div>
    </div>
  );
};

export default UpgradeCard;
import React, { useEffect } from 'react';
import { X, CheckCircle } from 'lucide-react';
import './UpgradeModal.css';

interface UpgradeModalProps {
  onClose: () => void;
}

const UpgradeModal: React.FC<UpgradeModalProps> = ({ onClose }) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>
        
        <div className="modal-body">
          <div className="success-icon">
            <CheckCircle size={48} />
          </div>
          <h2 className="modal-title">Upgrade Successful!</h2>
          <p className="modal-description">
            Thank you for upgrading to AxisPanel Pro. You now have access to all premium features.
          </p>
          <div className="modal-features">
            <div className="feature-item">✓ Advanced Analytics</div>
            <div className="feature-item">✓ Custom Reports</div>
            <div className="feature-item">✓ Priority Support</div>
            <div className="feature-item">✓ API Access</div>
          </div>
          <button className="modal-btn" onClick={onClose}>
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpgradeModal;
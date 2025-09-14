import React, { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import './MetricCard.css';

interface MetricCardProps {
  title: string;
  value: string;
  trend?: string;
  trendColor?: 'green' | 'red';
  icon?: React.ReactNode;
  gradient?: boolean;
  delay?: number;
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  trend,
  trendColor = 'green',
  icon,
  gradient = false,
  delay = 0
}) => {
  const [animatedValue, setAnimatedValue] = useState('0');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
      animateValue();
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  const animateValue = () => {
    const numericValue = parseFloat(value.replace(/[^\d.]/g, ''));
    const duration = 1000;
    const steps = 60;
    const stepValue = numericValue / steps;
    let currentValue = 0;
    
    const timer = setInterval(() => {
      currentValue += stepValue;
      if (currentValue >= numericValue) {
        currentValue = numericValue;
        clearInterval(timer);
      }
      
      const formattedValue = value.includes('$') 
        ? `$${currentValue.toFixed(3).replace(/\.000$/, '')}`
        : Math.floor(currentValue).toLocaleString();
      
      setAnimatedValue(formattedValue);
    }, duration / steps);
  };

  return (
    <div className={`metric-card ${gradient ? 'gradient' : ''} ${isVisible ? 'visible' : ''}`}>
      {icon && <div className="metric-icon">{icon}</div>}
      <div className="metric-content">
        <h3 className="metric-title">{title}</h3>
        <div className="metric-value">{animatedValue}</div>
        {trend && (
          <div className={`metric-trend ${trendColor}`}>
            {trendColor === 'green' ? (
              <TrendingUp size={12} />
            ) : (
              <TrendingDown size={12} />
            )}
            <span>{trend}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default MetricCard;
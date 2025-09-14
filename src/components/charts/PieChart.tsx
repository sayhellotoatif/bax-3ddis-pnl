import React, { useEffect, useState } from 'react';
import './PieChart.css';

interface PieData {
  country: string;
  value: number;
  total: number;
}

interface PieChartProps {
  data: PieData[];
  title: string;
  subtitle: string;
}

const PieChart: React.FC<PieChartProps> = ({ data, title, subtitle }) => {
  const [animatedData, setAnimatedData] = useState(data.map(item => ({ ...item, value: 0 })));
  const [isVisible, setIsVisible] = useState(false);

  const colors = ['#5D5FEF', '#8A67EB', '#26D380', '#4AF095', '#EE5858'];

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
      animateChart();
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  const animateChart = () => {
    const duration = 1500;
    const steps = 60;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      
      setAnimatedData(data.map(item => ({
        ...item,
        value: item.value * progress
      })));

      if (currentStep >= steps) {
        clearInterval(timer);
        setAnimatedData(data);
      }
    }, duration / steps);
  };

  const total = data.reduce((sum, item) => sum + item.value, 0);
  
  return (
    <div className={`pie-chart-container ${isVisible ? 'visible' : ''}`}>
      <div className="chart-header">
        <h3 className="chart-title">{title}</h3>
        <p className="chart-subtitle">{subtitle}</p>
      </div>

      <div className="pie-chart-content">
        <div className="pie-chart">
          <svg viewBox="0 0 100 100" className="pie-svg">
            {animatedData.map((item, index) => {
              const percentage = (item.value / total) * 100;
              const angle = (percentage / 100) * 360;
              const radius = 40 - (index * 3);
              
              const circumference = 2 * Math.PI * radius;
              const strokeDasharray = circumference;
              const strokeDashoffset = circumference - (circumference * (item.value / total));
              
              return (
                <circle
                  key={item.country}
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="none"
                  stroke={colors[index]}
                  strokeWidth="6"
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                  transform="rotate(-90 50 50)"
                  className="pie-segment"
                  style={{ animationDelay: `${index * 0.2}s` }}
                />
              );
            })}
          </svg>
          
          <div className="pie-center">
            <div className="pie-center-value">
              {data.reduce((sum, item) => sum + item.value, 0)}
            </div>
            <div className="pie-center-label">Customers</div>
          </div>
        </div>

        <div className="pie-legend">
          {data.map((item, index) => (
            <div 
              key={item.country} 
              className="legend-item"
              style={{ animationDelay: `${index * 0.1 + 0.8}s` }}
            >
              <div className="legend-indicator" style={{ backgroundColor: colors[index] }}></div>
              <div className="legend-details">
                <div className="legend-country">{item.country}</div>
                <div className="legend-stats">
                  <span className="legend-value">{item.value}</span>
                  <span className="legend-total">of {item.total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PieChart;
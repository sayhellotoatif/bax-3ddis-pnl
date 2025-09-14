import React, { useEffect, useState } from 'react';
import './DonutChart.css';

interface DonutData {
  category: string;
  sales: number;
  trend: string;
  color: string;
}

interface DonutChartProps {
  data: DonutData[];
  title: string;
  centerValue: string;
  centerLabel: string;
}

const DonutChart: React.FC<DonutChartProps> = ({ 
  data, 
  title, 
  centerValue, 
  centerLabel 
}) => {
  const [animatedData, setAnimatedData] = useState(data.map(item => ({ ...item, sales: 0 })));
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
      animateChart();
    }, 500);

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
        sales: item.sales * progress
      })));

      if (currentStep >= steps) {
        clearInterval(timer);
        setAnimatedData(data);
      }
    }, duration / steps);
  };

  const total = data.reduce((sum, item) => sum + item.sales, 0);
  let cumulativePercentage = 0;

  const createPath = (percentage: number, cumulativePercentage: number) => {
    const startAngle = (cumulativePercentage / 100) * 360 - 90;
    const endAngle = ((cumulativePercentage + percentage) / 100) * 360 - 90;
    
    const startAngleRad = (Math.PI / 180) * startAngle;
    const endAngleRad = (Math.PI / 180) * endAngle;
    
    const x1 = 50 + 35 * Math.cos(startAngleRad);
    const y1 = 50 + 35 * Math.sin(startAngleRad);
    const x2 = 50 + 35 * Math.cos(endAngleRad);
    const y2 = 50 + 35 * Math.sin(endAngleRad);
    
    const largeArcFlag = percentage > 50 ? 1 : 0;
    
    return `M 50,50 L ${x1},${y1} A 35,35 0 ${largeArcFlag},1 ${x2},${y2} z`;
  };

  return (
    <div className={`donut-chart-container ${isVisible ? 'visible' : ''}`}>
      <div className="chart-header">
        <h3 className="chart-title">{title}</h3>
        <div className="chart-subtitle">{centerLabel}</div>
      </div>
      
      <div className="donut-chart">
        <svg viewBox="0 0 100 100" className="donut-svg">
          {animatedData.map((item, index) => {
            const percentage = (item.sales / total) * 100;
            const path = createPath(percentage, cumulativePercentage);
            cumulativePercentage += percentage;
            
            return (
              <path
                key={item.category}
                d={path}
                fill={item.color}
                className="donut-segment"
                style={{ animationDelay: `${index * 0.2}s` }}
              />
            );
          })}
          <circle
            cx="50"
            cy="50"
            r="20"
            fill="var(--surface)"
            className="donut-center"
          />
        </svg>
        
        <div className="donut-center-text">
          <div className="center-value">{centerValue}</div>
          <div className="center-label">Products Sales</div>
        </div>
      </div>

      <div className="donut-legend">
        {data.map((item, index) => (
          <div key={item.category} className="legend-item" style={{ animationDelay: `${index * 0.1 + 0.5}s` }}>
            <div className="legend-row">
              <div className="legend-indicator" style={{ backgroundColor: item.color }}></div>
              <span className="legend-label">{item.category}</span>
              <span className="legend-value">{item.sales.toFixed(3)}</span>
              <span className={`legend-trend ${item.trend.startsWith('+') ? 'positive' : 'negative'}`}>
                {item.trend}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DonutChart;
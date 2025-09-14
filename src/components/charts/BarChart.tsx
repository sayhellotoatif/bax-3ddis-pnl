import React, { useEffect, useState } from 'react';
import './BarChart.css';

interface BarData {
  month: string;
  products: number;
  sales: number;
}

interface BarChartProps {
  data: BarData[];
  title: string;
  subtitle: string;
}

const BarChart: React.FC<BarChartProps> = ({ data, title, subtitle }) => {
  const [animatedHeights, setAnimatedHeights] = useState(data.map(() => 0));
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [tooltipData, setTooltipData] = useState<{ x: number; y: number; data: BarData } | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
      animateBars();
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  const animateBars = () => {
    const maxProducts = Math.max(...data.map(item => item.products));
    const duration = 1200;
    const steps = 60;
    
    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      
      setAnimatedHeights(data.map(item => 
        (item.products / maxProducts) * 100 * progress
      ));

      if (currentStep >= steps) {
        clearInterval(timer);
        setAnimatedHeights(data.map(item => 
          (item.products / maxProducts) * 100
        ));
      }
    }, duration / steps);
  };

  const handleMouseEnter = (index: number, event: React.MouseEvent) => {
  setHoveredIndex(index);
  const rect = event.currentTarget.getBoundingClientRect();
  const containerRect = event.currentTarget.closest('.bar-chart-container')?.getBoundingClientRect();

  if (containerRect) {
    setTooltipData({
      x: rect.left - containerRect.left + rect.width / 2,
      y: rect.top - containerRect.top - 10,
      data: data[index]
    });
  }
};

  const handleMouseLeave = () => {
    setHoveredIndex(null);
    setTooltipData(null);
  };

  return (
    <div className={`bar-chart-container ${isVisible ? 'visible' : ''}`}>
      <div className="chart-header">
        <h3 className="chart-title">{title}</h3>
        <p className="chart-subtitle">{subtitle}</p>
        <div className="chart-period">This year</div>
      </div>

      <div className="bar-chart">
        <div className="y-axis">
          {[60, 50, 40, 30, 20, 10, 0].map(value => (
            <div key={value} className="y-axis-label">
              {value}K
            </div>
          ))}
        </div>

        <div className="chart-area">
          <div className="bars-container">
            {data.map((item, index) => (
              <div
                key={item.month}
                className="bar-group"
                onMouseEnter={(e) => handleMouseEnter(index, e)}
                onMouseLeave={handleMouseLeave}
              >
                <div
                  className={`bar ${hoveredIndex === index ? 'hovered' : ''}`}
                  style={{ 
                    height: `${animatedHeights[index]}%`,
                    animationDelay: `${index * 0.1}s`
                  }}
                />
                <div className="x-axis-label">{item.month}</div>
              </div>
            ))}
          </div>
          
          <div className="chart-grid">
            {[0, 1, 2, 3, 4, 5].map(line => (
              <div key={line} className="grid-line" />
            ))}
          </div>
        </div>
      </div>

      {tooltipData && (
        <div 
          className="chart-tooltip"
          style={{ 
            left: tooltipData.x,
            top: tooltipData.y 
          }}
        >
          <div className="tooltip-value">
            {tooltipData.data.products.toLocaleString()} Products
          </div>
          <div className="tooltip-value">
            {tooltipData.data.sales.toLocaleString()} Products
          </div>
        </div>
      )}
    </div>
  );
};

export default BarChart;
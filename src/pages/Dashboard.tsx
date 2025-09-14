import React from 'react';
import { DollarSign, ShoppingCart, Users, Package } from 'lucide-react';
import MetricCard from '../components/MetricCard';
import DonutChart from '../components/charts/DonutChart';
import BarChart from '../components/charts/BarChart';
import PieChart from '../components/charts/PieChart';

const Dashboard: React.FC = () => {
  const metricsData = [
    { title: 'Total Sales', value: '612.917', trend: '+2.08%', trendColor: 'green' as const, icon: <DollarSign size={20} />, gradient: true },
    { title: 'Total Orders', value: '34.760', trend: '+12.4%', trendColor: 'green' as const, icon: <ShoppingCart size={20} /> },
    { title: 'Visitor', value: '14.987', trend: '-2.08%', trendColor: 'red' as const, icon: <Users size={20} /> },
    { title: 'Total Sold Products', value: '12.987', trend: '+12.1%', trendColor: 'green' as const, icon: <Package size={20} /> },
  ];

  const productStatisticData = [
    { category: 'Electronic', sales: 2.487, trend: '+1.8%', color: '#4AF095' },
    { category: 'Games', sales: 1.828, trend: '+2.3%', color: '#26D380' },
    { category: 'Furniture', sales: 1.463, trend: '-1.04%', color: '#EE5858' }
  ];

  const customerHabitsData = [
    { month: 'Jan', products: 42000, sales: 28000 },
    { month: 'Feb', products: 38000, sales: 24000 },
    { month: 'Mar', products: 45000, sales: 32000 },
    { month: 'Apr', products: 52000, sales: 40000 },
    { month: 'May', products: 48000, sales: 36000 },
    { month: 'Jun', products: 55000, sales: 45000 },
    { month: 'Jul', products: 49000, sales: 38000 }
  ];

  const customerGrowthData = [
    { country: 'United States', value: 287, total: 2417 },
    { country: 'Germany', value: 201, total: 1823 },
    { country: 'Australia', value: 145, total: 812 },
    { country: 'France', value: 89, total: 601 }
  ];

  return (
    <div className="page-container animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Sales Report</h1>
        <p className="page-subtitle">Friday, December 16th 2023</p>
      </div>
      <br></br>

      <div className="dashboard-grid">
        {/* Metrics Row */}
        <div className="metrics-grid grid grid-cols-4">
          {metricsData.map((metric, index) => (
            <MetricCard
              key={metric.title}
              title={metric.title}
              value={metric.value}
              trend={metric.trend}
              trendColor={metric.trendColor}
              icon={metric.icon}
              gradient={metric.gradient}
              delay={index * 100}
            />
          ))}
        </div>

        <br></br>

        {/* Charts Row */}
        <div className="charts-grid grid grid-cols-3" style={{ gridTemplateColumns: '1fr 1.5fr 1fr' }}>
          <DonutChart
            data={productStatisticData}
            title="Product Statistic"
            centerValue="9.829"
            centerLabel="Track your product sales"
          />
          
          <BarChart
            data={customerHabitsData}
            title="Customer Habits"
            subtitle="Track your customer habits"
          />
          
          <PieChart
            data={customerGrowthData}
            title="Customer Growth"
            subtitle="Track customer by locations"
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
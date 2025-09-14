import React from 'react';
import { Users, UserPlus, UserCheck, UserX } from 'lucide-react';
import MetricCard from '../components/MetricCard';

const Consumer: React.FC = () => {
  const consumerMetrics = [
    { title: 'Total Customers', value: '15.247', trend: '+18.2%', trendColor: 'green' as const, icon: <Users size={20} /> },
    { title: 'New Customers', value: '1.892', trend: '+25.6%', trendColor: 'green' as const, icon: <UserPlus size={20} /> },
    { title: 'Active Customers', value: '12.156', trend: '+12.3%', trendColor: 'green' as const, icon: <UserCheck size={20} /> },
    { title: 'Churned Customers', value: '423', trend: '-8.1%', trendColor: 'green' as const, icon: <UserX size={20} /> },
  ];

  const customersList = [
    { 
      name: 'Leo Dubois', 
      email: 'leo.dubois@example.com', 
      totalOrders: 23, 
      totalSpent: '$2,847', 
      lastOrder: '2023-12-15',
      status: 'Active',
      avatar: 'https://i.pinimg.com/1200x/4d/b3/c7/4db3c7d08d6f578d58177555a057827e.jpg'
    },
    { 
      name: 'Anya Sharma', 
      email: 'anya.sharma@example.com', 
      totalOrders: 45, 
      totalSpent: '$5,234', 
      lastOrder: '2023-12-14',
      status: 'VIP',
      avatar: 'https://i.pinimg.com/736x/a4/bb/7d/a4bb7dd0fb40ebd9a23ff9dcea4afc47.jpg'
    },
    { 
      name: 'Chloe Rodriguez', 
      email: 'chloe.rodriguez@example.com', 
      totalOrders: 12, 
      totalSpent: '$1,456', 
      lastOrder: '2023-12-10',
      status: 'Active',
      avatar: 'https://i.pinimg.com/736x/e5/25/ac/e525acb2cfb891d45e1e2110b5962fad.jpg'
    },
    { 
      name: 'Isabella Rossi', 
      email: 'isabella.rossi@example.com', 
      totalOrders: 8, 
      totalSpent: '$892', 
      lastOrder: '2023-11-28',
      status: 'Inactive',
      avatar: 'https://i.pinimg.com/1200x/c4/e1/4f/c4e14fad8db4c41e46c493cf757cc428.jpg'
    },
    { 
      name: 'Mateo Castillo', 
      email: 'mateo.castillo@example.com', 
      totalOrders: 67, 
      totalSpent: '$8,924', 
      lastOrder: '2023-12-16',
      status: 'VIP',
      avatar: 'https://i.pinimg.com/1200x/6a/d1/57/6ad157c8278e090a7151341adc8eaaa6.jpg'
    }
  ];

  return (
    <div className="page-container animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Customers</h1>
          <p className="page-subtitle">Manage your customer relationships</p>
        </div>
        <button className="btn-primary">
          <UserPlus size={16} style={{ marginRight: 'var(--spacing-s)' }} />
          Add Customer
        </button>
      </div>

      <div className="grid grid-cols-4" style={{ marginBottom: 'var(--spacing-xl)' }}>
        {consumerMetrics.map((metric, index) => (
          <MetricCard
            key={metric.title}
            title={metric.title}
            value={metric.value}
            trend={metric.trend}
            trendColor={metric.trendColor}
            icon={metric.icon}
            delay={index * 100}
          />
        ))}
      </div>

      <div className="card" style={{ padding: 'var(--spacing-l)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-l)' }}>
          <h2 style={{ fontSize: 'var(--font-size-h2)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--neutral-900)' }}>
            Customer List
          </h2>
          <div style={{ display: 'flex', gap: 'var(--spacing-s)' }}>
            <select className="filter-select">
              <option>All Status</option>
              <option>Active</option>
              <option>VIP</option>
              <option>Inactive</option>
            </select>
          </div>
        </div>

        <div className="table-container">
          <table className="customers-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Email</th>
                <th>Total Orders</th>
                <th>Total Spent</th>
                <th>Last Order</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {customersList.map((customer, index) => (
                <tr key={index} className="animate-slide-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-m)' }}>
                      <img 
                        src={customer.avatar} 
                        alt={customer.name}
                        style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-full)', objectFit: 'cover' }}
                      />
                      <div>
                        <div style={{ fontWeight: 'var(--font-weight-semibold)', color: 'var(--neutral-900)' }}>
                          {customer.name}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td style={{ color: 'var(--neutral-700)' }}>{customer.email}</td>
                  <td style={{ fontWeight: 'var(--font-weight-semibold)' }}>{customer.totalOrders}</td>
                  <td style={{ fontWeight: 'var(--font-weight-semibold)' }}>{customer.totalSpent}</td>
                  <td>{customer.lastOrder}</td>
                  <td>
                    <span className={`status-badge ${customer.status.toLowerCase()}`}>
                      {customer.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 'var(--spacing-s)' }}>
                      <button className="action-btn">View</button>
                      <button className="action-btn">Edit</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: var(--spacing-l);
        }

        .filter-select {
          padding: var(--spacing-s) var(--spacing-m);
          border: 1px solid var(--subtle-border);
          border-radius: var(--radius-s);
          background: var(--surface);
          color: var(--neutral-700);
          cursor: pointer;
        }

        .table-container {
          overflow-x: auto;
        }

        .customers-table {
          width: 100%;
          border-collapse: collapse;
        }

        .customers-table th {
          text-align: left;
          padding: var(--spacing-m);
          font-size: var(--font-size-caption);
          font-weight: var(--font-weight-semibold);
          color: var(--neutral-700);
          text-transform: uppercase;
          border-bottom: 1px solid var(--subtle-border);
        }

        .customers-table td {
          padding: var(--spacing-m);
          border-bottom: 1px solid var(--subtle-border);
          color: var(--neutral-900);
        }

        .customers-table tr:hover {
          background: var(--background-body);
        }

        .status-badge.active {
          background: rgba(38, 211, 128, 0.1);
          color: var(--accent-green);
        }

        .status-badge.vip {
          background: rgba(93, 95, 239, 0.1);
          color: var(--primary-blue);
        }

        .status-badge.inactive {
          background: rgba(138, 146, 166, 0.1);
          color: var(--neutral-700);
        }
      `}</style>
    </div>
  );
};

export default Consumer;
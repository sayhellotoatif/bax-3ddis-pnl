import React from 'react';
import { CreditCard, ArrowUpRight, ArrowDownLeft, TrendingUp } from 'lucide-react';
import MetricCard from '../components/MetricCard';

const Transactions: React.FC = () => {
  const transactionMetrics = [
    { title: 'Total Transactions', value: '8.247', trend: '+15.2%', trendColor: 'green' as const, icon: <CreditCard size={20} /> },
    { title: 'Successful Payments', value: '7.892', trend: '+18.6%', trendColor: 'green' as const, icon: <TrendingUp size={20} /> },
    { title: 'Failed Transactions', value: '234', trend: '-12.3%', trendColor: 'green' as const, icon: <ArrowDownLeft size={20} /> },
    { title: 'Pending Transactions', value: '121', trend: '+5.1%', trendColor: 'red' as const, icon: <ArrowUpRight size={20} /> },
  ];

  const transactionsList = [
    { 
      id: '#TXN-001234', 
      customer: 'John Doe', 
      amount: '$234.99', 
      type: 'Purchase',
      status: 'Completed',
      date: '2023-12-16 14:30',
      method: 'Credit Card'
    },
    { 
      id: '#TXN-001233', 
      customer: 'Sarah Johnson', 
      amount: '$89.50', 
      type: 'Refund',
      status: 'Processing',
      date: '2023-12-16 13:45',
      method: 'PayPal'
    },
    { 
      id: '#TXN-001232', 
      customer: 'Mike Chen', 
      amount: '$1,299.00', 
      type: 'Purchase',
      status: 'Completed',
      date: '2023-12-16 12:20',
      method: 'Credit Card'
    },
    { 
      id: '#TXN-001231', 
      customer: 'Emma Wilson', 
      amount: '$45.75', 
      type: 'Purchase',
      status: 'Failed',
      date: '2023-12-16 11:15',
      method: 'Debit Card'
    },
    { 
      id: '#TXN-001230', 
      customer: 'David Brown', 
      amount: '$567.25', 
      type: 'Purchase',
      status: 'Completed',
      date: '2023-12-16 10:30',
      method: 'Bank Transfer'
    }
  ];

  return (
    <div className="page-container animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Transactions</h1>
          <p className="page-subtitle">Monitor payment transactions and financial activity</p>
        </div>
        <button className="btn-primary">Export Transactions</button>
      </div>

      <div className="grid grid-cols-4" style={{ marginBottom: 'var(--spacing-xl)' }}>
        {transactionMetrics.map((metric, index) => (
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
            Recent Transactions
          </h2>
          <div style={{ display: 'flex', gap: 'var(--spacing-s)' }}>
            <select className="filter-select">
              <option>All Status</option>
              <option>Completed</option>
              <option>Processing</option>
              <option>Failed</option>
            </select>
            <select className="filter-select">
              <option>All Types</option>
              <option>Purchase</option>
              <option>Refund</option>
            </select>
          </div>
        </div>

        <div className="table-container">
          <table className="transactions-table">
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Type</th>
                <th>Payment Method</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {transactionsList.map((transaction, index) => (
                <tr key={index} className="animate-slide-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <td>
                    <span style={{ fontWeight: 'var(--font-weight-semibold)', color: 'var(--primary-blue)' }}>
                      {transaction.id}
                    </span>
                  </td>
                  <td>{transaction.customer}</td>
                  <td>
                    <span style={{ 
                      fontWeight: 'var(--font-weight-semibold)',
                      color: transaction.type === 'Refund' ? 'var(--accent-red)' : 'var(--accent-green)'
                    }}>
                      {transaction.type === 'Refund' ? '-' : '+'}{transaction.amount}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-s)' }}>
                      {transaction.type === 'Purchase' ? (
                        <ArrowUpRight size={14} color="var(--accent-green)" />
                      ) : (
                        <ArrowDownLeft size={14} color="var(--accent-red)" />
                      )}
                      {transaction.type}
                    </div>
                  </td>
                  <td>{transaction.method}</td>
                  <td>
                    <span className={`status-badge ${transaction.status.toLowerCase()}`}>
                      {transaction.status}
                    </span>
                  </td>
                  <td style={{ color: 'var(--neutral-700)', fontSize: 'var(--font-size-caption)' }}>
                    {transaction.date}
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 'var(--spacing-s)' }}>
                      <button className="action-btn">View</button>
                      <button className="action-btn">Receipt</button>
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

        .transactions-table {
          width: 100%;
          border-collapse: collapse;
        }

        .transactions-table th {
          text-align: left;
          padding: var(--spacing-m);
          font-size: var(--font-size-caption);
          font-weight: var(--font-weight-semibold);
          color: var(--neutral-700);
          text-transform: uppercase;
          border-bottom: 1px solid var(--subtle-border);
        }

        .transactions-table td {
          padding: var(--spacing-m);
          border-bottom: 1px solid var(--subtle-border);
          color: var(--neutral-900);
        }

        .transactions-table tr:hover {
          background: var(--background-body);
        }

        .status-badge.completed {
          background: rgba(38, 211, 128, 0.1);
          color: var(--accent-green);
        }

        .status-badge.processing {
          background: rgba(93, 95, 239, 0.1);
          color: var(--primary-blue);
        }

        .status-badge.failed {
          background: rgba(238, 88, 88, 0.1);
          color: var(--accent-red);
        }
      `}</style>
    </div>
  );
};

export default Transactions;
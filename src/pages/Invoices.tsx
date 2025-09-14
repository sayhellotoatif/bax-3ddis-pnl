import React from 'react';
import { FileBarChart, Download, Send, Plus } from 'lucide-react';
import MetricCard from '../components/MetricCard';

const Invoices: React.FC = () => {
  const invoiceMetrics = [
    { title: 'Total Invoices', value: '1.427', trend: '+22.4%', trendColor: 'green' as const, icon: <FileBarChart size={20} /> },
    { title: 'Paid Invoices', value: '1.234', trend: '+18.2%', trendColor: 'green' as const, icon: <FileBarChart size={20} /> },
    { title: 'Pending Invoices', value: '156', trend: '+8.5%', trendColor: 'red' as const, icon: <FileBarChart size={20} /> },
    { title: 'Overdue Invoices', value: '37', trend: '-15.3%', trendColor: 'green' as const, icon: <FileBarChart size={20} /> },
  ];

  const invoicesList = [
    { 
      number: 'INV-2023-001234', 
      customer: 'Acme Corporation', 
      amount: '$5,234.50', 
      dueDate: '2023-12-25',
      issueDate: '2023-12-15',
      status: 'Paid'
    },
    { 
      number: 'INV-2023-001233', 
      customer: 'Tech Solutions Inc.', 
      amount: '$2,890.00', 
      dueDate: '2023-12-20',
      issueDate: '2023-12-10',
      status: 'Pending'
    },
    { 
      number: 'INV-2023-001232', 
      customer: 'Global Enterprises', 
      amount: '$8,750.25', 
      dueDate: '2023-12-18',
      issueDate: '2023-12-08',
      status: 'Paid'
    },
    { 
      number: 'INV-2023-001231', 
      customer: 'StartupXYZ', 
      amount: '$1,450.00', 
      dueDate: '2023-12-10',
      issueDate: '2023-11-30',
      status: 'Overdue'
    },
    { 
      number: 'INV-2023-001230', 
      customer: 'Design Studio Pro', 
      amount: '$3,675.75', 
      dueDate: '2023-12-22',
      issueDate: '2023-12-12',
      status: 'Draft'
    }
  ];

  return (
    <div className="page-container animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Invoices</h1>
          <p className="page-subtitle">Create and manage your invoices</p>
        </div>
        <button className="btn-primary">
          <Plus size={16} style={{ marginRight: 'var(--spacing-s)' }} />
          Create Invoice
        </button>
      </div>

      <div className="grid grid-cols-4" style={{ marginBottom: 'var(--spacing-xl)' }}>
        {invoiceMetrics.map((metric, index) => (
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
            Invoice List
          </h2>
          <div style={{ display: 'flex', gap: 'var(--spacing-s)' }}>
            <select className="filter-select">
              <option>All Status</option>
              <option>Paid</option>
              <option>Pending</option>
              <option>Overdue</option>
              <option>Draft</option>
            </select>
          </div>
        </div>

        <div className="table-container">
          <table className="invoices-table">
            <thead>
              <tr>
                <th>Invoice Number</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Issue Date</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoicesList.map((invoice, index) => (
                <tr key={index} className="animate-slide-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <td>
                    <span style={{ fontWeight: 'var(--font-weight-semibold)', color: 'var(--primary-blue)' }}>
                      {invoice.number}
                    </span>
                  </td>
                  <td>{invoice.customer}</td>
                  <td style={{ fontWeight: 'var(--font-weight-semibold)' }}>{invoice.amount}</td>
                  <td>{invoice.issueDate}</td>
                  <td>{invoice.dueDate}</td>
                  <td>
                    <span className={`status-badge ${invoice.status.toLowerCase()}`}>
                      {invoice.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 'var(--spacing-s)' }}>
                      <button className="action-btn" title="Download">
                        <Download size={14} />
                      </button>
                      <button className="action-btn" title="Send">
                        <Send size={14} />
                      </button>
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

        .invoices-table {
          width: 100%;
          border-collapse: collapse;
        }

        .invoices-table th {
          text-align: left;
          padding: var(--spacing-m);
          font-size: var(--font-size-caption);
          font-weight: var(--font-weight-semibold);
          color: var(--neutral-700);
          text-transform: uppercase;
          border-bottom: 1px solid var(--subtle-border);
        }

        .invoices-table td {
          padding: var(--spacing-m);
          border-bottom: 1px solid var(--subtle-border);
          color: var(--neutral-900);
        }

        .invoices-table tr:hover {
          background: var(--background-body);
        }

        .status-badge.paid {
          background: rgba(38, 211, 128, 0.1);
          color: var(--accent-green);
        }

        .status-badge.pending {
          background: rgba(255, 193, 7, 0.1);
          color: #ff8c00;
        }

        .status-badge.overdue {
          background: rgba(238, 88, 88, 0.1);
          color: var(--accent-red);
        }

        .status-badge.draft {
          background: rgba(138, 146, 166, 0.1);
          color: var(--neutral-700);
        }
      `}</style>
    </div>
  );
};

export default Invoices;
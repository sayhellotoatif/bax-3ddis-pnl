import React from 'react';
import { FileText, Download, Filter, Calendar } from 'lucide-react';
import MetricCard from '../components/MetricCard';

const Report: React.FC = () => {
  const reportMetrics = [
    { title: 'Total Reports Generated', value: '1.247', trend: '+8.2%', trendColor: 'green' as const, icon: <FileText size={20} /> },
    { title: 'Downloads This Month', value: '892', trend: '+15.6%', trendColor: 'green' as const, icon: <Download size={20} /> },
    { title: 'Active Reports', value: '156', trend: '+5.3%', trendColor: 'green' as const, icon: <Filter size={20} /> },
    { title: 'Scheduled Reports', value: '23', trend: '+2.1%', trendColor: 'green' as const, icon: <Calendar size={20} /> },
  ];

  const reportsList = [
    { name: 'Sales Performance Report', date: '2023-12-15', status: 'Generated', size: '2.4 MB' },
    { name: 'Customer Analytics Report', date: '2023-12-14', status: 'Processing', size: '1.8 MB' },
    { name: 'Product Performance Report', date: '2023-12-13', status: 'Generated', size: '3.2 MB' },
    { name: 'Monthly Financial Report', date: '2023-12-12', status: 'Generated', size: '4.1 MB' },
    { name: 'Inventory Status Report', date: '2023-12-11', status: 'Failed', size: '0.9 MB' },
  ];

  return (
    <div className="page-container animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Reports</h1>
        <p className="page-subtitle">Generate and manage your business reports</p>
      </div>
      <br></br>

      <div className="grid grid-cols-4" style={{ marginBottom: 'var(--spacing-xl)' }}>
        {reportMetrics.map((metric, index) => (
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
            Recent Reports
          </h2>
          <button className="btn-primary">Generate New Report</button>
        </div>

        <div className="table-container">
          <table className="reports-table">
            <thead>
              <tr>
                <th>Report Name</th>
                <th>Date Generated</th>
                <th>Status</th>
                <th>File Size</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reportsList.map((report, index) => (
                <tr key={index} className="animate-slide-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-s)' }}>
                      <FileText size={16} color="var(--neutral-700)" />
                      {report.name}
                    </div>
                  </td>
                  <td>{report.date}</td>
                  <td>
                    <span className={`status-badge ${report.status.toLowerCase()}`}>
                      {report.status}
                    </span>
                  </td>
                  <td>{report.size}</td>
                  <td>
                    <button className="action-btn">
                      <Download size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        .table-container {
          overflow-x: auto;
        }

        .reports-table {
          width: 100%;
          border-collapse: collapse;
        }

        .reports-table th {
          text-align: left;
          padding: var(--spacing-m);
          font-size: var(--font-size-caption);
          font-weight: var(--font-weight-semibold);
          color: var(--neutral-700);
          text-transform: uppercase;
          border-bottom: 1px solid var(--subtle-border);
        }

        .reports-table td {
          padding: var(--spacing-m);
          border-bottom: 1px solid var(--subtle-border);
          color: var(--neutral-900);
        }

        .reports-table tr:hover {
          background: var(--background-body);
        }

        .status-badge {
          padding: 4px var(--spacing-s);
          border-radius: var(--radius-s);
          font-size: var(--font-size-caption);
          font-weight: var(--font-weight-semibold);
        }

        .status-badge.generated {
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

        .action-btn {
          background: var(--background-body);
          border: 1px solid var(--subtle-border);
          border-radius: var(--radius-s);
          padding: var(--spacing-s);
          cursor: pointer;
          color: var(--neutral-700);
          transition: all 0.2s ease;
        }

        .action-btn:hover {
          background: var(--primary-blue);
          color: white;
        }
      `}</style>
    </div>
  );
};

export default Report;
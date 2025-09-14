import React from 'react';
import { Package, Plus, Search, Filter } from 'lucide-react';
import MetricCard from '../components/MetricCard';

const Products: React.FC = () => {
  const productMetrics = [
    { title: 'Total Products', value: '2.847', trend: '+12.4%', trendColor: 'green' as const, icon: <Package size={20} /> },
    { title: 'Active Products', value: '2.156', trend: '+8.2%', trendColor: 'green' as const, icon: <Package size={20} /> },
    { title: 'Out of Stock', value: '89', trend: '-15.3%', trendColor: 'green' as const, icon: <Package size={20} /> },
    { title: 'Low Stock', value: '127', trend: '+3.1%', trendColor: 'red' as const, icon: <Package size={20} /> },
  ];

  const productsList = [
    { 
      name: 'iPhone 15 Pro Max', 
      category: 'Electronics', 
      price: '$1,199', 
      stock: 45, 
      status: 'Active',
      image: 'https://i.pinimg.com/1200x/31/74/4f/31744f32d5fddf840be68e39f11b8e76.jpg'
    },
    { 
      name: 'Gaming Laptop RTX 4070', 
      category: 'Electronics', 
      price: '$2,499', 
      stock: 12, 
      status: 'Low Stock',
      image: 'https://i.pinimg.com/736x/bc/0d/cb/bc0dcbcb2c489e0105c1f8de3f34b717.jpg'
    },
    { 
      name: 'Wireless Gaming Mouse', 
      category: 'Accessories', 
      price: '$79', 
      stock: 156, 
      status: 'Active',
      image: 'https://i.pinimg.com/1200x/9c/9f/21/9c9f212b999c5180d74ffc702163c49f.jpg'
    },
    { 
      name: 'Office Chair Pro', 
      category: 'Furniture', 
      price: '$399', 
      stock: 0, 
      status: 'Out of Stock',
      image: 'https://i.pinimg.com/1200x/7b/03/e0/7b03e008068f28c06eedb80053e433b9.jpg'
    },
    { 
      name: 'Bluetooth Headphones', 
      category: 'Electronics', 
      price: '$149', 
      stock: 89, 
      status: 'Active',
      image: 'https://i.pinimg.com/736x/3c/58/69/3c586997e28a3ac7171258a5e66c2780.jpg'
    }
  ];

  return (
    <div className="page-container animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Products</h1>
          <p className="page-subtitle">Manage your product inventory</p>
        </div>
        <button className="btn-primary">
          <Plus size={16} style={{ marginRight: 'var(--spacing-s)' }} />
          Add Product
        </button>
      </div>

      <div className="grid grid-cols-4" style={{ marginBottom: 'var(--spacing-xl)' }}>
        {productMetrics.map((metric, index) => (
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
            Product Inventory
          </h2>
          <div style={{ display: 'flex', gap: 'var(--spacing-m)' }}>
            <div className="search-container">
              <Search size={16} className="search-icon" />
              <input type="text" placeholder="Search products..." className="search-input" />
            </div>
            <button className="filter-btn">
              <Filter size={16} />
              Filters
            </button>
          </div>
        </div>

        <div className="table-container">
          <table className="products-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {productsList.map((product, index) => (
                <tr key={index} className="animate-slide-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-m)' }}>
                      <img 
                        src={product.image} 
                        alt={product.name}
                        style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-s)', objectFit: 'cover' }}
                      />
                      <div>
                        <div style={{ fontWeight: 'var(--font-weight-semibold)', color: 'var(--neutral-900)' }}>
                          {product.name}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>{product.category}</td>
                  <td style={{ fontWeight: 'var(--font-weight-semibold)' }}>{product.price}</td>
                  <td>{product.stock}</td>
                  <td>
                    <span className={`status-badge ${product.status.toLowerCase().replace(' ', '-')}`}>
                      {product.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 'var(--spacing-s)' }}>
                      <button className="action-btn">Edit</button>
                      <button className="action-btn danger">Delete</button>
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

        .search-container {
          position: relative;
          display: flex;
          align-items: center;
        }

        .search-input {
          width: 200px;
          padding: var(--spacing-s) var(--spacing-m);
          padding-left: 32px;
          border: 1px solid var(--subtle-border);
          border-radius: var(--radius-s);
          background: var(--surface);
          font-size: var(--font-size-body);
        }

        .search-input:focus {
          outline: none;
          border-color: var(--primary-blue);
          box-shadow: 0 0 0 3px rgba(93, 95, 239, 0.1);
        }

        .search-icon {
          position: absolute;
          left: var(--spacing-s);
          color: var(--neutral-700);
          pointer-events: none;
        }

        .filter-btn {
          display: flex;
          align-items: center;
          gap: var(--spacing-s);
          padding: var(--spacing-s) var(--spacing-m);
          border: 1px solid var(--subtle-border);
          border-radius: var(--radius-s);
          background: var(--surface);
          color: var(--neutral-700);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .filter-btn:hover {
          background: var(--background-body);
        }

        .table-container {
          overflow-x: auto;
        }

        .products-table {
          width: 100%;
          border-collapse: collapse;
        }

        .products-table th {
          text-align: left;
          padding: var(--spacing-m);
          font-size: var(--font-size-caption);
          font-weight: var(--font-weight-semibold);
          color: var(--neutral-700);
          text-transform: uppercase;
          border-bottom: 1px solid var(--subtle-border);
        }

        .products-table td {
          padding: var(--spacing-m);
          border-bottom: 1px solid var(--subtle-border);
          color: var(--neutral-900);
        }

        .products-table tr:hover {
          background: var(--background-body);
        }

        .status-badge.active {
          background: rgba(38, 211, 128, 0.1);
          color: var(--accent-green);
        }

        .status-badge.low-stock {
          background: rgba(255, 193, 7, 0.1);
          color: #ff8c00;
        }

        .status-badge.out-of-stock {
          background: rgba(238, 88, 88, 0.1);
          color: var(--accent-red);
        }

        .action-btn.danger {
          background: rgba(238, 88, 88, 0.1);
          color: var(--accent-red);
          border: 1px solid rgba(238, 88, 88, 0.2);
        }

        .action-btn.danger:hover {
          background: var(--accent-red);
          color: white;
        }
      `}</style>
    </div>
  );
};

export default Products;
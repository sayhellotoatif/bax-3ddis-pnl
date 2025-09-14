import React from 'react';
import { MessageCircle, Star, ThumbsUp, ThumbsDown } from 'lucide-react';
import MetricCard from '../components/MetricCard';

const Feedback: React.FC = () => {
  const feedbackMetrics = [
    { title: 'Total Reviews', value: '2.847', trend: '+18.2%', trendColor: 'green' as const, icon: <MessageCircle size={20} /> },
    { title: 'Average Rating', value: '4.8', trend: '+0.3%', trendColor: 'green' as const, icon: <Star size={20} /> },
    { title: 'Positive Reviews', value: '2.456', trend: '+22.1%', trendColor: 'green' as const, icon: <ThumbsUp size={20} /> },
    { title: 'Negative Reviews', value: '127', trend: '-8.5%', trendColor: 'green' as const, icon: <ThumbsDown size={20} /> },
  ];

  const feedbackList = [
    {
      customer: 'Sarah Johnson',
      rating: 5,
      comment: 'Excellent service! The dashboard is intuitive and the customer support is outstanding.',
      date: '2023-12-15',
      product: 'AxisPanel Pro',
      status: 'Published',
      avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop&crop=face'
    },
    {
      customer: 'Mike Chen',
      rating: 4,
      comment: 'Great features overall, but could use some improvements in the mobile version.',
      date: '2023-12-14',
      product: 'AxisPanel Standard',
      status: 'Published',
      avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop&crop=face'
    },
    {
      customer: 'Emma Wilson',
      rating: 5,
      comment: 'Love the analytics features! Helped us increase our sales by 30%.',
      date: '2023-12-13',
      product: 'AxisPanel Pro',
      status: 'Published',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop&crop=face'
    },
    {
      customer: 'David Brown',
      rating: 2,
      comment: 'Had some issues with the setup process. Support was helpful but slow to respond.',
      date: '2023-12-12',
      product: 'AxisPanel Standard',
      status: 'Under Review',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop&crop=face'
    },
    {
      customer: 'Lisa Garcia',
      rating: 5,
      comment: 'Fantastic platform! The reporting features are exactly what we needed.',
      date: '2023-12-11',
      product: 'AxisPanel Pro',
      status: 'Published',
      avatar: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop&crop=face'
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        size={14}
        fill={index < rating ? '#FFD700' : 'none'}
        color={index < rating ? '#FFD700' : 'var(--neutral-300)'}
      />
    ));
  };

  return (
    <div className="page-container animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Customer Feedback</h1>
          <p className="page-subtitle">Monitor and respond to customer reviews</p>
        </div>
      </div>

      <div className="grid grid-cols-4" style={{ marginBottom: 'var(--spacing-xl)' }}>
        {feedbackMetrics.map((metric, index) => (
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

      <div className="feedback-content">
        <div className="feedback-main">
          <div className="card" style={{ padding: 'var(--spacing-l)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-l)' }}>
              <h2 style={{ fontSize: 'var(--font-size-h2)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--neutral-900)' }}>
                Recent Reviews
              </h2>
              <select className="filter-select">
                <option>All Reviews</option>
                <option>5 Stars</option>
                <option>4 Stars</option>
                <option>3 Stars</option>
                <option>2 Stars</option>
                <option>1 Star</option>
              </select>
            </div>

            <div className="feedback-list">
              {feedbackList.map((feedback, index) => (
                <div 
                  key={index} 
                  className="feedback-item animate-slide-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="feedback-header">
                    <div className="feedback-user">
                      <img src={feedback.avatar} alt={feedback.customer} className="user-avatar" />
                      <div className="user-info">
                        <div className="user-name">{feedback.customer}</div>
                        <div className="user-date">{feedback.date}</div>
                      </div>
                    </div>
                    <div className="feedback-meta">
                      <div className="feedback-rating">
                        {renderStars(feedback.rating)}
                      </div>
                      <span className={`status-badge ${feedback.status.toLowerCase().replace(' ', '-')}`}>
                        {feedback.status}
                      </span>
                    </div>
                  </div>
                  
                  <div className="feedback-content">
                    <div className="feedback-product">Product: {feedback.product}</div>
                    <p className="feedback-comment">{feedback.comment}</p>
                  </div>
                  
                  <div className="feedback-actions">
                    <button className="action-btn">Reply</button>
                    <button className="action-btn">Mark Helpful</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="feedback-sidebar">
          <div className="card rating-breakdown">
            <h3 className="card-title">Rating Breakdown</h3>
            {[5, 4, 3, 2, 1].map(rating => (
              <div key={rating} className="rating-bar">
                <div className="rating-label">
                  {rating} {renderStars(1)}
                </div>
                <div className="rating-progress">
                  <div 
                    className="rating-fill" 
                    style={{ width: `${rating === 5 ? 75 : rating === 4 ? 15 : rating === 3 ? 5 : rating === 2 ? 3 : 2}%` }}
                  ></div>
                </div>
                <div className="rating-count">
                  {rating === 5 ? '1,847' : rating === 4 ? '456' : rating === 3 ? '123' : rating === 2 ? '89' : '45'}
                </div>
              </div>
            ))}
          </div>

          <div className="card recent-activity">
            <h3 className="card-title">Recent Activity</h3>
            <div className="activity-list">
              <div className="activity-item">
                <div className="activity-icon positive">
                  <ThumbsUp size={12} />
                </div>
                <div className="activity-text">
                  <div>5-star review received</div>
                  <div className="activity-time">2 hours ago</div>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon neutral">
                  <MessageCircle size={12} />
                </div>
                <div className="activity-text">
                  <div>Review reply sent</div>
                  <div className="activity-time">4 hours ago</div>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon negative">
                  <ThumbsDown size={12} />
                </div>
                <div className="activity-text">
                  <div>2-star review received</div>
                  <div className="activity-time">6 hours ago</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .feedback-content {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: var(--spacing-l);
        }

        .feedback-list {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-l);
        }

        .feedback-item {
          border: 1px solid var(--subtle-border);
          border-radius: var(--radius-m);
          padding: var(--spacing-l);
          transition: all 0.2s ease;
        }

        .feedback-item:hover {
          border-color: var(--primary-blue);
          box-shadow: var(--elevation-1);
        }

        .feedback-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: var(--spacing-m);
        }

        .feedback-user {
          display: flex;
          align-items: center;
          gap: var(--spacing-m);
        }

        .user-avatar {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-full);
          object-fit: cover;
        }

        .user-name {
          font-weight: var(--font-weight-semibold);
          color: var(--neutral-900);
        }

        .user-date {
          font-size: var(--font-size-caption);
          color: var(--neutral-700);
        }

        .feedback-meta {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: var(--spacing-s);
        }

        .feedback-rating {
          display: flex;
          gap: 2px;
        }

        .feedback-content {
          margin-bottom: var(--spacing-m);
        }

        .feedback-product {
          font-size: var(--font-size-caption);
          color: var(--primary-blue);
          font-weight: var(--font-weight-semibold);
          margin-bottom: var(--spacing-s);
        }

        .feedback-comment {
          color: var(--neutral-900);
          line-height: 1.6;
          margin: 0;
        }

        .feedback-actions {
          display: flex;
          gap: var(--spacing-s);
          padding-top: var(--spacing-m);
          border-top: 1px solid var(--subtle-border);
        }

        .feedback-sidebar {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-l);
        }

        .rating-breakdown {
          padding: var(--spacing-l);
        }

        .card-title {
          font-size: var(--font-size-h2);
          font-weight: var(--font-weight-semibold);
          color: var(--neutral-900);
          margin-bottom: var(--spacing-l);
        }

        .rating-bar {
          display: flex;
          align-items: center;
          gap: var(--spacing-m);
          margin-bottom: var(--spacing-m);
        }

        .rating-label {
          display: flex;
          align-items: center;
          gap: 4px;
          min-width: 60px;
          font-size: var(--font-size-caption);
          color: var(--neutral-700);
        }

        .rating-progress {
          flex: 1;
          height: 8px;
          background: var(--subtle-border);
          border-radius: var(--radius-s);
          overflow: hidden;
        }

        .rating-fill {
          height: 100%;
          background: linear-gradient(135deg, var(--primary-blue) 0%, var(--primary-purple) 100%);
          transition: width 0.8s ease;
        }

        .rating-count {
          min-width: 40px;
          text-align: right;
          font-size: var(--font-size-caption);
          color: var(--neutral-700);
        }

        .recent-activity {
          padding: var(--spacing-l);
        }

        .activity-list {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-m);
        }

        .activity-item {
          display: flex;
          align-items: flex-start;
          gap: var(--spacing-m);
        }

        .activity-icon {
          width: 24px;
          height: 24px;
          border-radius: var(--radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .activity-icon.positive {
          background: rgba(38, 211, 128, 0.1);
          color: var(--accent-green);
        }

        .activity-icon.negative {
          background: rgba(238, 88, 88, 0.1);
          color: var(--accent-red);
        }

        .activity-icon.neutral {
          background: rgba(93, 95, 239, 0.1);
          color: var(--primary-blue);
        }

        .activity-text div:first-child {
          font-size: var(--font-size-body);
          color: var(--neutral-900);
          margin-bottom: 2px;
        }

        .activity-time {
          font-size: var(--font-size-caption);
          color: var(--neutral-700);
        }

        .status-badge.published {
          background: rgba(38, 211, 128, 0.1);
          color: var(--accent-green);
        }

        .status-badge.under-review {
          background: rgba(255, 193, 7, 0.1);
          color: #ff8c00;
        }

        @media (max-width: 1024px) {
          .feedback-content {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Feedback;
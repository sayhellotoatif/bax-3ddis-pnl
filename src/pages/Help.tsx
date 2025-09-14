import React from 'react';
import { HelpCircle, BookOpen, MessageCircle, Phone, Mail, Search } from 'lucide-react';

const Help: React.FC = () => {
  const faqCategories = [
    {
      title: 'Getting Started',
      icon: <BookOpen size={20} />,
      questions: [
        { q: 'How do I create my first dashboard?', a: 'Navigate to Dashboard and click "Create New Dashboard". Follow the setup wizard to customize your view.' },
        { q: 'How do I add team members?', a: 'Go to Settings > Team Management and click "Invite Member". Enter their email address and select appropriate permissions.' },
        { q: 'Can I import data from other platforms?', a: 'Yes, we support CSV imports and API integrations with popular platforms like Shopify, WooCommerce, and more.' }
      ]
    },
    {
      title: 'Account & Billing',
      icon: <HelpCircle size={20} />,
      questions: [
        { q: 'How do I upgrade my plan?', a: 'Click the "Upgrade Pro" button in the sidebar or go to Settings > Billing > Change Plan.' },
        { q: 'Can I cancel my subscription anytime?', a: 'Yes, you can cancel your subscription at any time from the billing section. You\'ll continue to have access until the end of your billing period.' },
        { q: 'Do you offer refunds?', a: 'We offer a 30-day money-back guarantee for all new subscriptions.' }
      ]
    },
    {
      title: 'Features & Functionality',
      icon: <MessageCircle size={20} />,
      questions: [
        { q: 'How do I create custom reports?', a: 'Go to Reports > Create New Report. Select your data sources, configure filters, and choose your visualization type.' },
        { q: 'Can I export my data?', a: 'Yes, you can export data in various formats (CSV, PDF, Excel) from any report or dashboard view.' },
        { q: 'How do I set up automated reports?', a: 'In the Reports section, click on any report and select "Schedule Report" to set up automated delivery.' }
      ]
    }
  ];

  const supportOptions = [
    {
      title: 'Live Chat',
      description: 'Chat with our support in real-time',
      icon: <MessageCircle size={24} />,
      action: 'Start Chat',
      available: '24/7'
    },
    {
      title: 'Email Support',
      description: 'Send us a detailed message',
      icon: <Mail size={24} />,
      action: 'Send Email',
      available: 'Response within 4 hours'
    },
    {
      title: 'Phone Support',
      description: 'Call our support hotline',
      icon: <Phone size={24} />,
      action: 'Call Now',
      available: 'Mon-Fri 9AM-6PM EST'
    }
  ];

  return (
    <div className="page-container animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Help & Support</h1>
          <p className="page-subtitle">Find answers to your questions or get in touch with our support team</p>
        </div>
      </div>
      <br></br>

      {/* Search Bar */}
      <div className="help-search">
        <div className="search-container">
          <Search size={20} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search for help articles, guides, and FAQs..." 
            className="search-input"
          />
        </div>
      </div>

      {/* Support Options */}
      <div className="support-options">
        <h2 className="section-title">Get Support</h2>
        <div className="support-grid">
          {supportOptions.map((option, index) => (
            <div 
              key={option.title} 
              className="card support-card animate-slide-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="support-icon">{option.icon}</div>
              <div className="support-content">
                <h3 className="support-title">{option.title}</h3>
                <p className="support-description">{option.description}</p>
                <div className="support-availability">{option.available}</div>
                <button className="btn-primary support-btn">{option.action}</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="faq-section">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <div className="faq-categories">
          {faqCategories.map((category, categoryIndex) => (
            <div 
              key={category.title} 
              className="card faq-category animate-slide-in"
              style={{ animationDelay: `${categoryIndex * 0.15}s` }}
            >
              <div className="category-header">
                <div className="category-icon">{category.icon}</div>
                <h3 className="category-title">{category.title}</h3>
              </div>
              
              <div className="faq-questions">
                {category.questions.map((faq, index) => (
                  <details key={index} className="faq-item">
                    <summary className="faq-question">{faq.q}</summary>
                    <div className="faq-answer">{faq.a}</div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Links */}
      <div className="card quick-links">
        <h3 className="section-title">Quick Links</h3>
        <div className="links-grid">
          <a href="#" className="quick-link">
            <BookOpen size={16} />
            User Guide
          </a>
          <a href="#" className="quick-link">
            <HelpCircle size={16} />
            API Documentation
          </a>
          <a href="#" className="quick-link">
            <MessageCircle size={16} />
            Video Tutorials
          </a>
          <a href="#" className="quick-link">
            <Phone size={16} />
            System Status
          </a>
        </div>
      </div>

      <style>{`
        .help-search {
          margin-bottom: var(--spacing-xl);
        }

        .help-search .search-container {
          position: relative;
          max-width: 600px;
          margin: 0 auto;
        }

        .help-search .search-input {
          width: 100%;
          padding: var(--spacing-l);
          padding-left: 50px;
          border: 2px solid var(--subtle-border);
          border-radius: var(--radius-full);
          background: var(--surface);
          font-size: var(--font-size-body);
          box-shadow: var(--elevation-1);
        }

        .help-search .search-input:focus {
          outline: none;
          border-color: var(--primary-blue);
          box-shadow: 0 0 0 3px rgba(93, 95, 239, 0.1);
        }

        .help-search .search-icon {
          position: absolute;
          left: var(--spacing-l);
          top: 50%;
          transform: translateY(-50%);
          color: var(--neutral-700);
          pointer-events: none;
        }

        .section-title {
          font-size: 24px;
          font-weight: var(--font-weight-semibold);
          color: var(--neutral-900);
          margin-bottom: var(--spacing-l);
        }

        .support-options {
          margin-bottom: var(--spacing-xl);
        }

        .support-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: var(--spacing-l);
        }

        .support-card {
          padding: var(--spacing-l);
          text-align: center;
          transition: all 0.2s ease;
        }

        .support-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--elevation-2);
        }

        .support-icon {
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, var(--primary-blue) 0%, var(--primary-purple) 100%);
          border-radius: var(--radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto var(--spacing-m);
          color: white;
        }

        .support-title {
          font-size: var(--font-size-h2);
          font-weight: var(--font-weight-semibold);
          color: var(--neutral-900);
          margin-bottom: var(--spacing-s);
        }

        .support-description {
          color: var(--neutral-700);
          margin-bottom: var(--spacing-s);
        }

        .support-availability {
          font-size: var(--font-size-caption);
          color: var(--accent-green);
          font-weight: var(--font-weight-semibold);
          margin-bottom: var(--spacing-m);
        }

        .support-btn {
          width: 100%;
        }

        .faq-section {
          margin-bottom: var(--spacing-xl);
        }

        .faq-categories {
          display: grid;
          gap: var(--spacing-l);
        }

        .faq-category {
          padding: var(--spacing-l);
        }

        .category-header {
          display: flex;
          align-items: center;
          gap: var(--spacing-m);
          margin-bottom: var(--spacing-l);
          padding-bottom: var(--spacing-m);
          border-bottom: 1px solid var(--subtle-border);
        }

        .category-icon {
          width: 40px;
          height: 40px;
          background: rgba(93, 95, 239, 0.1);
          border-radius: var(--radius-s);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary-blue);
        }

        .category-title {
          font-size: var(--font-size-h2);
          font-weight: var(--font-weight-semibold);
          color: var(--neutral-900);
        }

        .faq-questions {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-m);
        }

        .faq-item {
          border: 1px solid var(--subtle-border);
          border-radius: var(--radius-s);
          overflow: hidden;
        }

        .faq-question {
          padding: var(--spacing-m);
          background: var(--background-body);
          cursor: pointer;
          font-weight: var(--font-weight-semibold);
          color: var(--neutral-900);
          list-style: none;
          transition: all 0.2s ease;
        }

        .faq-question:hover {
          background: var(--primary-blue);
          color: white;
        }

        .faq-answer {
          padding: var(--spacing-m);
          color: var(--neutral-700);
          line-height: 1.6;
          background: var(--surface);
        }

        .quick-links {
          padding: var(--spacing-l);
        }

        .links-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: var(--spacing-m);
        }

        .quick-link {
          display: flex;
          align-items: center;
          gap: var(--spacing-s);
          padding: var(--spacing-m);
          border: 1px solid var(--subtle-border);
          border-radius: var(--radius-s);
          text-decoration: none;
          color: var(--neutral-700);
          transition: all 0.2s ease;
        }

        .quick-link:hover {
          background: var(--primary-blue);
          border-color: var(--primary-blue);
          color: white;
          transform: translateY(-2px);
        }
      `}</style>
    </div>
  );
};

export default Help;
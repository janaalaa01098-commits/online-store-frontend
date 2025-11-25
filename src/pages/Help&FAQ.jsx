import React, { useState } from 'react';
import { Search, ChevronDown, ChevronUp, Phone, Mail, MessageCircle, Clock, ShoppingCart, CreditCard, Shield, RefreshCw, Users } from 'lucide-react';

const HelpFAQPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openFAQ, setOpenFAQ] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Styles object
  const styles = {
    helpPage: {
      minHeight: '100vh',
      backgroundColor: '#f9fafb',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif'
    },
    header: {
      background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
      color: 'white'
    },
    headerContainer: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '4rem 1rem'
    },
    headerContent: {
      textAlign: 'center'
    },
    headerTitle: {
      fontSize: '3rem',
      fontWeight: 'bold',
      marginBottom: '1rem',
      margin: '0 0 1rem 0'
    },
    headerSubtitle: {
      fontSize: '1.25rem',
      color: '#bfdbfe',
      marginBottom: '2rem',
      maxWidth: '32rem',
      marginLeft: 'auto',
      marginRight: 'auto'
    },
    searchContainer: {
      position: 'relative',
      maxWidth: '32rem',
      margin: '0 auto'
    },
    searchInput: {
      width: '100%',
      padding: '1rem 1rem 1rem 3rem',
      borderRadius: '0.5rem',
      border: 'none',
      fontSize: '1.125rem',
      outline: 'none',
      color: '#111827'
    },
    searchIcon: {
      position: 'absolute',
      left: '1rem',
      top: '50%',
      transform: 'translateY(-50%)',
      color: '#9ca3af'
    },
    mainContainer: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '3rem 1rem'
    },
    gridLayout: {
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: '2rem'
    },
    sidebar: {
      background: 'white',
      borderRadius: '0.5rem',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
      padding: '1.5rem',
      position: 'sticky',
      top: '1.5rem'
    },
    sidebarTitle: {
      fontWeight: '600',
      color: '#111827',
      marginBottom: '1rem',
      fontSize: '1.125rem',
      margin: '0 0 1rem 0'
    },
    categoryList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem'
    },
    categoryButton: {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      padding: '0.75rem',
      borderRadius: '0.5rem',
      border: 'none',
      background: 'none',
      textAlign: 'left',
      cursor: 'pointer',
      transition: 'all 0.2s',
      color: '#374151',
      fontWeight: '500'
    },
    categoryButtonActive: {
      backgroundColor: '#eff6ff',
      color: '#1d4ed8',
      border: '1px solid #bfdbfe'
    },
    faqSection: {
      background: 'white',
      borderRadius: '0.5rem',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
      marginBottom: '2rem'
    },
    faqHeader: {
      padding: '1.5rem',
      borderBottom: '1px solid #e5e7eb'
    },
    faqTitle: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#111827',
      margin: '0'
    },
    faqCount: {
      color: '#6b7280',
      marginTop: '0.5rem'
    },
    faqItem: {
      padding: '1.5rem',
      borderBottom: '1px solid #e5e7eb'
    },
    faqQuestionButton: {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      textAlign: 'left',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: '0.5rem',
      margin: '-0.5rem',
      borderRadius: '0.5rem'
    },
    faqQuestion: {
      fontSize: '1.125rem',
      fontWeight: '600',
      color: '#111827',
      paddingRight: '1rem',
      margin: '0'
    },
    faqAnswer: {
      marginTop: '1rem',
      color: '#374151',
      lineHeight: '1.6'
    },
    noResults: {
      padding: '3rem',
      textAlign: 'center'
    },
    noResultsTitle: {
      fontSize: '1.125rem',
      fontWeight: '500',
      color: '#111827',
      marginBottom: '0.5rem'
    },
    noResultsText: {
      color: '#6b7280'
    },
    contactSection: {
      background: 'white',
      borderRadius: '0.5rem',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
    },
    contactHeader: {
      padding: '1.5rem',
      borderBottom: '1px solid #e5e7eb'
    },
    contactTitle: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#111827',
      margin: '0'
    },
    contactSubtitle: {
      color: '#6b7280',
      marginTop: '0.5rem'
    },
    contactContent: {
      padding: '1.5rem'
    },
    contactMethods: {
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: '1.5rem'
    },
    contactMethod: {
      textAlign: 'center',
      padding: '1.5rem',
      borderRadius: '0.5rem',
      border: '1px solid #e5e7eb',
      transition: 'all 0.2s'
    },
    contactMethodTitle: {
      fontWeight: '600',
      color: '#111827',
      marginBottom: '0.5rem'
    },
    contactMethodDescription: {
      color: '#2563eb',
      fontWeight: '500',
      marginBottom: '0.5rem'
    },
    contactMethodHours: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '0.875rem',
      color: '#6b7280',
      gap: '0.25rem'
    },
    quickResponse: {
      marginTop: '2rem',
      padding: '1.5rem',
      backgroundColor: '#eff6ff',
      borderRadius: '0.5rem'
    },
    quickResponseContent: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '1rem'
    },
    quickResponseTitle: {
      fontWeight: '600',
      color: '#111827',
      marginBottom: '0.5rem'
    },
    quickResponseText: {
      color: '#374151'
    }
  };

  const categories = [
    { id: 'all', name: 'All Topics', icon: <Users size={20} /> },
    { id: 'orders', name: 'Orders & Shipping', icon: <ShoppingCart size={20} /> },
    { id: 'payments', name: 'Payments & Billing', icon: <CreditCard size={20} /> },
    { id: 'returns', name: 'Returns & Exchanges', icon: <RefreshCw size={20} /> },
    { id: 'account', name: 'Account & Security', icon: <Shield size={20} /> }
  ];

  const faqs = [
    {
      id: 1,
      category: 'orders',
      question: 'How can I track my order?',
      answer: 'Once your order is shipped, you\'ll receive a tracking number via email. You can also track your order by logging into your account and visiting the "My Orders" section. We provide real-time tracking updates from our shipping partners.'
    },
    {
      id: 2,
      category: 'orders',
      question: 'What are your shipping options and delivery times?',
      answer: 'We offer several shipping options: Standard (5-7 business days), Express (2-3 business days), and Next Day delivery. Delivery times may vary based on your location and product availability. Free standard shipping is available on orders over $50.'
    },
    {
      id: 3,
      category: 'payments',
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, MasterCard, American Express, Discover), PayPal, Apple Pay, Google Pay, and Shop Pay. All transactions are encrypted and secure using industry-standard SSL technology.'
    },
    {
      id: 4,
      category: 'payments',
      question: 'Is it safe to use my credit card on your website?',
      answer: 'Yes, absolutely. We use 256-bit SSL encryption to protect your personal and financial information. We are PCI DSS compliant and never store your full credit card information on our servers.'
    },
    {
      id: 5,
      category: 'returns',
      question: 'What is your return policy?',
      answer: 'We offer a 30-day return policy for most items. Products must be unused, in original packaging, and in resalable condition. Digital products and personalized items are non-returnable. Return shipping is free for defective items.'
    },
    {
      id: 6,
      category: 'returns',
      question: 'How do I initiate a return or exchange?',
      answer: 'To start a return or exchange, log into your account and go to "My Orders." Select the item you want to return and follow the prompts. You can also contact our customer service team for assistance with the return process.'
    },
    {
      id: 7,
      category: 'account',
      question: 'How do I create an account?',
      answer: 'Click "Sign Up" in the top right corner of our website. You\'ll need to provide your email address, create a password, and verify your email. Having an account allows you to track orders, save favorites, and checkout faster.'
    },
    {
      id: 8,
      category: 'account',
      question: 'I forgot my password. How can I reset it?',
      answer: 'Click "Forgot Password" on the login page and enter your email address. We\'ll send you a secure link to reset your password. If you don\'t receive the email within a few minutes, check your spam folder.'
    },
    {
      id: 9,
      category: 'orders',
      question: 'Can I modify or cancel my order after placing it?',
      answer: 'You can modify or cancel your order within 1 hour of placing it, provided it hasn\'t been processed for shipping. Contact our customer service team immediately for assistance with order changes.'
    },
    {
      id: 10,
      category: 'payments',
      question: 'Do you offer financing or payment plans?',
      answer: 'Yes, we partner with several financing providers to offer flexible payment options. At checkout, you can choose from various buy-now-pay-later services or monthly payment plans for qualifying purchases.'
    }
  ];

  const contactMethods = [
    {
      icon: <Phone size={24} />,
      title: 'Phone Support',
      description: '1-800-SHOP-NOW',
      hours: 'Mon-Fri: 9AM-8PM EST, Sat-Sun: 10AM-6PM EST'
    },
    {
      icon: <Mail size={24} />,
      title: 'Email Support',
      description: 'support@yourstore.com',
      hours: 'Response within 24 hours'
    },
    {
      icon: <MessageCircle size={24} />,
      title: 'Live Chat',
      description: 'Available on our website',
      hours: 'Daily: 9AM-11PM EST'
    }
  ];

  const filteredFAQs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleFAQ = (id) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <div style={styles.helpPage}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerContainer}>
          <div style={styles.headerContent}>
            <h1 style={styles.headerTitle}>
              How can we help you?
            </h1>
            <p style={styles.headerSubtitle}>
              Find answers to your questions or get in touch with our support team
            </p>
            
            {/* Search Bar */}
            <div style={styles.searchContainer}>
              <Search style={styles.searchIcon} size={20} />
              <input
                type="text"
                placeholder="Search for help..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={styles.searchInput}
              />
            </div>
          </div>
        </div>
      </div>

      <div style={styles.mainContainer}>
        <div style={{...styles.gridLayout, gridTemplateColumns: window.innerWidth >= 1024 ? '1fr 3fr' : '1fr'}}>
          {/* Sidebar */}
          <div>
            <div style={styles.sidebar}>
              <h3 style={styles.sidebarTitle}>Categories</h3>
              <div style={styles.categoryList}>
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    style={{
                      ...styles.categoryButton,
                      ...(selectedCategory === category.id ? styles.categoryButtonActive : {}),
                      ':hover': { backgroundColor: '#f9fafb' }
                    }}
                    onMouseEnter={(e) => {
                      if (selectedCategory !== category.id) {
                        e.target.style.backgroundColor = '#f9fafb';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (selectedCategory !== category.id) {
                        e.target.style.backgroundColor = 'transparent';
                      }
                    }}
                  >
                    {category.icon}
                    <span>{category.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div>
            {/* FAQ Section */}
            <div style={styles.faqSection}>
              <div style={styles.faqHeader}>
                <h2 style={styles.faqTitle}>
                  Frequently Asked Questions
                </h2>
                <p style={styles.faqCount}>
                  {filteredFAQs.length} question{filteredFAQs.length !== 1 ? 's' : ''} found
                </p>
              </div>
              
              <div>
                {filteredFAQs.map((faq, index) => (
                  <div key={faq.id} style={{...styles.faqItem, borderBottom: index === filteredFAQs.length - 1 ? 'none' : '1px solid #e5e7eb'}}>
                    <button
                      onClick={() => toggleFAQ(faq.id)}
                      style={styles.faqQuestionButton}
                      onFocus={(e) => {
                        e.target.style.boxShadow = 'inset 0 0 0 2px #3b82f6';
                      }}
                      onBlur={(e) => {
                        e.target.style.boxShadow = 'none';
                      }}
                    >
                      <h3 style={styles.faqQuestion}>
                        {faq.question}
                      </h3>
                      {openFAQ === faq.id ? (
                        <ChevronUp size={20} style={{color: '#6b7280', flexShrink: 0}} />
                      ) : (
                        <ChevronDown size={20} style={{color: '#6b7280', flexShrink: 0}} />
                      )}
                    </button>
                    
                    {openFAQ === faq.id && (
                      <div style={styles.faqAnswer}>
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              {filteredFAQs.length === 0 && (
                <div style={styles.noResults}>
                  <div style={{color: '#9ca3af', marginBottom: '1rem'}}>
                    <Search size={48} style={{margin: '0 auto', display: 'block'}} />
                  </div>
                  <h3 style={styles.noResultsTitle}>
                    No results found
                  </h3>
                  <p style={styles.noResultsText}>
                    Try adjusting your search terms or browse our categories
                  </p>
                </div>
              )}
            </div>

            {/* Contact Support */}
            <div style={styles.contactSection}>
              <div style={styles.contactHeader}>
                <h2 style={styles.contactTitle}>
                  Still need help?
                </h2>
                <p style={styles.contactSubtitle}>
                  Our support team is here to assist you
                </p>
              </div>
              
              <div style={styles.contactContent}>
                <div style={{...styles.contactMethods, gridTemplateColumns: window.innerWidth >= 768 ? 'repeat(3, 1fr)' : '1fr'}}>
                  {contactMethods.map((method, index) => (
                    <div 
                      key={index} 
                      style={styles.contactMethod}
                      onMouseEnter={(e) => {
                        e.target.style.borderColor = '#93c5fd';
                        e.target.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.borderColor = '#e5e7eb';
                        e.target.style.boxShadow = 'none';
                      }}
                    >
                      <div style={{color: '#2563eb', marginBottom: '1rem', display: 'flex', justifyContent: 'center'}}>
                        {method.icon}
                      </div>
                      <h3 style={styles.contactMethodTitle}>
                        {method.title}
                      </h3>
                      <p style={styles.contactMethodDescription}>
                        {method.description}
                      </p>
                      <div style={styles.contactMethodHours}>
                        <Clock size={16} />
                        {method.hours}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div style={styles.quickResponse}>
                  <div style={styles.quickResponseContent}>
                    <div style={{color: '#2563eb', marginTop: '0.25rem', flexShrink: 0}}>
                      <MessageCircle size={24} />
                    </div>
                    <div>
                      <h4 style={styles.quickResponseTitle}>
                        Quick Response Promise
                      </h4>
                      <p style={styles.quickResponseText}>
                        We typically respond to inquiries within 2 hours during business hours. 
                        For urgent matters, please call our phone support line.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpFAQPage;
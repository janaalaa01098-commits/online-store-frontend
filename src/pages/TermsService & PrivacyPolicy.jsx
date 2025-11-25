import React, { useState } from 'react';
import { ChevronDown, Shield, FileText, Mail, Phone, MapPin } from 'lucide-react';
import './TermsService & PrivacyPolicy.css';

const TermsPrivacyPage = () => {
  const [activeTab, setActiveTab] = useState('terms');
  const [expandedSections, setExpandedSections] = useState({});

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const termsContent = [
    {
      id: 'acceptance',
      title: 'Acceptance of Terms',
      content: `By accessing and using our online store, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to abide by the above, please do not use this service.`
    },
    {
      id: 'products',
      title: 'Products and Services',
      content: `We reserve the right to refuse service to anyone for any reason at any time. You understand that your content may be transferred unencrypted and involve transmissions over various networks. All prices are subject to change without notice.`
    },
    {
      id: 'accuracy',
      title: 'Accuracy of Information',
      content: `We are not responsible if information made available on this site is not accurate, complete, or current. The material on this site is provided for general information only and should not be relied upon as the sole basis for making decisions.`
    },
    {
      id: 'payment',
      title: 'Payment Terms',
      content: `We accept various forms of payment including credit cards, debit cards, and digital payment methods. All transactions are processed securely. You agree to provide current, complete, and accurate purchase information.`
    },
    {
      id: 'shipping',
      title: 'Shipping and Returns',
      content: `Shipping times and costs vary by location and product. We offer a 30-day return policy for most items in their original condition. Custom or personalized items may not be eligible for return.`
    },
    {
      id: 'liability',
      title: 'Limitation of Liability',
      content: `In no case shall our company, our directors, officers, employees, affiliates, agents, contractors, interns, suppliers, service providers, or licensors be liable for any injury, loss, claim, or any direct, indirect, incidental, punitive, special, or consequential damages of any kind.`
    }
  ];

  const privacyContent = [
    {
      id: 'collection',
      title: 'Information We Collect',
      content: `We collect information you provide directly to us, such as when you create an account, make a purchase, or contact us. This may include your name, email address, phone number, shipping address, and payment information.`
    },
    {
      id: 'usage',
      title: 'How We Use Your Information',
      content: `We use the information we collect to provide, maintain, and improve our services, process transactions, send you technical notices and support messages, and communicate with you about products, services, and promotions.`
    },
    {
      id: 'sharing',
      title: 'Information Sharing',
      content: `We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy. We may share information with trusted partners who assist us in operating our website and conducting business.`
    },
    {
      id: 'cookies',
      title: 'Cookies and Tracking',
      content: `We use cookies and similar tracking technologies to track activity on our service and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.`
    },
    {
      id: 'security',
      title: 'Data Security',
      content: `We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.`
    },
    {
      id: 'rights',
      title: 'Your Rights',
      content: `You have the right to access, update, or delete your personal information. You may also opt out of certain communications from us. To exercise these rights, please contact us using the information provided below.`
    }
  ];

  return (
    <div className="terms-privacy-container">
      {/* Header */}
      <div className="header">
        <div className="header-content">
          <h1>Legal Information</h1>
          <p>Your privacy and trust are important to us. Please review our terms and privacy policy.</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="nav-container">
        <div className="nav-tabs">
          <div className="tab-wrapper">
            <button
              onClick={() => setActiveTab('terms')}
              className={`tab-button ${activeTab === 'terms' ? 'active' : ''}`}
            >
              <FileText className="tab-icon" />
              Terms of Service
            </button>
            <button
              onClick={() => setActiveTab('privacy')}
              className={`tab-button ${activeTab === 'privacy' ? 'active' : ''}`}
            >
              <Shield className="tab-icon" />
              Privacy Policy
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="content-container">
          <div className="content-inner">
            {activeTab === 'terms' && (
              <div className="fade-in">
                <div className="content-header">
                  <div className="content-icon terms">
                    <FileText />
                  </div>
                  <h2>Terms of Service</h2>
                  <p>Last updated: {new Date().toLocaleDateString()}</p>
                </div>

                <div className="sections-container">
                  {termsContent.map((section) => (
                    <div key={section.id} className="section">
                      <button
                        onClick={() => toggleSection(`terms-${section.id}`)}
                        className="section-header"
                      >
                        <h3 className="section-title">{section.title}</h3>
                        <ChevronDown 
                          className={`section-chevron ${expandedSections[`terms-${section.id}`] ? 'expanded' : ''}`}
                        />
                      </button>
                      {expandedSections[`terms-${section.id}`] && (
                        <div className="section-content slide-down">
                          <p>{section.content}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'privacy' && (
              <div className="fade-in">
                <div className="content-header">
                  <div className="content-icon privacy">
                    <Shield />
                  </div>
                  <h2>Privacy Policy</h2>
                  <p>Last updated: {new Date().toLocaleDateString()}</p>
                </div>

                <div className="sections-container">
                  {privacyContent.map((section) => (
                    <div key={section.id} className="section">
                      <button
                        onClick={() => toggleSection(`privacy-${section.id}`)}
                        className="section-header"
                      >
                        <h3 className="section-title">{section.title}</h3>
                        <ChevronDown 
                          className={`section-chevron ${expandedSections[`privacy-${section.id}`] ? 'expanded' : ''}`}
                        />
                      </button>
                      {expandedSections[`privacy-${section.id}`] && (
                        <div className="section-content slide-down">
                          <p>{section.content}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Contact Information */}
        <div className="contact-section">
          <div className="contact-inner">
            <div className="contact-header">
              <h3>Need Help?</h3>
              <p>If you have questions about these terms or our privacy practices, please contact us.</p>
            </div>
            
            <div className="contact-grid">
              <div className="contact-item">
                <div className="contact-icon email">
                  <Mail />
                </div>
                <h4>Email Us</h4>
                <p>support@yourstore.com</p>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon phone">
                  <Phone />
                </div>
                <h4>Call Us</h4>
                <p>+20 100 322 6502</p>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon address">
                  <MapPin />
                </div>
                <h4>Visit Us</h4>
                <p>123 Commerce St, City, State 12345</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>© 2025 Your Online Store. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default TermsPrivacyPage;

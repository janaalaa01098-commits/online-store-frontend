import React, { useState } from 'react';
import { Search, ChevronDown, ChevronUp, Phone, Mail, MessageCircle, Clock, ShoppingCart, CreditCard, Truck, Shield, RefreshCw, Users } from 'lucide-react';
import './Help&FAQ.css';

const HelpFAQPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openFAQ, setOpenFAQ] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Topics', icon: <Users className="category-icon" /> },
    { id: 'orders', name: 'Orders & Shipping', icon: <ShoppingCart className="category-icon" /> },
    { id: 'payments', name: 'Payments & Billing', icon: <CreditCard className="category-icon" /> },
    { id: 'returns', name: 'Returns & Exchanges', icon: <RefreshCw className="category-icon" /> },
    { id: 'account', name: 'Account & Security', icon: <Shield className="category-icon" /> }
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
      icon: <Phone className="contact-icon" />,
      title: 'Phone Support',
      description: '1-800-SHOP-NOW',
      hours: 'Mon-Fri: 9AM-8PM EST, Sat-Sun: 10AM-6PM EST'
    },
    {
      icon: <Mail className="contact-icon" />,
      title: 'Email Support',
      description: 'support@yourstore.com',
      hours: 'Response within 24 hours'
    },
    {
      icon: <MessageCircle className="contact-icon" />,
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
    <div className="help-page">
      {/* Header */}
      <div className="header">
        <div className="header-container">
          <div className="header-content">
            <h1 className="header-title">
              How can we help you?
            </h1>
            <p className="header-subtitle">
              Find answers to your questions or get in touch with our support team
            </p>
            
            {/* Search Bar */}
            <div className="search-container">
              <Search className="search-icon" />
              <input
                type="text"
                placeholder="Search for help..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="main-container">
        <div className="grid-layout">
          {/* Sidebar */}
          <div>
            <div className="sidebar">
              <h3 className="sidebar-title">Categories</h3>
              <div className="category-list">
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`category-button ${selectedCategory === category.id ? 'active' : ''}`}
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
            <div className="faq-section">
              <div className="faq-header">
                <h2 className="faq-title">
                  Frequently Asked Questions
                </h2>
                <p className="faq-count">
                  {filteredFAQs.length} question{filteredFAQs.length !== 1 ? 's' : ''} found
                </p>
              </div>
              
              <div className="faq-list">
                {filteredFAQs.map(faq => (
                  <div key={faq.id} className="faq-item">
                    <button
                      onClick={() => toggleFAQ(faq.id)}
                      className="faq-question-button"
                    >
                      <h3 className="faq-question">
                        {faq.question}
                      </h3>
                      {openFAQ === faq.id ? (
                        <ChevronUp className="faq-chevron" />
                      ) : (
                        <ChevronDown className="faq-chevron" />
                      )}
                    </button>
                    
                    {openFAQ === faq.id && (
                      <div className="faq-answer">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              {filteredFAQs.length === 0 && (
                <div className="no-results">
                  <div className="no-results-icon">
                    <Search />
                  </div>
                  <h3 className="no-results-title">
                    No results found
                  </h3>
                  <p className="no-results-text">
                    Try adjusting your search terms or browse our categories
                  </p>
                </div>
              )}
            </div>

            {/* Contact Support */}
            <div className="contact-section">
              <div className="contact-header">
                <h2 className="contact-title">
                  Still need help?
                </h2>
                <p className="contact-subtitle">
                  Our support team is here to assist you
                </p>
              </div>
              
              <div className="contact-content">
                <div className="contact-methods">
                  {contactMethods.map((method, index) => (
                    <div key={index} className="contact-method">
                      <div className="contact-icon">
                        {method.icon}
                      </div>
                      <h3 className="contact-method-title">
                        {method.title}
                      </h3>
                      <p className="contact-method-description">
                        {method.description}
                      </p>
                      <div className="contact-method-hours">
                        <Clock className="contact-hours-icon" />
                        {method.hours}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="quick-response">
                  <div className="quick-response-content">
                    <div className="quick-response-icon">
                      <MessageCircle />
                    </div>
                    <div>
                      <h4 className="quick-response-title">
                        Quick Response Promise
                      </h4>
                      <p className="quick-response-text">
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










// import React, { useState } from 'react';
// import { Search, ChevronDown, ChevronUp, Phone, Mail, MessageCircle, Clock, ShoppingCart, CreditCard, Truck, Shield, RefreshCw, Users } from 'lucide-react';

// const HelpFAQPage = () => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [openFAQ, setOpenFAQ] = useState(null);
//   const [selectedCategory, setSelectedCategory] = useState('all');

//   const categories = [
//     { id: 'all', name: 'All Topics', icon: <Users className="w-5 h-5" /> },
//     { id: 'orders', name: 'Orders & Shipping', icon: <ShoppingCart className="w-5 h-5" /> },
//     { id: 'payments', name: 'Payments & Billing', icon: <CreditCard className="w-5 h-5" /> },
//     { id: 'returns', name: 'Returns & Exchanges', icon: <RefreshCw className="w-5 h-5" /> },
//     { id: 'account', name: 'Account & Security', icon: <Shield className="w-5 h-5" /> }
//   ];

//   const faqs = [
//     {
//       id: 1,
//       category: 'orders',
//       question: 'How can I track my order?',
//       answer: 'Once your order is shipped, you\'ll receive a tracking number via email. You can also track your order by logging into your account and visiting the "My Orders" section. We provide real-time tracking updates from our shipping partners.'
//     },
//     {
//       id: 2,
//       category: 'orders',
//       question: 'What are your shipping options and delivery times?',
//       answer: 'We offer several shipping options: Standard (5-7 business days), Express (2-3 business days), and Next Day delivery. Delivery times may vary based on your location and product availability. Free standard shipping is available on orders over $50.'
//     },
//     {
//       id: 3,
//       category: 'payments',
//       question: 'What payment methods do you accept?',
//       answer: 'We accept all major credit cards (Visa, MasterCard, American Express, Discover), PayPal, Apple Pay, Google Pay, and Shop Pay. All transactions are encrypted and secure using industry-standard SSL technology.'
//     },
//     {
//       id: 4,
//       category: 'payments',
//       question: 'Is it safe to use my credit card on your website?',
//       answer: 'Yes, absolutely. We use 256-bit SSL encryption to protect your personal and financial information. We are PCI DSS compliant and never store your full credit card information on our servers.'
//     },
//     {
//       id: 5,
//       category: 'returns',
//       question: 'What is your return policy?',
//       answer: 'We offer a 30-day return policy for most items. Products must be unused, in original packaging, and in resalable condition. Digital products and personalized items are non-returnable. Return shipping is free for defective items.'
//     },
//     {
//       id: 6,
//       category: 'returns',
//       question: 'How do I initiate a return or exchange?',
//       answer: 'To start a return or exchange, log into your account and go to "My Orders." Select the item you want to return and follow the prompts. You can also contact our customer service team for assistance with the return process.'
//     },
//     {
//       id: 7,
//       category: 'account',
//       question: 'How do I create an account?',
//       answer: 'Click "Sign Up" in the top right corner of our website. You\'ll need to provide your email address, create a password, and verify your email. Having an account allows you to track orders, save favorites, and checkout faster.'
//     },
//     {
//       id: 8,
//       category: 'account',
//       question: 'I forgot my password. How can I reset it?',
//       answer: 'Click "Forgot Password" on the login page and enter your email address. We\'ll send you a secure link to reset your password. If you don\'t receive the email within a few minutes, check your spam folder.'
//     },
//     {
//       id: 9,
//       category: 'orders',
//       question: 'Can I modify or cancel my order after placing it?',
//       answer: 'You can modify or cancel your order within 1 hour of placing it, provided it hasn\'t been processed for shipping. Contact our customer service team immediately for assistance with order changes.'
//     },
//     {
//       id: 10,
//       category: 'payments',
//       question: 'Do you offer financing or payment plans?',
//       answer: 'Yes, we partner with several financing providers to offer flexible payment options. At checkout, you can choose from various buy-now-pay-later services or monthly payment plans for qualifying purchases.'
//     }
//   ];

//   const contactMethods = [
//     {
//       icon: <Phone className="w-6 h-6" />,
//       title: 'Phone Support',
//       description: '1-800-SHOP-NOW',
//       hours: 'Mon-Fri: 9AM-8PM EST, Sat-Sun: 10AM-6PM EST'
//     },
//     {
//       icon: <Mail className="w-6 h-6" />,
//       title: 'Email Support',
//       description: 'support@yourstore.com',
//       hours: 'Response within 24 hours'
//     },
//     {
//       icon: <MessageCircle className="w-6 h-6" />,
//       title: 'Live Chat',
//       description: 'Available on our website',
//       hours: 'Daily: 9AM-11PM EST'
//     }
//   ];

//   const filteredFAQs = faqs.filter(faq => {
//     const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                          faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
//     return matchesSearch && matchesCategory;
//   });

//   const toggleFAQ = (id) => {
//     setOpenFAQ(openFAQ === id ? null : id);
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Header */}
//       <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white">
//         <div className="max-w-6xl mx-auto px-4 py-16">
//           <div className="text-center">
//             <h1 className="text-4xl md:text-5xl font-bold mb-4">
//               How can we help you?
//             </h1>
//             <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
//               Find answers to your questions or get in touch with our support team
//             </p>
            
//             {/* Search Bar */}
//             <div className="relative max-w-2xl mx-auto">
//               <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//               <input
//                 type="text"
//                 placeholder="Search for help..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full pl-12 pr-4 py-4 rounded-lg text-gray-900 text-lg focus:outline-none focus:ring-4 focus:ring-blue-300"
//               />
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="max-w-6xl mx-auto px-4 py-12">
//         <div className="grid lg:grid-cols-4 gap-8">
//           {/* Sidebar */}
//           <div className="lg:col-span-1">
//             <div className="bg-white rounded-lg shadow-sm p-6 sticky top-6">
//               <h3 className="font-semibold text-gray-900 mb-4">Categories</h3>
//               <div className="space-y-2">
//                 {categories.map(category => (
//                   <button
//                     key={category.id}
//                     onClick={() => setSelectedCategory(category.id)}
//                     className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
//                       selectedCategory === category.id
//                         ? 'bg-blue-50 text-blue-700 border border-blue-200'
//                         : 'text-gray-700 hover:bg-gray-50'
//                     }`}
//                   >
//                     {category.icon}
//                     <span className="font-medium">{category.name}</span>
//                   </button>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Main Content */}
//           <div className="lg:col-span-3">
//             {/* FAQ Section */}
//             <div className="bg-white rounded-lg shadow-sm mb-8">
//               <div className="p-6 border-b border-gray-200">
//                 <h2 className="text-2xl font-bold text-gray-900">
//                   Frequently Asked Questions
//                 </h2>
//                 <p className="text-gray-600 mt-2">
//                   {filteredFAQs.length} question{filteredFAQs.length !== 1 ? 's' : ''} found
//                 </p>
//               </div>
              
//               <div className="divide-y divide-gray-200">
//                 {filteredFAQs.map(faq => (
//                   <div key={faq.id} className="p-6">
//                     <button
//                       onClick={() => toggleFAQ(faq.id)}
//                       className="w-full flex items-center justify-between text-left focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset rounded-lg p-2 -m-2"
//                     >
//                       <h3 className="text-lg font-semibold text-gray-900 pr-4">
//                         {faq.question}
//                       </h3>
//                       {openFAQ === faq.id ? (
//                         <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
//                       ) : (
//                         <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
//                       )}
//                     </button>
                    
//                     {openFAQ === faq.id && (
//                       <div className="mt-4 text-gray-700 leading-relaxed">
//                         {faq.answer}
//                       </div>
//                     )}
//                   </div>
//                 ))}
//               </div>
              
//               {filteredFAQs.length === 0 && (
//                 <div className="p-12 text-center">
//                   <div className="text-gray-400 mb-4">
//                     <Search className="w-12 h-12 mx-auto" />
//                   </div>
//                   <h3 className="text-lg font-medium text-gray-900 mb-2">
//                     No results found
//                   </h3>
//                   <p className="text-gray-600">
//                     Try adjusting your search terms or browse our categories
//                   </p>
//                 </div>
//               )}
//             </div>

//             {/* Contact Support */}
//             <div className="bg-white rounded-lg shadow-sm">
//               <div className="p-6 border-b border-gray-200">
//                 <h2 className="text-2xl font-bold text-gray-900">
//                   Still need help?
//                 </h2>
//                 <p className="text-gray-600 mt-2">
//                   Our support team is here to assist you
//                 </p>
//               </div>
              
//               <div className="p-6">
//                 <div className="grid md:grid-cols-3 gap-6">
//                   {contactMethods.map((method, index) => (
//                     <div key={index} className="text-center p-6 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all">
//                       <div className="text-blue-600 mb-4 flex justify-center">
//                         {method.icon}
//                       </div>
//                       <h3 className="font-semibold text-gray-900 mb-2">
//                         {method.title}
//                       </h3>
//                       <p className="text-blue-600 font-medium mb-2">
//                         {method.description}
//                       </p>
//                       <div className="flex items-center justify-center text-sm text-gray-500">
//                         <Clock className="w-4 h-4 mr-1" />
//                         {method.hours}
//                       </div>
//                     </div>
//                   ))}
//                 </div>
                
//                 <div className="mt-8 p-6 bg-blue-50 rounded-lg">
//                   <div className="flex items-start space-x-4">
//                     <div className="text-blue-600 mt-1">
//                       <MessageCircle className="w-6 h-6" />
//                     </div>
//                     <div>
//                       <h4 className="font-semibold text-gray-900 mb-2">
//                         Quick Response Promise
//                       </h4>
//                       <p className="text-gray-700">
//                         We typically respond to inquiries within 2 hours during business hours. 
//                         For urgent matters, please call our phone support line.
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HelpFAQPage;


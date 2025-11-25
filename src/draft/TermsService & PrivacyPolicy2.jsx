













// import React, { useState } from 'react';
// import { ChevronDown, ChevronUp, Shield, FileText, Mail, Phone, MapPin } from 'lucide-react';

// const TermsPrivacyPage = () => {
//   const [activeTab, setActiveTab] = useState('terms');
//   const [expandedSections, setExpandedSections] = useState({});

//   const toggleSection = (section) => {
//     setExpandedSections(prev => ({
//       ...prev,
//       [section]: !prev[section]
//     }));
//   };

//   const termsContent = [
//     {
//       id: 'acceptance',
//       title: 'Acceptance of Terms',
//       content: `By accessing and using our online store, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to abide by the above, please do not use this service.`
//     },
//     {
//       id: 'products',
//       title: 'Products and Services',
//       content: `We reserve the right to refuse service to anyone for any reason at any time. You understand that your content may be transferred unencrypted and involve transmissions over various networks. All prices are subject to change without notice.`
//     },
//     {
//       id: 'accuracy',
//       title: 'Accuracy of Information',
//       content: `We are not responsible if information made available on this site is not accurate, complete, or current. The material on this site is provided for general information only and should not be relied upon as the sole basis for making decisions.`
//     },
//     {
//       id: 'payment',
//       title: 'Payment Terms',
//       content: `We accept various forms of payment including credit cards, debit cards, and digital payment methods. All transactions are processed securely. You agree to provide current, complete, and accurate purchase information.`
//     },
//     {
//       id: 'shipping',
//       title: 'Shipping and Returns',
//       content: `Shipping times and costs vary by location and product. We offer a 30-day return policy for most items in their original condition. Custom or personalized items may not be eligible for return.`
//     },
//     {
//       id: 'liability',
//       title: 'Limitation of Liability',
//       content: `In no case shall our company, our directors, officers, employees, affiliates, agents, contractors, interns, suppliers, service providers, or licensors be liable for any injury, loss, claim, or any direct, indirect, incidental, punitive, special, or consequential damages of any kind.`
//     }
//   ];

//   const privacyContent = [
//     {
//       id: 'collection',
//       title: 'Information We Collect',
//       content: `We collect information you provide directly to us, such as when you create an account, make a purchase, or contact us. This may include your name, email address, phone number, shipping address, and payment information.`
//     },
//     {
//       id: 'usage',
//       title: 'How We Use Your Information',
//       content: `We use the information we collect to provide, maintain, and improve our services, process transactions, send you technical notices and support messages, and communicate with you about products, services, and promotions.`
//     },
//     {
//       id: 'sharing',
//       title: 'Information Sharing',
//       content: `We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy. We may share information with trusted partners who assist us in operating our website and conducting business.`
//     },
//     {
//       id: 'cookies',
//       title: 'Cookies and Tracking',
//       content: `We use cookies and similar tracking technologies to track activity on our service and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.`
//     },
//     {
//       id: 'security',
//       title: 'Data Security',
//       content: `We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.`
//     },
//     {
//       id: 'rights',
//       title: 'Your Rights',
//       content: `You have the right to access, update, or delete your personal information. You may also opt out of certain communications from us. To exercise these rights, please contact us using the information provided below.`
//     }
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
//       {/* Header */}
//       <div className="bg-white shadow-lg border-b-4 border-blue-600">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//           <div className="text-center">
//             <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//               Legal Information
//             </h1>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               Your privacy and trust are important to us. Please review our terms and privacy policy.
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Navigation Tabs */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         <div className="flex flex-col sm:flex-row justify-center mb-8">
//           <div className="bg-white rounded-2xl shadow-xl p-2 inline-flex">
//             <button
//               onClick={() => setActiveTab('terms')}
//               className={`flex items-center px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
//                 activeTab === 'terms'
//                   ? 'bg-blue-600 text-white shadow-lg transform scale-105'
//                   : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
//               }`}
//             >
//               <FileText className="w-5 h-5 mr-2" />
//               Terms of Service
//             </button>
//             <button
//               onClick={() => setActiveTab('privacy')}
//               className={`flex items-center px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
//                 activeTab === 'privacy'
//                   ? 'bg-blue-600 text-white shadow-lg transform scale-105'
//                   : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
//               }`}
//             >
//               <Shield className="w-5 h-5 mr-2" />
//               Privacy Policy
//             </button>
//           </div>
//         </div>

//         {/* Content */}
//         <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
//           <div className="p-8 md:p-12">
//             {activeTab === 'terms' && (
//               <div>
//                 <div className="text-center mb-12">
//                   <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
//                     <FileText className="w-8 h-8 text-blue-600" />
//                   </div>
//                   <h2 className="text-3xl font-bold text-gray-900 mb-4">Terms of Service</h2>
//                   <p className="text-gray-600 text-lg">
//                     Last updated: {new Date().toLocaleDateString()}
//                   </p>
//                 </div>

//                 <div className="space-y-6">
//                   {termsContent.map((section) => (
//                     <div key={section.id} className="border border-gray-200 rounded-xl overflow-hidden">
//                       <button
//                         onClick={() => toggleSection(`terms-${section.id}`)}
//                         className="w-full px-6 py-4 bg-gray-50 hover:bg-gray-100 transition-colors duration-200 flex items-center justify-between"
//                       >
//                         <h3 className="text-lg font-semibold text-gray-900 text-left">
//                           {section.title}
//                         </h3>
//                         {expandedSections[`terms-${section.id}`] ? (
//                           <ChevronUp className="w-5 h-5 text-gray-500" />
//                         ) : (
//                           <ChevronDown className="w-5 h-5 text-gray-500" />
//                         )}
//                       </button>
//                       {expandedSections[`terms-${section.id}`] && (
//                         <div className="px-6 py-4 bg-white">
//                           <p className="text-gray-700 leading-relaxed">{section.content}</p>
//                         </div>
//                       )}
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {activeTab === 'privacy' && (
//               <div>
//                 <div className="text-center mb-12">
//                   <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
//                     <Shield className="w-8 h-8 text-green-600" />
//                   </div>
//                   <h2 className="text-3xl font-bold text-gray-900 mb-4">Privacy Policy</h2>
//                   <p className="text-gray-600 text-lg">
//                     Last updated: {new Date().toLocaleDateString()}
//                   </p>
//                 </div>

//                 <div className="space-y-6">
//                   {privacyContent.map((section) => (
//                     <div key={section.id} className="border border-gray-200 rounded-xl overflow-hidden">
//                       <button
//                         onClick={() => toggleSection(`privacy-${section.id}`)}
//                         className="w-full px-6 py-4 bg-gray-50 hover:bg-gray-100 transition-colors duration-200 flex items-center justify-between"
//                       >
//                         <h3 className="text-lg font-semibold text-gray-900 text-left">
//                           {section.title}
//                         </h3>
//                         {expandedSections[`privacy-${section.id}`] ? (
//                           <ChevronUp className="w-5 h-5 text-gray-500" />
//                         ) : (
//                           <ChevronDown className="w-5 h-5 text-gray-500" />
//                         )}
//                       </button>
//                       {expandedSections[`privacy-${section.id}`] && (
//                         <div className="px-6 py-4 bg-white">
//                           <p className="text-gray-700 leading-relaxed">{section.content}</p>
//                         </div>
//                       )}
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Contact Information */}
//         <div className="mt-12 bg-white rounded-3xl shadow-2xl overflow-hidden">
//           <div className="p-8 md:p-12">
//             <div className="text-center mb-8">
//               <h3 className="text-2xl font-bold text-gray-900 mb-4">Need Help?</h3>
//               <p className="text-gray-600">
//                 If you have questions about these terms or our privacy practices, please contact us.
//               </p>
//             </div>
            
//             <div className="grid md:grid-cols-3 gap-8">
//               <div className="text-center">
//                 <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
//                   <Mail className="w-6 h-6 text-blue-600" />
//                 </div>
//                 <h4 className="font-semibold text-gray-900 mb-2">Email Us</h4>
//                 <p className="text-gray-600">support@yourstore.com</p>
//               </div>
              
//               <div className="text-center">
//                 <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-4">
//                   <Phone className="w-6 h-6 text-green-600" />
//                 </div>
//                 <h4 className="font-semibold text-gray-900 mb-2">Call Us</h4>
//                 <p className="text-gray-600">1-800-123-4567</p>
//               </div>
              
//               <div className="text-center">
//                 <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-full mb-4">
//                   <MapPin className="w-6 h-6 text-purple-600" />
//                 </div>
//                 <h4 className="font-semibold text-gray-900 mb-2">Visit Us</h4>
//                 <p className="text-gray-600">123 Commerce St, City, State 12345</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Footer */}
//       <footer className="bg-gray-900 text-white py-8 mt-16">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <p className="text-gray-400">
//             © 2025 Your Online Store. All rights reserved.
//           </p>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default TermsPrivacyPage;
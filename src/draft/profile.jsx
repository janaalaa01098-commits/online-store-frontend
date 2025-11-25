


// import React, { useState, useEffect } from 'react';

// import Header from './Header';
// import CartPanel from './CartPanel';
// import Footer from './Footer';

// // Sample profile picture - replace with actual user image
// import defaultAvatar from '../assets/profile_all.webp';

// const UserProfile = () => {
//   // Initialize Select2 for dropdowns in this component
//   const initSelect2 = () => {
//     if (window.$ && window.$.fn.select2) {
//       window.$('.js-select2').each(function () {
//         const $el = window.$(this);
//         if (!$el.data('select2')) {
//           $el.select2({
//             minimumResultsForSearch: 20,
//             width: '100%',
//             dropdownParent: $el.parent()
//           });
//         }
//       });
//     }
//   };

//   // Cleanup Select2 instances
//   const cleanupSelect2 = () => {
//     if (window.$ && window.$.fn.select2) {
//       window.$('.js-select2').each(function () {
//         const $el = window.$(this);
//         if ($el.data('select2')) {
//           $el.select2('destroy');
//         }
//       });
//     }
//   };

//   // Profile state
//   const [profileData, setProfileData] = useState({
//     first_name: 'John',
//     last_name: 'Doe',
//     gender: 'male',
//     date_of_birth: '1990-05-15',
//     email: 'john.doe@example.com',
//     phone: '+1234567890',
//     profile_picture: null
//   });

//   // Address state
//   const [addresses, setAddresses] = useState([
//     {
//       address_id: 1,
//       name_address: 'Home Address',
//       address1: '123 Main Street',
//       address2: 'Apt 4B',
//       street_address: 'Downtown District',
//       postal_code: '12345',
//       type: 'default',
//       country: 'USA',
//       city: 'New York'
//     },
//     {
//       address_id: 2,
//       name_address: 'Work Address',
//       address1: '456 Business Ave',
//       address2: 'Suite 100',
//       street_address: 'Business District',
//       postal_code: '67890',
//       type: 'secondary',
//       country: 'USA',
//       city: 'New York'
//     }
//   ]);

//   const [activeTab, setActiveTab] = useState('profile');
//   const [editMode, setEditMode] = useState(false);
//   const [editingAddress, setEditingAddress] = useState(null);
//   const [isLoading, setIsLoading] = useState(false);
//   const [errors, setErrors] = useState({});

//   const validateEmail = (email) => {
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     return emailRegex.test(email);
//   };

//   const validatePhone = (phone) => {
//     const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
//     return phoneRegex.test(phone);
//   };

//   const validateForm = (data, type = 'profile') => {
//     const newErrors = {};
    
//     if (type === 'profile') {
//       if (!data.first_name?.trim()) newErrors.first_name = 'First name is required';
//       if (!data.last_name?.trim()) newErrors.last_name = 'Last name is required';
//       if (!data.email?.trim()) {
//         newErrors.email = 'Email is required';
//       } else if (!validateEmail(data.email)) {
//         newErrors.email = 'Please enter a valid email address';
//       }
//       if (data.phone && !validatePhone(data.phone)) {
//         newErrors.phone = 'Please enter a valid phone number';
//       }
//     } else if (type === 'address') {
//       if (!data.name_address?.trim()) newErrors.name_address = 'Address name is required';
//       if (!data.address1?.trim()) newErrors.address1 = 'Address line 1 is required';
//       if (!data.postal_code?.trim()) newErrors.postal_code = 'Postal code is required';
//       if (!data.country) newErrors.country = 'Country is required';
//       if (!data.city?.trim()) newErrors.city = 'City is required';
//     }
    
//     return newErrors;
//   };

//   const handleProfileChange = (field, value) => {
//     setProfileData(prev => ({
//       ...prev,
//       [field]: value
//     }));
    
//     // Clear specific field error when user starts typing
//     if (errors[field]) {
//       setErrors(prev => ({
//         ...prev,
//         [field]: undefined
//       }));
//     }
//   };

//   const handleAddressChange = (addressId, field, value) => {
//     setAddresses(prev => 
//       prev.map(addr => 
//         addr.address_id === addressId 
//           ? { ...addr, [field]: value }
//           : addr
//       )
//     );
    
//     // Clear specific field error when user starts typing
//     const errorKey = `address_${addressId}_${field}`;
//     if (errors[errorKey]) {
//       setErrors(prev => ({
//         ...prev,
//         [errorKey]: undefined
//       }));
//     }
//   };

//   const addNewAddress = () => {
//     const newAddress = {
//       address_id: Date.now(),
//       name_address: '',
//       address1: '',
//       address2: '',
//       street_address: '',
//       postal_code: '',
//       type: 'secondary',
//       country: '',
//       city: ''
//     };
//     setAddresses(prev => [...prev, newAddress]);
//     setEditingAddress(newAddress.address_id);
//   };

//   const deleteAddress = (addressId) => {
//     if (window.confirm('Are you sure you want to delete this address?')) {
//       setAddresses(prev => prev.filter(addr => addr.address_id !== addressId));
//       if (editingAddress === addressId) {
//         setEditingAddress(null);
//       }
//     }
//   };

//   const saveProfile = async () => {
//     const formErrors = validateForm(profileData, 'profile');
//     if (Object.keys(formErrors).length > 0) {
//       setErrors(formErrors);
//       return;
//     }

//     setIsLoading(true);
//     try {
//       // Simulate API call
//       await new Promise(resolve => setTimeout(resolve, 1000));
//       setEditMode(false);
//       setErrors({});
//       console.log('Profile saved:', profileData);
//     } catch (error) {
//       console.error('Error saving profile:', error);
//       setErrors({ general: 'Failed to save profile. Please try again.' });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const saveAddress = async (addressId) => {
//     const address = addresses.find(addr => addr.address_id === addressId);
//     const formErrors = validateForm(address, 'address');
    
//     // Add address ID prefix to error keys
//     const prefixedErrors = {};
//     Object.keys(formErrors).forEach(key => {
//       prefixedErrors[`address_${addressId}_${key}`] = formErrors[key];
//     });
    
//     if (Object.keys(formErrors).length > 0) {
//       setErrors(prev => ({ ...prev, ...prefixedErrors }));
//       return;
//     }

//     setIsLoading(true);
//     try {
//       // Simulate API call
//       await new Promise(resolve => setTimeout(resolve, 1000));
//       setEditingAddress(null);
//       // Clear address-specific errors
//       const newErrors = { ...errors };
//       Object.keys(newErrors).forEach(key => {
//         if (key.startsWith(`address_${addressId}_`)) {
//           delete newErrors[key];
//         }
//       });
//       setErrors(newErrors);
//       console.log('Address saved:', address);
//     } catch (error) {
//       console.error('Error saving address:', error);
//       setErrors(prev => ({ ...prev, [`address_${addressId}_general`]: 'Failed to save address. Please try again.' }));
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Run once on mount
//   useEffect(() => {
//     initSelect2();
    
//     // Cleanup on unmount
//     return () => {
//       cleanupSelect2();
//     };
//   }, []);

//   // Re-initialize Select2 when addresses change
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       cleanupSelect2();
//       initSelect2();
//     }, 100);
    
//     return () => clearTimeout(timer);
//   }, [addresses, editingAddress]);

//   return (
//     <div className="animsition">
//       <Header />
//       <CartPanel />
      
//       {/* Breadcrumb */}
//       <div className="container">
//         <div className="bg0 p-t-75 p-b-32">
//           <div className="bread-crumb flex-w p-l-25 p-r-15 p-t-30 p-lr-0-lg">
//             <a href="/" className="stext-109 cl8 hov-cl1 trans-04">
//               Home
//               <i className="fa fa-angle-right m-l-9 m-r-10" aria-hidden="true"></i>
//             </a>
//             <span className="stext-109 cl4">
//               My Profile
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* User Profile */}
//       <div className="bg0 p-t-75 p-b-85">
//         <div className="container">
//           <div className="row">
//             {/* Profile Navigation */}
//             <div className="col-lg-3 m-b-50">
//               <div className="bor10 p-lr-40 p-t-30 p-b-40">
//                 <div className="txt-center m-b-30 p-lr-30 ">
//                   <div className="how-itemcart1 m-lr-auto" style={{width: '120px', height: '120px', borderRadius: '50%', overflow: 'hidden'}}>
//                     <img 
//                       src={profileData.profile_picture || defaultAvatar} 
//                       alt="Profile" 
//                       style={{width: '100%', height: '100%', objectFit: 'cover'}}
//                     />
//                   </div>
//                   <h4 className="mtext-109 cl2 p-t-20">
//                     {profileData.first_name} {profileData.last_name}
//                   </h4>
//                   <p className="stext-111 cl6">
//                     {profileData.email}
//                   </p>
//                 </div>

//                 <div className="profile-nav">
//                   <div 
//                     className={`stext-104 cl2 p-b-15 p-t-15 p-lr-20 pointer trans-04 ${activeTab === 'profile' ? 'bg8' : 'hov-bg8'}`}
//                     onClick={() => setActiveTab('profile')}
//                   >
//                     <i className="fa fa-user m-r-10" aria-hidden="true"></i>
//                     Profile Information
//                   </div>
//                   <div 
//                     className={`stext-104 cl2 p-b-15 p-t-15 p-lr-20 pointer trans-04 ${activeTab === 'addresses' ? 'bg8' : 'hov-bg8'}`}
//                     onClick={() => setActiveTab('addresses')}
//                   >
//                     <i className="fa fa-map-marker m-r-10" aria-hidden="true"></i>
//                     My Addresses
//                   </div>
//                   <div 
//                     className={`stext-104 cl2 p-b-15 p-t-15 p-lr-20 pointer trans-04 ${activeTab === 'orders' ? 'bg8' : 'hov-bg8'}`}
//                     onClick={() => setActiveTab('orders')}
//                   >
//                     <i className="fa fa-shopping-bag m-r-10" aria-hidden="true"></i>
//                     Order History
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Profile Content */}
//             <div className="col-lg-9 m-b-50">
//               <div className="bor10 p-lr-40 p-t-30 p-b-40">
                
//                 {/* Profile Information Tab */}
//                 {activeTab === 'profile' && (
//                   <div>
//                     <div className="flex-w flex-sb-m p-b-30">
//                       <h4 className="mtext-109 cl2">
//                         Profile Information
//                       </h4>
//                       <div 
//                         className={`flex-c-m stext-101 cl2 size-119 bg8 bor13 hov-btn3 p-lr-15 trans-04 pointer ${isLoading ? 'disabled' : ''}`}
//                         onClick={() => !isLoading && (editMode ? saveProfile() : setEditMode(true))}
//                         style={{ opacity: isLoading ? 0.6 : 1 }}
//                       >
//                         {isLoading ? 'Saving...' : (editMode ? 'Save Changes' : 'Edit Profile')}
//                       </div>
//                     </div>

//                     {errors.general && (
//                       <div className="stext-111 cl10 p-b-20">
//                         {errors.general}
//                       </div>
//                     )}

//                     <div className="row">
//                       <div className="col-md-6 p-b-20">
//                         <span className="stext-112 cl8 p-b-10">First Name</span>
//                         {editMode ? (
//                           <div>
//                             <input 
//                               className={`stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0 ${errors.first_name ? 'bor10' : ''}`}
//                               type="text" 
//                               value={profileData.first_name}
//                               onChange={(e) => handleProfileChange('first_name', e.target.value)}
//                             />
//                             {errors.first_name && <p className="stext-111 cl10 p-t-5">{errors.first_name}</p>}
//                           </div>
//                         ) : (
//                           <p className="stext-111 cl2 p-t-5">{profileData.first_name}</p>
//                         )}
//                       </div>
                      
//                       <div className="col-md-6 p-b-20">
//                         <span className="stext-112 cl8 p-b-10">Last Name</span>
//                         {editMode ? (
//                           <div>
//                             <input 
//                               className={`stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0 ${errors.last_name ? 'bor10' : ''}`}
//                               type="text" 
//                               value={profileData.last_name}
//                               onChange={(e) => handleProfileChange('last_name', e.target.value)}
//                             />
//                             {errors.last_name && <p className="stext-111 cl10 p-t-5">{errors.last_name}</p>}
//                           </div>
//                         ) : (
//                           <p className="stext-111 cl2 p-t-5">{profileData.last_name}</p>
//                         )}
//                       </div>

//                       <div className="col-md-6 p-b-20">
//                         <span className="stext-112 cl8 p-b-10">Email</span>
//                         {editMode ? (
//                           <div>
//                             <input 
//                               className={`stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0 ${errors.email ? 'bor10' : ''}`}
//                               type="email" 
//                               value={profileData.email}
//                               onChange={(e) => handleProfileChange('email', e.target.value)}
//                             />
//                             {errors.email && <p className="stext-111 cl10 p-t-5">{errors.email}</p>}
//                           </div>
//                         ) : (
//                           <p className="stext-111 cl2 p-t-5">{profileData.email}</p>
//                         )}
//                       </div>

//                       <div className="col-md-6 p-b-20">
//                         <span className="stext-112 cl8 p-b-10">Phone</span>
//                         {editMode ? (
//                           <div>
//                             <input 
//                               className={`stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0 ${errors.phone ? 'bor10' : ''}`}
//                               type="tel" 
//                               value={profileData.phone}
//                               onChange={(e) => handleProfileChange('phone', e.target.value)}
//                             />
//                             {errors.phone && <p className="stext-111 cl10 p-t-5">{errors.phone}</p>}
//                           </div>
//                         ) : (
//                           <p className="stext-111 cl2 p-t-5">{profileData.phone}</p>
//                         )}
//                       </div>

//                       <div className="col-md-6 p-b-20">
//                         <span className="stext-112 cl8 p-b-10">Gender</span>
//                         {editMode ? (
//                           <div className="rs1-select2 rs2-select2 bor8 bg0">
//                             <select 
//                               className="js-select2" 
//                               value={profileData.gender}
//                               onChange={(e) => handleProfileChange('gender', e.target.value)}
//                             >
//                               <option value="">Select Gender</option>
//                               <option value="male">Male</option>
//                               <option value="female">Female</option>
//                             </select>
//                             <div className="dropDownSelect2"></div>
//                           </div>
//                         ) : (
//                           <p className="stext-111 cl2 p-t-5">{profileData.gender ? profileData.gender.charAt(0).toUpperCase() + profileData.gender.slice(1) : 'Not specified'}</p>
//                         )}
//                       </div>

//                       <div className="col-md-6 p-b-20">
//                         <span className="stext-112 cl8 p-b-10">Date of Birth</span>
//                         {editMode ? (
//                           <input 
//                             className="stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0" 
//                             type="date" 
//                             value={profileData.date_of_birth}
//                             onChange={(e) => handleProfileChange('date_of_birth', e.target.value)}
//                           />
//                         ) : (
//                           <p className="stext-111 cl2 p-t-5">{profileData.date_of_birth ? new Date(profileData.date_of_birth).toLocaleDateString() : 'Not specified'}</p>
//                         )}
//                       </div>
//                     </div>

//                     {editMode && (
//                       <div className="flex-w p-t-20">
//                         <div 
//                           className="flex-c-m stext-101 cl8 size-119 bg0 bor13 hov-btn3 p-lr-15 trans-04 pointer m-r-10"
//                           onClick={() => setEditMode(false)}
//                         >
//                           Cancel
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 )}

//                 {/* Addresses Tab */}
//                 {activeTab === 'addresses' && (
//                   <div>
//                     <div className="flex-w flex-sb-m p-b-30">
//                       <h4 className="mtext-109 cl2">
//                         My Addresses
//                       </h4>
//                       <div 
//                         className="flex-c-m stext-101 cl2 size-119 bg8 bor13 hov-btn3 p-lr-15 trans-04 pointer"
//                         onClick={addNewAddress}
//                       >
//                         Add New Address
//                       </div>
//                     </div>

//                     {addresses.map((address) => (
//                       <div key={address.address_id} className="bor12 p-lr-40 p-t-30 p-b-30 m-b-20">
//                         <div className="flex-w flex-sb-m p-b-20">
//                           <div className="flex-w">
//                             <h5 className="mtext-105 cl2 m-r-20">
//                               {address.name_address || 'Address'}
//                             </h5>
//                             {address.type === 'default' && (
//                               <span className="stext-107 cl6 bg8 p-lr-10 p-tb-5 bor13">
//                                 Default
//                               </span>
//                             )}
//                           </div>
//                           <div className="flex-w">
//                             <div 
//                               className="stext-107 cl8 hov-cl1 trans-04 pointer m-r-15"
//                               onClick={() => setEditingAddress(editingAddress === address.address_id ? null : address.address_id)}
//                             >
//                               {editingAddress === address.address_id ? 'Cancel' : 'Edit'}
//                             </div>
//                             {address.type !== 'default' && (
//                               <div 
//                                 className="stext-107 cl8 hov-cl1 trans-04 pointer"
//                                 onClick={() => deleteAddress(address.address_id)}
//                               >
//                                 Delete
//                               </div>
//                             )}
//                           </div>
//                         </div>

//                         {editingAddress === address.address_id ? (
//                           <div className="row">
//                             <div className="col-md-12 p-b-15">
//                               <input 
//                                 className={`stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0 ${errors[`address_${address.address_id}_name_address`] ? 'bor10' : ''}`}
//                                 type="text" 
//                                 placeholder="Address Name"
//                                 value={address.name_address}
//                                 onChange={(e) => handleAddressChange(address.address_id, 'name_address', e.target.value)}
//                               />
//                               {errors[`address_${address.address_id}_name_address`] && (
//                                 <p className="stext-111 cl10 p-t-5">{errors[`address_${address.address_id}_name_address`]}</p>
//                               )}
//                             </div>
//                             <div className="col-md-6 p-b-15">
//                               <input 
//                                 className={`stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0 ${errors[`address_${address.address_id}_address1`] ? 'bor10' : ''}`}
//                                 type="text" 
//                                 placeholder="Address Line 1"
//                                 value={address.address1}
//                                 onChange={(e) => handleAddressChange(address.address_id, 'address1', e.target.value)}
//                               />
//                               {errors[`address_${address.address_id}_address1`] && (
//                                 <p className="stext-111 cl10 p-t-5">{errors[`address_${address.address_id}_address1`]}</p>
//                               )}
//                             </div>
//                             <div className="col-md-6 p-b-15">
//                               <input 
//                                 className="stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0" 
//                                 type="text" 
//                                 placeholder="Address Line 2"
//                                 value={address.address2}
//                                 onChange={(e) => handleAddressChange(address.address_id, 'address2', e.target.value)}
//                               />
//                             </div>
//                             <div className="col-md-6 p-b-15">
//                               <input 
//                                 className="stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0" 
//                                 type="text" 
//                                 placeholder="Street Address"
//                                 value={address.street_address}
//                                 onChange={(e) => handleAddressChange(address.address_id, 'street_address', e.target.value)}
//                               />
//                             </div>
//                             <div className="col-md-6 p-b-15">
//                               <input 
//                                 className={`stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0 ${errors[`address_${address.address_id}_postal_code`] ? 'bor10' : ''}`}
//                                 type="text" 
//                                 placeholder="Postal Code"
//                                 value={address.postal_code}
//                                 onChange={(e) => handleAddressChange(address.address_id, 'postal_code', e.target.value)}
//                               />
//                               {errors[`address_${address.address_id}_postal_code`] && (
//                                 <p className="stext-111 cl10 p-t-5">{errors[`address_${address.address_id}_postal_code`]}</p>
//                               )}
//                             </div>
//                             <div className="col-md-6 p-b-15">
//                               <div className={`rs1-select2 rs2-select2 bor8 bg0 ${errors[`address_${address.address_id}_country`] ? 'bor10' : ''}`}>
//                                 <select 
//                                   className="js-select2"
//                                   value={address.country}
//                                   onChange={(e) => handleAddressChange(address.address_id, 'country', e.target.value)}
//                                 >
//                                   <option value="">Select Country</option>
//                                   <option value="USA">USA</option>
//                                   <option value="UK">UK</option>
//                                   <option value="Canada">Canada</option>
//                                   <option value="Australia">Australia</option>
//                                 </select>
//                                 <div className="dropDownSelect2"></div>
//                               </div>
//                               {errors[`address_${address.address_id}_country`] && (
//                                 <p className="stext-111 cl10 p-t-5">{errors[`address_${address.address_id}_country`]}</p>
//                               )}
//                             </div>
//                             <div className="col-md-6 p-b-15">
//                               <input 
//                                 className={`stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0 ${errors[`address_${address.address_id}_city`] ? 'bor10' : ''}`}
//                                 type="text" 
//                                 placeholder="City"
//                                 value={address.city}
//                                 onChange={(e) => handleAddressChange(address.address_id, 'city', e.target.value)}
//                               />
//                               {errors[`address_${address.address_id}_city`] && (
//                                 <p className="stext-111 cl10 p-t-5">{errors[`address_${address.address_id}_city`]}</p>
//                               )}
//                             </div>
//                             <div className="col-md-12">
//                               {errors[`address_${address.address_id}_general`] && (
//                                 <div className="stext-111 cl10 p-b-15">
//                                   {errors[`address_${address.address_id}_general`]}
//                                 </div>
//                               )}
//                               <div className="flex-w">
//                                 <div 
//                                   className={`flex-c-m stext-101 cl0 size-116 bg3 bor14 hov-btn3 p-lr-15 trans-04 pointer m-r-10 ${isLoading ? 'disabled' : ''}`}
//                                   onClick={() => !isLoading && saveAddress(address.address_id)}
//                                   style={{ opacity: isLoading ? 0.6 : 1 }}
//                                 >
//                                   {isLoading ? 'Saving...' : 'Save Address'}
//                                 </div>
//                               </div>
//                             </div>
//                           </div>
//                         ) : (
//                           <div>
//                             <p className="stext-111 cl2 p-b-5">
//                               {address.address1} {address.address2 && `, ${address.address2}`}
//                             </p>
//                             <p className="stext-111 cl2 p-b-5">
//                               {address.street_address}
//                             </p>
//                             <p className="stext-111 cl2">
//                               {address.city}, {address.country} {address.postal_code}
//                             </p>
//                           </div>
//                         )}
//                       </div>
//                     ))}
//                   </div>
//                 )}

//                 {/* Order History Tab */}
//                 {activeTab === 'orders' && (
//                   <div>
//                     <h4 className="mtext-109 cl2 p-b-30">
//                       Order History
//                     </h4>
//                     <div className="txt-center p-t-50 p-b-50">
//                       <i className="fa fa-shopping-bag" style={{fontSize: '60px', color: '#ccc'}}></i>
//                       <p className="stext-111 cl6 p-t-20">
//                         You haven't placed any orders yet.
//                       </p>
//                       <a href="/product" className="flex-c-m stext-101 cl0 size-116 bg3 bor14 hov-btn3 p-lr-15 trans-04 m-t-20 m-lr-auto" style={{maxWidth: '200px'}}>
//                         Start Shopping
//                       </a>
//                     </div>
//                   </div>
//                 )}

//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
      
//       <Footer />
//     </div>
//   );
// };

// export default UserProfile;


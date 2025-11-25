import React, { useState, useEffect } from 'react';
import { profileAPI, addressAPI, countriesCitiesAPI } from '../services/api';

import Header from '../components/Header';
import CartPanel from '../components/CartPanel';
import Footer from '../components/Footer';

// Sample profile picture - replace with actual user image
import defaultAvatar from '../assets/profile_all.webp';

const UserProfile = () => {
  // Initialize Select2 for dropdowns in this component
  const initSelect2 = () => {
    // Temporarily disable Select2 to test basic functionality
    console.log('Select2 initialization disabled for testing');
  };

  // Loading states
  const [loading, setLoading] = useState({
    profile: false,
    addresses: false,
    saving: false
  });

  // Error states
  const [errors, setErrors] = useState({
    profile: null,
    addresses: null,
    save: null
  });

  // Profile state
  const [profileData, setProfileData] = useState({
    first_name: '',
    last_name: '',
    gender: '',
    date_of_birth: '',
    email: '',
    phone: '',
    profile_picture: null
  });

  // Address state
  const [addresses, setAddresses] = useState([]);

  // Countries/Cities state
  const [cities, setCities] = useState([]);

  const [activeTab, setActiveTab] = useState('profile');
  const [editMode, setEditMode] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [newAddress, setNewAddress] = useState(null);

  // Load profile data
  const loadProfile = async () => {
    setLoading(prev => ({ ...prev, profile: true }));
    setErrors(prev => ({ ...prev, profile: null }));
    
    try {
      const profile = await profileAPI.getMyProfile();
      setProfileData({
        first_name: profile.first_name || '',
        last_name: profile.last_name || '',
        gender: profile.gender || '',
        date_of_birth: profile.date_of_birth ? profile.date_of_birth.split('T')[0] : '',
        email: profile.email || '',
        phone: profile.phone || '',
        profile_picture: profile.profile_picture || null
      });
    } catch (error) {
      console.error('Error loading profile:', error);
      setErrors(prev => ({ 
        ...prev, 
        profile: error.response?.data?.error || 'Failed to load profile' 
      }));
    } finally {
      setLoading(prev => ({ ...prev, profile: false }));
    }
  };

  // Load addresses
  const loadAddresses = async () => {
    setLoading(prev => ({ ...prev, addresses: true }));
    setErrors(prev => ({ ...prev, addresses: null }));
    
    try {
      const addressesData = await addressAPI.getAddresses();
      console.log('Loaded addresses data:', addressesData);
      setAddresses(addressesData);
    } catch (error) {
      console.error('Error loading addresses:', error);
      setErrors(prev => ({ 
        ...prev, 
        addresses: error.response?.data?.error || 'Failed to load addresses' 
      }));
    } finally {
      setLoading(prev => ({ ...prev, addresses: false }));
    }
  };

  // Load cities by country
  const loadCitiesByCountry = async (countryId) => {
    try {
      const citiesData = await countriesCitiesAPI.getCitiesByCountry(countryId);
      setCities(citiesData);
    } catch (error) {
      console.error('Error loading cities:', error);
      setCities([]);
    }
  };

  // Load all cities
  const loadCities = async () => {
    try {
      const citiesData = await countriesCitiesAPI.getCities();
      console.log('Loaded cities data:', citiesData);
      setCities(citiesData);
    } catch (error) {
      console.error('Error loading cities:', error);
      setCities([]);
    }
  };

  // Load cities for existing address when editing
  const loadCitiesForAddress = async (address) => {
    console.log('Loading cities for address:', address);
    // Load all cities when editing address
    await loadCities();
  };

  const handleProfileChange = (field, value) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAddressChange = (addressId, field, value) => {
    console.log('handleAddressChange:', { addressId, field, value, valueType: typeof value }); // Debug
    
    if (addressId === 'new') {
      setNewAddress(prev => {
        const updated = {
          ...prev,
          [field]: value
        };
        console.log('Updated newAddress:', updated); // Debug
        return updated;
      });
    } else {
      setAddresses(prev => 
        prev.map(addr => 
          addr.address_id === addressId 
            ? { ...addr, [field]: value }
            : addr
        )
      );
    }
  };

  const addNewAddress = () => {
    const newAddressData = {
      name_address: '',
      address1: '',
      address2: '',
      street_address: '',
      postal_code: '',
      type: 'secondary',
      countries_cities_id: null
    };
    console.log('Setting new address data:', newAddressData);
    setNewAddress(newAddressData);
    setEditingAddress('new');
  };

  const saveNewAddress = async () => {
    const nameAddress = newAddress.name_address?.trim();
    const address1 = newAddress.address1?.trim();
    const countriesCitiesId = newAddress.countries_cities_id;
    
    console.log('saveNewAddress - Validation values:', {
      nameAddress,
      address1,
      countriesCitiesId,
      countriesCitiesIdType: typeof countriesCitiesId,
      newAddress: newAddress
    });
    
    // More detailed validation
    if (!nameAddress) {
      alert('Please enter Address Name');
      return;
    }
    
    if (!address1) {
      alert('Please enter Address Line 1');
      return;
    }
    
    if (!countriesCitiesId || countriesCitiesId === 0 || countriesCitiesId === '') {
      alert('Please select a City');
      return;
    }

    // Prepare data for backend
    const addressData = {
      countries_cities_id: countriesCitiesId,
      name_address: nameAddress,
      address1: address1,
      address2: newAddress.address2 || '',
      street_address: newAddress.street_address || '',
      postal_code: newAddress.postal_code || '',
      type: newAddress.type || 'secondary'
    };

    console.log('Sending address data to backend:', addressData);

    setLoading(prev => ({ ...prev, saving: true }));
    setErrors(prev => ({ ...prev, save: null }));

    try {
      await addressAPI.createAddress(addressData);
      await loadAddresses(); // Reload addresses
      setNewAddress(null);
      setEditingAddress(null);
    } catch (error) {
      console.error('Error creating address:', error);
      setErrors(prev => ({ 
        ...prev, 
        save: error.response?.data?.error || 'Failed to create address' 
      }));
    } finally {
      setLoading(prev => ({ ...prev, saving: false }));
    }
  };

  const saveAddress = async (addressId) => {
    const address = addresses.find(addr => addr.address_id === addressId);
    
    const nameAddress = address.name_address?.trim();
    const address1 = address.address1?.trim();
    const countriesCitiesId = address.countries_cities_id;
    
    console.log('saveAddress - Validation values:', {
      addressId,
      nameAddress,
      address1,
      countriesCitiesId,
      countriesCitiesIdType: typeof countriesCitiesId,
      address: address
    });
    
    // More detailed validation
    if (!nameAddress) {
      alert('Please enter Address Name');
      return;
    }
    
    if (!address1) {
      alert('Please enter Address Line 1');
      return;
    }
    
    if (!countriesCitiesId || countriesCitiesId === 0 || countriesCitiesId === '') {
      alert('Please select a City');
      return;
    }

    // Prepare data for backend
    const addressData = {
      countries_cities_id: countriesCitiesId,
      name_address: nameAddress,
      address1: address1,
      address2: address.address2 || '',
      street_address: address.street_address || '',
      postal_code: address.postal_code || '',
      type: address.type || 'secondary'
    };

    console.log('Sending address data to backend:', addressData);

    setLoading(prev => ({ ...prev, saving: true }));
    setErrors(prev => ({ ...prev, save: null }));

    try {
      await addressAPI.updateAddress(addressId, addressData);
      await loadAddresses(); // Reload addresses
      setEditingAddress(null);
    } catch (error) {
      console.error('Error updating address:', error);
      setErrors(prev => ({ 
        ...prev, 
        save: error.response?.data?.error || 'Failed to update address' 
      }));
    } finally {
      setLoading(prev => ({ ...prev, saving: false }));
    }
  };

  const deleteAddress = async (addressId) => {
    if (window.confirm('Are you sure you want to delete this address?')) {
      setLoading(prev => ({ ...prev, saving: true }));
      setErrors(prev => ({ ...prev, save: null }));

      try {
        await addressAPI.deleteAddress(addressId);
        await loadAddresses(); // Reload addresses
      } catch (error) {
        console.error('Error deleting address:', error);
        setErrors(prev => ({ 
          ...prev, 
          save: error.response?.data?.error || 'Failed to delete address' 
        }));
      } finally {
        setLoading(prev => ({ ...prev, saving: false }));
      }
    }
  };

  const setDefaultAddress = async (addressId) => {
    setLoading(prev => ({ ...prev, saving: true }));
    setErrors(prev => ({ ...prev, save: null }));

    try {
      // Update all addresses to set the selected one as default
      const updatedAddresses = addresses.map(addr => ({
        ...addr,
        type: addr.address_id === addressId ? 'default' : 'secondary'
      }));

      // Update each address
      for (const address of updatedAddresses) {
        await addressAPI.updateAddress(address.address_id, address);
      }

      await loadAddresses(); // Reload addresses
    } catch (error) {
      console.error('Error setting default address:', error);
      setErrors(prev => ({ 
        ...prev, 
        save: error.response?.data?.error || 'Failed to set default address' 
      }));
    } finally {
      setLoading(prev => ({ ...prev, saving: false }));
    }
  };

  const handleProfileImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setProfileData(prev => ({
        ...prev,
        profile_picture: file
      }));
    }
  };

  const saveProfile = async () => {
    setLoading(prev => ({ ...prev, saving: true }));
    setErrors(prev => ({ ...prev, save: null }));

    try {
      await profileAPI.updateProfile(profileData);
      await loadProfile(); // Reload profile to get updated data
      setEditMode(false);
    } catch (error) {
      console.error('Error updating profile:', error);
      setErrors(prev => ({ 
        ...prev, 
        save: error.response?.data?.error || 'Failed to update profile' 
      }));
    } finally {
      setLoading(prev => ({ ...prev, saving: false }));
    }
  };

  // Handle select2 change for cities dropdown
  const handleCitySelect = (addressId, event) => {
    const value = event.target.value;
    console.log('Selected city value:', value, 'Type:', typeof value); // Debug
    
    // Ensure we send the correct value
    const cityId = value ? parseInt(value, 10) : null;
    console.log('Parsed city ID:', cityId, 'Type:', typeof cityId); // Debug
    
    // Update the state immediately
    handleAddressChange(addressId, 'countries_cities_id', cityId);
  };

  // Load data on component mount
  useEffect(() => {
    console.log('Component mounted, loading data...');
    loadProfile();
    loadAddresses();
    loadCities(); // Load cities on component mount
  }, []);

  // Run once on mount
  useEffect(() => {
    initSelect2();
  }, []);

  // Re-initialize Select2 when addresses change
  useEffect(() => {
    console.log('Addresses changed');
  }, [addresses, editingAddress]);

  // Re-initialize Select2 when cities change
  useEffect(() => {
    console.log('Cities changed');
  }, [cities]);

  return (
    <div className="animsition">
      <Header />
      <CartPanel />
      
      {/* Breadcrumb */}
      <div className="container">
        <div className="bg0 p-t-75 p-b-32">
          <div className="bread-crumb flex-w p-l-25 p-r-15 p-t-30 p-lr-0-lg">
            <a href="/" className="stext-109 cl8 hov-cl1 trans-04">
              Home
              <i className="fa fa-angle-right m-l-9 m-r-10" aria-hidden="true"></i>
            </a>
            <span className="stext-109 cl4">
              My Profile
            </span>
          </div>
        </div>
      </div>

      {/* User Profile */}
      <div className="bg0 p-t-75 p-b-85">
        <div className="container">
          <div className="row">
            {/* Profile Navigation */}
            <div className="col-lg-3 m-b-50">
              <div className="bor10 p-lr-40 p-t-30 p-b-40">
                <div className="txt-center m-b-30 p-lr-55">
                  <div className="itemcart1" style={{width: '120px', height: '120px', position: 'relative'}}>
                    <img 
                      src={profileData.profile_picture ? 
                        (profileData.profile_picture instanceof File ? 
                          URL.createObjectURL(profileData.profile_picture) : 
                          profileData.profile_picture) : 
                        defaultAvatar} 
                      alt="Profile" 
                      style={{width: '100%', height: '100%', objectFit: 'cover' , borderRadius: '50%',}}
                    />
                    {editMode && (
                      <div style={{
                        position: 'absolute',
                        bottom: '0',
                        right: '0',
                        backgroundColor: '#222',
                        borderRadius: '50%',
                        width: '30px',
                        height: '30px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer'
                      }}
                      onClick={() => document.getElementById('profile-image-input').click()}
                      >
                        <i className="fa fa-camera" style={{color: '#fff', fontSize: '12px'}} aria-hidden="true"></i>
                      </div>
                    )}
                  </div>
                  <input 
                    id="profile-image-input"
                    type="file" 
                    accept="image/*"
                    style={{display: 'none'}}
                    onChange={handleProfileImageChange}
                  />
                  <h4 className="mtext-109 cl2 p-t-20">
                    {profileData.first_name} {profileData.last_name}
                  </h4>
                  <p className="stext-111 cl6">
                    {profileData.email}
                  </p>
                </div>

                <div className="profile-nav">
                  <div 
                    className={`stext-104 cl2 p-b-15 p-t-15 p-lr-20 pointer trans-04 ${activeTab === 'profile' ? 'bg8' : 'hov-bg8'}`}
                    onClick={() => setActiveTab('profile')}
                  >
                    <i className="fa fa-user m-r-10" aria-hidden="true"></i>
                    Profile Information
                  </div>
                  <div 
                    className={`stext-104 cl2 p-b-15 p-t-15 p-lr-20 pointer trans-04 ${activeTab === 'addresses' ? 'bg8' : 'hov-bg8'}`}
                    onClick={() => setActiveTab('addresses')}
                  >
                    <i className="fa fa-map-marker m-r-10" aria-hidden="true"></i>
                    My Addresses
                  </div>
                  <div 
                    className={`stext-104 cl2 p-b-15 p-t-15 p-lr-20 pointer trans-04 ${activeTab === 'orders' ? 'bg8' : 'hov-bg8'}`}
                    onClick={() => setActiveTab('orders')}
                  >
                    <i className="fa fa-shopping-bag m-r-10" aria-hidden="true"></i>
                    Order History
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Content */}
            <div className="col-lg-9 m-b-50">
              <div className="bor10 p-lr-40 p-t-30 p-b-40">
                
                {/* Error Messages */}
                {(errors.profile || errors.addresses || errors.save) && (
                  <div className="alert alert-danger m-b-20">
                    {errors.profile && <p>{errors.profile}</p>}
                    {errors.addresses && <p>{errors.addresses}</p>}
                    {errors.save && <p>{errors.save}</p>}
                  </div>
                )}

                {/* Loading Indicator */}
                {loading.profile || loading.addresses ? (
                  <div className="txt-center p-t-50 p-b-50">
                    <i className="fa fa-spinner fa-spin" style={{fontSize: '40px', color: '#ccc'}}></i>
                    <p className="stext-111 cl6 p-t-20">Loading...</p>
                  </div>
                ) : (
                  <>
                    {/* Profile Information Tab */}
                    {activeTab === 'profile' && (
                      <div>
                        <div className="flex-w flex-sb-m p-b-30">
                          <h4 className="mtext-109 cl2">
                            Profile Information
                          </h4>
                          <div 
                            className="flex-c-m stext-101 cl2 size-119 bg8 bor13 hov-btn3 p-lr-15 trans-04 pointer"
                            onClick={() => editMode ? saveProfile() : setEditMode(true)}
                            style={{ opacity: loading.saving ? 0.6 : 1, pointerEvents: loading.saving ? 'none' : 'auto' }}
                          >
                            {loading.saving ? 'Saving...' : (editMode ? 'Save Changes' : 'Edit Profile')}
                          </div>
                        </div>

                        <div className="row">
                          <div className="col-md-6 p-b-20">
                            <span className="stext-112 cl8 p-b-10 dis-block">First Name</span>
                            {editMode ? (
                              <input 
                                className="stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0" 
                                type="text" 
                                value={profileData.first_name}
                                onChange={(e) => handleProfileChange('first_name', e.target.value)}
                              />
                            ) : (
                              <p className="stext-111 cl2 p-t-5">{profileData.first_name || 'Not specified'}</p>
                            )}
                          </div>
                          
                          <div className="col-md-6 p-b-20">
                            <span className="stext-112 cl8 p-b-10 dis-block">Last Name</span>
                            {editMode ? (
                              <input 
                                className="stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0" 
                                type="text" 
                                value={profileData.last_name}
                                onChange={(e) => handleProfileChange('last_name', e.target.value)}
                              />
                            ) : (
                              <p className="stext-111 cl2 p-t-5">{profileData.last_name || 'Not specified'}</p>
                            )}
                          </div>

                          <div className="col-md-6 p-b-20">
                            <span className="stext-112 cl8 p-b-10 dis-block">Email</span>
                            {editMode ? (
                              <input 
                                className="stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0" 
                                type="email" 
                                value={profileData.email}
                                onChange={(e) => handleProfileChange('email', e.target.value)}
                              />
                            ) : (
                              <p className="stext-111 cl2 p-t-5">{profileData.email || 'Not specified'}</p>
                            )}
                          </div>

                          <div className="col-md-6 p-b-20">
                            <span className="stext-112 cl8 p-b-10 dis-block">Phone</span>
                            {editMode ? (
                              <input 
                                className="stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0" 
                                type="tel" 
                                value={profileData.phone}
                                onChange={(e) => handleProfileChange('phone', e.target.value)}
                              />
                            ) : (
                              <p className="stext-111 cl2 p-t-5">{profileData.phone || 'Not specified'}</p>
                            )}
                          </div>

                          <div className="col-md-6 p-b-20">
                            <span className="stext-112 cl8 p-b-10 dis-block">Gender</span>
                            {editMode ? (
                              <select 
                                className="stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0" 
                                value={profileData.gender}
                                onChange={(e) => handleProfileChange('gender', e.target.value)}
                                style={{width: '100%', height: '50px'}}
                              >
                                <option value="">Select Gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                              </select>
                            ) : (
                              <p className="stext-111 cl2 p-t-5">{profileData.gender ? profileData.gender.charAt(0).toUpperCase() + profileData.gender.slice(1) : 'Not specified'}</p>
                            )}
                          </div>

                          <div className="col-md-6 p-b-20">
                            <span className="stext-112 cl8 p-b-10 dis-block">Date of Birth</span>
                            {editMode ? (
                              <input 
                                className="stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0" 
                                type="date" 
                                value={profileData.date_of_birth}
                                onChange={(e) => handleProfileChange('date_of_birth', e.target.value)}
                              />
                            ) : (
                              <p className="stext-111 cl2 p-t-5">{profileData.date_of_birth ? new Date(profileData.date_of_birth).toLocaleDateString() : 'Not specified'}</p>
                            )}
                          </div>
                        </div>

                        {editMode && (
                          <div className="flex-w p-t-20">
                            <div 
                              className="flex-c-m stext-101 cl8 size-119 bg0 bor13 hov-btn3 p-lr-15 trans-04 pointer m-r-10"
                              onClick={() => setEditMode(false)}
                            >
                              Cancel
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Addresses Tab */}
                    {activeTab === 'addresses' && (
                      <div>
                        <div className="flex-w flex-sb-m p-b-30">
                          <h4 className="mtext-109 cl2">
                            My Addresses
                          </h4>
                          <div 
                            className="flex-c-m stext-101 cl2 size-119 bg8 bor13 hov-btn3 p-lr-15 trans-04 pointer"
                            onClick={() => {
                              const newAddressData = {
                                name_address: '',
                                address1: '',
                                address2: '',
                                street_address: '',
                                postal_code: '',
                                type: 'secondary',
                                countries_cities_id: null
                              };
                              console.log('Setting new address data (button click):', newAddressData);
                              setNewAddress(newAddressData);
                              setEditingAddress('new');
                            }}
                          >
                            Add New Address
                          </div>
                        </div>

                        {/* New Address Form */}
                        {editingAddress === 'new' && newAddress && (
                          <div className="bor12 p-lr-40 p-t-30 p-b-30 m-b-20">
                            <div className="flex-w flex-sb-m p-b-20">
                              <h5 className="mtext-105 cl2">New Address</h5>
                              <div 
                                className="stext-107 cl8 hov-cl1 trans-04 pointer"
                                onClick={() => {
                                  setNewAddress(null);
                                  setEditingAddress(null);
                                }}
                              >
                                Cancel
                              </div>
                            </div>
                            <div className="row">
                              <div className="col-md-12 p-b-15">
                                <span className="stext-112 cl8 p-b-10 dis-block">Address Name *</span>
                                <input 
                                  className="stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0" 
                                  type="text" 
                                  placeholder="مثال: المنزل، العمل، الشقة"
                                  value={newAddress.name_address}
                                  onChange={(e) => handleAddressChange('new', 'name_address', e.target.value)}
                                />
                              </div>
                              <div className="col-md-6 p-b-15">
                                <span className="stext-112 cl8 p-b-10 dis-block">Address Line 1 *</span>
                                <input 
                                  className="stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0" 
                                  type="text" 
                                  placeholder="مثال: شارع الملك فهد"
                                  value={newAddress.address1}
                                  onChange={(e) => handleAddressChange('new', 'address1', e.target.value)}
                                />
                              </div>
                              <div className="col-md-6 p-b-15">
                                <span className="stext-112 cl8 p-b-10 dis-block">Address Line 2</span>
                                <input 
                                  className="stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0" 
                                  type="text" 
                                  placeholder="مثال: برج النخيل، الطابق 5"
                                  value={newAddress.address2}
                                  onChange={(e) => handleAddressChange('new', 'address2', e.target.value)}
                                />
                              </div>
                              <div className="col-md-6 p-b-15">
                                <span className="stext-112 cl8 p-b-10 dis-block">Street Address</span>
                                <input 
                                  className="stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0" 
                                  type="text" 
                                  placeholder="مثال: حي النزهة"
                                  value={newAddress.street_address}
                                  onChange={(e) => handleAddressChange('new', 'street_address', e.target.value)}
                                />
                              </div>
                              <div className="col-md-6 p-b-15">
                                <span className="stext-112 cl8 p-b-10 dis-block">Postal Code</span>
                                <input 
                                  className="stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0" 
                                  type="text" 
                                  placeholder="مثال: 12345"
                                  value={newAddress.postal_code}
                                  onChange={(e) => handleAddressChange('new', 'postal_code', e.target.value)}
                                />
                              </div>
                              <div className="col-md-6 p-b-15">
                                <span className="stext-112 cl8 p-b-10 dis-block">City *</span>
                                <select 
                                  className="stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0" 
                                  value={newAddress.countries_cities_id?.toString() || ''}
                                  onChange={(e) => {
                                    console.log('New address dropdown changed:', e.target.value);
                                    handleCitySelect('new', e);
                                  }}
                                  style={{width: '100%', height: '50px'}}
                                >
                                  <option value="">Select City</option>
                                  {cities.map(city => (
                                    <option key={city.countries_cities_id} value={city.countries_cities_id}>
                                      {city.name_en || city.name_ar} - {city.country_name}
                                    </option>
                                  ))}
                                </select>
                                {/* <small style={{color: 'red'}}>
                                  Debug: Selected value = {newAddress.countries_cities_id} (Type: {typeof newAddress.countries_cities_id})
                                </small> */}
                              </div>
                              <div className="col-md-12">
                                <div className="flex-w">
                                  <div 
                                    className="flex-c-m stext-101 cl0 size-116 bg3 bor14 hov-btn3 p-lr-15 trans-04 pointer m-r-10"
                                    onClick={saveNewAddress}
                                    style={{ opacity: loading.saving ? 0.6 : 1, pointerEvents: loading.saving ? 'none' : 'auto' }}
                                  >
                                    {loading.saving ? 'Saving...' : 'Save Address'}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Existing Addresses */}
                        {addresses.map((address) => (
                          <div key={address.address_id} className="bor12 p-lr-40 p-t-30 p-b-30 m-b-20">
                            <div className="flex-w flex-sb-m p-b-20">
                              <div className="flex-w flex-c-m">
                                <h5 className="mtext-105 cl2 m-r-20">
                                  {address.name_address || 'Address'}
                                </h5>
                                {address.type === 'default' && (
                                  <span className="stext-107 cl6 bg8 p-lr-10 p-tb-5 bor13 m-r-10">
                                    Default
                                  </span>
                                )}
                                {address.type !== 'default' && (
                                  <div 
                                    className="flex-c-m stext-107 cl8 hov-cl1 trans-04 pointer bg0 bor13 p-lr-10 p-tb-5 m-r-10"
                                    onClick={() => setDefaultAddress(address.address_id)}
                                    title="Set as default address"
                                    style={{ opacity: loading.saving ? 0.6 : 1, pointerEvents: loading.saving ? 'none' : 'auto' }}
                                  >
                                    Set Default
                                  </div>
                                )}
                              </div>
                              <div className="flex-w">
                                <div 
                                  className="stext-107 cl8 hov-cl1 trans-04 pointer m-r-15"
                                  onClick={() => {
                                    if (editingAddress === address.address_id) {
                                      setEditingAddress(null);
                                    } else {
                                      setEditingAddress(address.address_id);
                                      loadCitiesForAddress(address);
                                    }
                                  }}
                                >
                                  {editingAddress === address.address_id ? 'Cancel' : 'Edit'}
                                </div>
                                {address.type !== 'default' && (
                                  <div 
                                    className="stext-107 cl8 hov-cl1 trans-04 pointer"
                                    onClick={() => deleteAddress(address.address_id)}
                                    style={{ opacity: loading.saving ? 0.6 : 1, pointerEvents: loading.saving ? 'none' : 'auto' }}
                                  >
                                    Delete
                                  </div>
                                )}
                              </div>
                            </div>

                            {editingAddress === address.address_id ? (
                              <div className="row">
                                <div className="col-md-12 p-b-15">
                                  <span className="stext-112 cl8 p-b-10 dis-block">Address Name *</span>
                                  <input 
                                    className="stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0" 
                                    type="text" 
                                    placeholder="مثال: المنزل، العمل، الشقة"
                                    value={address.name_address}
                                    onChange={(e) => handleAddressChange(address.address_id, 'name_address', e.target.value)}
                                  />
                                </div>
                                <div className="col-md-6 p-b-15">
                                  <span className="stext-112 cl8 p-b-10 dis-block">Address Line 1 *</span>
                                  <input 
                                    className="stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0" 
                                    type="text" 
                                    placeholder="مثال: شارع الملك فهد"
                                    value={address.address1}
                                    onChange={(e) => handleAddressChange(address.address_id, 'address1', e.target.value)}
                                  />
                                </div>
                                <div className="col-md-6 p-b-15">
                                  <span className="stext-112 cl8 p-b-10 dis-block">Address Line 2</span>
                                  <input 
                                    className="stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0" 
                                    type="text" 
                                    placeholder="مثال: برج النخيل، الطابق 5"
                                    value={address.address2}
                                    onChange={(e) => handleAddressChange(address.address_id, 'address2', e.target.value)}
                                  />
                                </div>
                                <div className="col-md-6 p-b-15">
                                  <span className="stext-112 cl8 p-b-10 dis-block">Street Address</span>
                                  <input 
                                    className="stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0" 
                                    type="text" 
                                    placeholder="مثال: حي النزهة"
                                    value={address.street_address}
                                    onChange={(e) => handleAddressChange(address.address_id, 'street_address', e.target.value)}
                                  />
                                </div>
                                <div className="col-md-6 p-b-15">
                                  <span className="stext-112 cl8 p-b-10 dis-block">Postal Code</span>
                                  <input 
                                    className="stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0" 
                                    type="text" 
                                    placeholder="مثال: 12345"
                                    value={address.postal_code}
                                    onChange={(e) => handleAddressChange(address.address_id, 'postal_code', e.target.value)}
                                  />
                                </div>
                                <div className="col-md-6 p-b-15">
                                  <span className="stext-112 cl8 p-b-10 dis-block">City *</span>
                                  <select 
                                    className="stext-111 cl2 plh3 size-111 p-lr-15 bor8 bg0" 
                                    value={address.countries_cities_id?.toString() || ''}
                                    onChange={(e) => {
                                      console.log('Edit address dropdown changed:', e.target.value);
                                      handleCitySelect(address.address_id, e);
                                    }}
                                    style={{width: '100%', height: '50px'}}
                                  >
                                    <option value="">Select City</option>
                                    {cities.map(city => (
                                      <option key={city.countries_cities_id} value={city.countries_cities_id}>
                                        {city.name_en || city.name_ar} - {city.country_name}
                                      </option>
                                    ))}
                                  </select>
                                  {/* <small style={{color: 'red'}}>
                                    Debug: Selected value = {address.countries_cities_id} (Type: {typeof address.countries_cities_id})
                                  </small> */}
                                </div>
                                <div className="col-md-12">
                                  <div className="flex-w">
                                    <div 
                                      className="flex-c-m stext-101 cl0 size-116 bg3 bor14 hov-btn3 p-lr-15 trans-04 pointer m-r-10"
                                      onClick={() => saveAddress(address.address_id)}
                                      style={{ opacity: loading.saving ? 0.6 : 1, pointerEvents: loading.saving ? 'none' : 'auto' }}
                                    >
                                      {loading.saving ? 'Saving...' : 'Save Address'}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ) : (
                              <div>
                                <div className="row">
                                  <div className="col-md-6 p-b-10">
                                    <span className="stext-112 cl8 p-b-5 dis-block">Address Name:</span>
                                    <p className="stext-111 cl2">
                                      {address.name_address || 'Not specified'}
                                    </p>
                                  </div>
                                  <div className="col-md-6 p-b-10">
                                    <span className="stext-112 cl8 p-b-5 dis-block">Address Type:</span>
                                    <p className="stext-111 cl2">
                                      {address.type === 'default' ? 'Default Address' : 'Secondary Address'}
                                    </p>
                                  </div>
                                </div>
                                <div className="row">
                                  <div className="col-md-6 p-b-10">
                                    <span className="stext-112 cl8 p-b-5 dis-block">Address Line 1:</span>
                                    <p className="stext-111 cl2">
                                      {address.address1 || 'Not specified'}
                                    </p>
                                  </div>
                                  <div className="col-md-6 p-b-10">
                                    <span className="stext-112 cl8 p-b-5 dis-block">Address Line 2:</span>
                                    <p className="stext-111 cl2">
                                      {address.address2 || 'Not specified'}
                                    </p>
                                  </div>
                                </div>
                                <div className="row">
                                  <div className="col-md-6 p-b-10">
                                    <span className="stext-112 cl8 p-b-5 dis-block">Street Address:</span>
                                    <p className="stext-111 cl2">
                                      {address.street_address || 'Not specified'}
                                    </p>
                                  </div>
                                  <div className="col-md-6 p-b-10">
                                    <span className="stext-112 cl8 p-b-5 dis-block">Postal Code:</span>
                                    <p className="stext-111 cl2">
                                      {address.postal_code || 'Not specified'}
                                    </p>
                                  </div>
                                </div>
                                <div className="row">
                                  <div className="col-md-6 p-b-10">
                                    <span className="stext-112 cl8 p-b-5 dis-block">City:</span>
                                    <p className="stext-111 cl2">
                                      {address.city_name || 'Not specified'}
                                    </p>
                                  </div>
                                  <div className="col-md-6 p-b-10">
                                    <span className="stext-112 cl8 p-b-5 dis-block">Country:</span>
                                    <p className="stext-111 cl2">
                                      {address.country_name || 'Not specified'}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        ))}

                        {/* No Addresses Message */}
                        {addresses.length === 0 && editingAddress !== 'new' && (
                          <div className="txt-center p-t-50 p-b-50">
                            <i className="fa fa-map-marker" style={{fontSize: '60px', color: '#ccc'}}></i>
                            <p className="stext-111 cl6 p-t-20">
                              You haven't added any addresses yet.
                            </p>
                            <div 
                              className="flex-c-m stext-101 cl0 size-116 bg3 bor14 hov-btn3 p-lr-15 trans-04 m-t-20 m-lr-auto" 
                              style={{maxWidth: '200px'}}
                              onClick={() => {
                                const newAddressData = {
                                  name_address: '',
                                  address1: '',
                                  address2: '',
                                  street_address: '',
                                  postal_code: '',
                                  type: 'secondary',
                                  countries_cities_id: null
                                };
                                console.log('Setting new address data (button click):', newAddressData);
                                setNewAddress(newAddressData);
                                setEditingAddress('new');
                              }}
                            >
                              Add Address
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Order History Tab */}
                    {activeTab === 'orders' && (
                      <div>
                        <h4 className="mtext-109 cl2 p-b-30">
                          Order History
                        </h4>
                        <div className="txt-center p-t-50 p-b-50">
                          <i className="fa fa-shopping-bag" style={{fontSize: '60px', color: '#ccc'}}></i>
                          <p className="stext-111 cl6 p-t-20">
                            You haven't placed any orders yet.
                          </p>
                          <a href="/product" className="flex-c-m stext-101 cl0 size-116 bg3 bor14 hov-btn3 p-lr-15 trans-04 m-t-20 m-lr-auto" style={{maxWidth: '200px'}}>
                            Start Shopping
                          </a>
                        </div>
                      </div>
                    )}
                  </>
                )}

              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default UserProfile;
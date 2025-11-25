// src/services/api.js
import axios from 'axios';

// Base API configuration
const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:3006';

// Create axios instance with default configuration
const apiClient = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle common errors
apiClient.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    // Handle 401 unauthorized errors
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    
    // Handle network errors
    if (!error.response) {
      console.error('Network error:', error.message);
    }
    
    return Promise.reject(error);
  }
);

// Authentication API endpoints
export const authAPI = {
  

  // User login with email only
  loginEmail: async (credentials) => {
    return await apiClient.post('/auth/login-email', credentials);
  },

  // User login with phone only
  loginPhone: async (credentials) => {
    return await apiClient.post('/auth/login-phone', credentials);
  },

  // Register new user
  register: async (payload) => {
    return await apiClient.post('/auth/register', payload);
  },

  // Verify OTP via email
  verifyEmailOtp: async (payload) => {
    return await apiClient.post('/auth/verify-email-otp', payload);
  },

  // Verify OTP via phone
  verifyPhoneOtp: async (payload) => {
    return await apiClient.post('/auth/verify-phone-otp', payload);
  },

  // Generate new email OTP
  generateEmailOtp: async (payload) => {
    return await apiClient.post('/auth/generate-email-otp', payload);
  },

  // Generate new phone OTP
  generatePhoneOtp: async (payload) => {
    return await apiClient.post('/auth/generate-phone-otp', payload);
  },

  // Request password reset via email
  requestPasswordResetOtp: async (payload) => {
    return await apiClient.post('/auth/reset-password/request-otp', payload);
  },

  // Request password reset via phone
  requestPhonePasswordResetOtp: async (payload) => {
    return await apiClient.post('/auth/reset-password/request-phone-otp', payload);
  },

  // Verify OTP and set new password (email)
  resetPasswordWithEmail: async (payload) => {
    return await apiClient.post('/auth/reset-password/verify-otp', payload);
  },

  // Verify OTP and set new password (phone)
  resetPasswordWithPhone: async (payload) => {
    return await apiClient.post('/auth/reset-password/verify-phone-otp', payload);
  },

  // Add user interests
  addUserInterests: async (payload) => {
    return await apiClient.post('/interest', payload);
  }
};

// Profile API endpoints
export const profileAPI = {
  // Get user profile
  getMyProfile: async () => {
    return await apiClient.get('/profile/me');
  },

  // Update user profile
  updateProfile: async (profileData) => {
    const formData = new FormData();
    
    // Add text fields
    Object.keys(profileData).forEach(key => {
      if (key !== 'profile_picture' && profileData[key] !== null && profileData[key] !== undefined) {
        formData.append(key, profileData[key]);
      }
    });
    
    // Add profile picture if it's a File object
    if (profileData.profile_picture instanceof File) {
      formData.append('profile_picture', profileData.profile_picture);
    }
    
    return await apiClient.post('/profile/update', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  }
};

// Address API endpoints
export const addressAPI = {
  // Create new address
  createAddress: async (addressData) => {
    return await apiClient.post('/address', addressData);
  },

  // Get all addresses
  getAddresses: async () => {
    return await apiClient.get('/address');
  },

  // Get address by ID
  getAddressById: async (addressId) => {
    return await apiClient.get(`/address/${addressId}`);
  },

  // Update address
  updateAddress: async (addressId, addressData) => {
    return await apiClient.put(`/address/${addressId}`, addressData);
  },

  // Delete address
  deleteAddress: async (addressId) => {
    return await apiClient.delete(`/address/${addressId}`);
  }
};

// Product API endpoints
export const productAPI = {
  // Get all products
  getProducts: async () => {
    return await apiClient.get('/products/get');
  },

  // Get product by ID
  getProductById: async (productId) => {
    return await apiClient.get(`/products/getByID/${productId}`);
  },

  // Create new product (Admin only)
  createProduct: async (productData) => {
    const formData = new FormData();
    
    // Add text fields
    Object.keys(productData).forEach(key => {
      if (key !== 'images' && productData[key] !== null && productData[key] !== undefined) {
        formData.append(key, productData[key]);
      }
    });
    
    // Add images if they exist
    if (productData.images && productData.images.length > 0) {
      productData.images.forEach((image, index) => {
        if (image instanceof File) {
          formData.append('images', image);
        }
      });
    }
    
    return await apiClient.post('/products/creating', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  // Update product (Admin only)
  updateProduct: async (productId, productData) => {
    const formData = new FormData();
    
    // Add text fields
    Object.keys(productData).forEach(key => {
      if (key !== 'images' && productData[key] !== null && productData[key] !== undefined) {
        formData.append(key, productData[key]);
      }
    });
    
    // Add images if they exist
    if (productData.images && productData.images.length > 0) {
      productData.images.forEach((image, index) => {
        if (image instanceof File) {
          formData.append('images', image);
        }
      });
    }
    
    return await apiClient.put(`/products/updating/${productId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  // Delete product (Admin only)
  deleteProduct: async (productId) => {
    return await apiClient.delete(`/products/delete/${productId}`);
  }
};

// Countries/Cities API endpoints
export const countriesCitiesAPI = {
  // Get all countries and cities
  getAll: async () => {
    return await apiClient.get('/location');
  },

  // Get countries only
  getCountries: async () => {
    return await apiClient.get('/location/countries');
  },

  // Get cities only
  getCities: async () => {
    return await apiClient.get('/location/cities');
  },

  // Get cities by country ID
  getCitiesByCountry: async (countryId) => {
    return await apiClient.get(`/location/cities/${countryId}`);
  },

  // Get specific country or city by ID
  getById: async (id) => {
    return await apiClient.get(`/location/${id}`);
  }
};

// Wishlist API endpoints
export const wishlistAPI = {
  // Add product to wishlist
  addToWishlist: async (productId) => {
    return await apiClient.post('/wishlist', { product_id: productId });
  },

  // Get user's wishlist
  getUserWishlist: async () => {
    return await apiClient.get('/wishlist');
  },

  // Get specific wishlist item
  getWishlistItemById: async (itemId) => {
    return await apiClient.get(`/wishlist/${itemId}`);
  },

  // Remove product from wishlist
  removeFromWishlist: async (itemId) => {
    return await apiClient.delete(`/wishlist/${itemId}`);
  }
};

// Cart API endpoints
export const cartAPI = {
  // Add product to cart
  addToCart: async (productId, quantity) => {
    const result = await apiClient.post('/cart', { product_id: productId, quantity });
    // Trigger cart update event
    window.dispatchEvent(new CustomEvent('cartUpdated'));
    localStorage.setItem('cartUpdated', Date.now().toString());
    return result;
  },

  // Get user's cart
  getUserCart: async () => {
    return await apiClient.get('/cart');
  },

  // Get specific cart item
  getCartItemById: async (itemId) => {
    return await apiClient.get(`/cart/${itemId}`);
  },

  // Update cart item quantity
  updateCartItemQuantity: async (itemId, quantity) => {
    const result = await apiClient.put(`/cart/${itemId}`, { quantity });
    // Trigger cart update event
    window.dispatchEvent(new CustomEvent('cartUpdated'));
    localStorage.setItem('cartUpdated', Date.now().toString());
    return result;
  },

  // Remove product from cart
  removeFromCart: async (itemId) => {
    const result = await apiClient.delete(`/cart/${itemId}`);
    // Trigger cart update event
    window.dispatchEvent(new CustomEvent('cartUpdated'));
    localStorage.setItem('cartUpdated', Date.now().toString());
    return result;
  }
};

export default apiClient;


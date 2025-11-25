import React, { useState } from 'react';
import { useAuth } from '../services/AuthContext';
import { authAPI } from '../services/api';
import { Eye, EyeOff, Mail, Phone, Lock, ShoppingBag, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function LoginModal({ isOpen, onClose }) {
  const navigate = useNavigate();
  const [loginType, setLoginType] = useState('email'); // 'email' or 'phone'
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    password: ''
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { checkAuthStatus } = useAuth();
  const [globalError, setGlobalError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleLoginTypeChange = (type) => {
    setLoginType(type);
    setErrors({});
    // Clear the opposite field when switching
    if (type === 'email') {
      setFormData(prev => ({ ...prev, phone: '' }));
    } else {
      setFormData(prev => ({ ...prev, email: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (loginType === 'email') {
      if (!formData.email.trim()) {
        newErrors.email = 'Email is required';
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Please enter a valid email';
      }
    } else {
      if (!formData.phone.trim()) {
        newErrors.phone = 'Phone number is required';
      } else if (!/^\d{10,15}$/.test(formData.phone.replace(/\s/g, ''))) {
        newErrors.phone = 'Please enter a valid phone number';
      }
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsSubmitting(true);
    setGlobalError('');

    try {
      const credentials = loginType === 'email'
        ? { email: formData.email, password: formData.password }
        : { phone: formData.phone, password: formData.password };

      const response = loginType === 'email'
        ? await authAPI.loginEmail(credentials)
        : await authAPI.loginPhone(credentials);

      if (response.token) {
        // Store token and refresh auth context
        localStorage.setItem('authToken', response.token);
        await checkAuthStatus();
        onClose();
      } else {
        setGlobalError(response.message || 'Login failed');
      }
    } catch (error) {
      setGlobalError(error.response?.data?.message || 'Network error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      onClose();
      // Reset form when closing
      setFormData({ email: '', phone: '', password: '' });
      setErrors({});
      setShowPassword(false);
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  if (!isOpen) return null;

  const styles = {
    overlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      backdropFilter: 'blur(4px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
      zIndex: 1000000,
      animation: 'fadeIn 0.2s ease-out'
    },
    modal: {
      background: 'linear-gradient(135deg, #f0f9ff 0%, #ffffff 50%, #faf5ff 100%)',
      borderRadius: '1.5rem',
      boxShadow: '0 25px 50px rgba(0, 0, 0, 0.25)',
      maxWidth: '28rem',
      width: '100%',
      maxHeight: '90vh',
      overflowY: 'auto',
      position: 'relative',
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
      animation: 'slideUp 0.3s ease-out'
    },
    closeButton: {
      position: 'absolute',
      top: '1rem',
      right: '1rem',
      background: 'rgba(255, 255, 255, 0.9)',
      border: 'none',
      borderRadius: '50%',
      width: '2.5rem',
      height: '2.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      transition: 'all 0.2s',
      zIndex: 10,
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
    },
    container: {
      padding: '2rem',
      paddingTop: '3rem'
    },
    header: {
      textAlign: 'center',
      marginBottom: '2rem'
    },
    iconContainer: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '4rem',
      height: '4rem',
      background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
      borderRadius: '50%',
      marginBottom: '1rem',
      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
    },
    title: {
      fontSize: '1.875rem',
      fontWeight: '700',
      color: '#111827',
      marginBottom: '0.5rem',
      margin: 0
    },
    subtitle: {
      color: '#6b7280',
      margin: 0
    },
    formCard: {
      backgroundColor: 'white',
      borderRadius: '1rem',
      boxShadow: '0 25px 50px rgba(0, 0, 0, 0.1)',
      padding: '2rem',
      border: '1px solid #f3f4f6'
    },
    toggleContainer: {
      display: 'flex',
      marginBottom: '2rem',
      backgroundColor: '#f3f4f6',
      borderRadius: '0.5rem',
      padding: '0.25rem'
    },
    toggleButton: {
      flex: 1,
      padding: '0.75rem 1rem',
      borderRadius: '0.375rem',
      border: 'none',
      fontSize: '0.875rem',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.2s',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem'
    },
    toggleButtonActive: {
      backgroundColor: 'white',
      color: '#2563eb',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
    },
    toggleButtonInactive: {
      backgroundColor: 'transparent',
      color: '#6b7280'
    },
    fieldGroup: {
      marginBottom: '1.5rem'
    },
    label: {
      display: 'block',
      fontSize: '0.875rem',
      fontWeight: '500',
      color: '#374151',
      marginBottom: '0.5rem'
    },
    inputContainer: {
      position: 'relative'
    },
    icon: {
      position: 'absolute',
      left: '0.75rem',
      top: '50%',
      transform: 'translateY(-50%)',
      color: '#9ca3af',
      width: '1.25rem',
      height: '1.25rem'
    },
    input: {
      width: '100%',
      paddingLeft: '2.5rem',
      paddingRight: '1rem',
      paddingTop: '0.75rem',
      paddingBottom: '0.75rem',
      border: '1px solid #d1d5db',
      borderRadius: '0.5rem',
      fontSize: '1rem',
      transition: 'all 0.2s',
      boxSizing: 'border-box',
      outline: 'none'
    },
    inputWithIcon: {
      paddingRight: '3rem'
    },
    inputError: {
      borderColor: '#ef4444',
      backgroundColor: '#fef2f2'
    },
    eyeButton: {
      position: 'absolute',
      right: '0.75rem',
      top: '50%',
      transform: 'translateY(-50%)',
      background: 'none',
      border: 'none',
      color: '#9ca3af',
      cursor: 'pointer',
      padding: '0.25rem',
      transition: 'color 0.2s'
    },
    error: {
      marginTop: '0.25rem',
      fontSize: '0.875rem',
      color: '#ef4444'
    },
    submitButton: {
      width: '100%',
      padding: '0.75rem 1rem',
      borderRadius: '0.5rem',
      fontWeight: '600',
      color: 'white',
      border: 'none',
      cursor: 'pointer',
      fontSize: '1rem',
      transition: 'all 0.2s',
      background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
      marginBottom: '1.5rem'
    },
    submitButtonDisabled: {
      backgroundColor: '#9ca3af',
      cursor: 'not-allowed',
      transform: 'none'
    },
    loadingContainer: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    spinner: {
      width: '1.25rem',
      height: '1.25rem',
      border: '2px solid transparent',
      borderTop: '2px solid white',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite',
      marginRight: '0.5rem'
    },
    footer: {
      marginTop: '1.5rem',
      textAlign: 'center'
    },
    footerText: {
      fontSize: '0.875rem',
      color: '#6b7280'
    },
    linkButton: {
      color: '#2563eb',
      fontWeight: '500',
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      textDecoration: 'underline',
      transition: 'color 0.2s'
    },
    forgotPassword: {
      marginBottom: '1rem',
      textAlign: 'right'
    },
    forgotPasswordLink: {
      fontSize: '0.875rem',
      color: '#2563eb',
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      textDecoration: 'none',
      transition: 'color 0.2s'
    },
    termsFooter: {
      marginTop: '1.5rem',
      textAlign: 'center'
    },
    termsText: {
      fontSize: '0.75rem',
      color: '#6b7280'
    },
    termsLink: {
      color: '#2563eb',
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      textDecoration: 'none'
    }
  };

  return (
    <div style={styles.overlay} onClick={handleBackdropClick}>
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: .; }
          }
          
          @keyframes slideUp {
            from { 
              opacity: 0; 
              transform: translateY(20px) scale(0.95); 
            }
            to { 
              opacity: 1; 
              transform: translateY(0) scale(1); 
            }
          }
          
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          .input-field:focus {
            border-color: #3b82f6 !important;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1) !important;
          }
          
          .submit-btn:hover:not(:disabled) {
            background: linear-gradient(135deg, #1d4ed8, #6d28d9) !important;
            transform: translateY(-1px) !important;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1) !important;
          }
          
          .eye-btn:hover {
            color: #4b5563 !important;
          }
          
          .link-btn:hover {
            color: #1d4ed8 !important;
          }
          
          .forgot-link:hover {
            color: #1d4ed8 !important;
            text-decoration: underline !important;
          }
          
          .toggle-btn:hover {
            background-color: rgba(59, 130, 246, 0.05) !important;
          }
          
          .terms-link:hover {
            text-decoration: underline !important;
          }
          
          .close-btn:hover {
            background-color: rgba(255, 0, 0, 0.1) !important;
            color:rgb(240, 28, 28) !important;
            transform: scale(1.05) !important;
          }
        `}
      </style>
      
      <div style={styles.modal}>
        {/* Close Button */}
        <button
          onClick={handleClose}
          disabled={isSubmitting}
          className="close-btn"
          style={styles.closeButton}
        >
          <X style={{ width: '1.25rem', height: '1.25rem', color: '#6b7280' }} />
        </button>

        <div style={styles.container}>
          {/* Header */}
          <div style={styles.header}>
            <div style={styles.iconContainer}>
              <ShoppingBag style={{ width: '2rem', height: '2rem', color: 'white' }} />
            </div>
            <h1 style={styles.title}>Welcome Back</h1>
            <p style={styles.subtitle}>Sign in to your account to continue shopping</p>
          </div>

          {/* Login Form */}
          <div style={styles.formCard}>
            <div>
              {/* Login Type Toggle */}
              <div style={styles.toggleContainer}>
                <button
                  type="button"
                  onClick={() => handleLoginTypeChange('email')}
                  className="toggle-btn"
                  style={{
                    ...styles.toggleButton,
                    ...(loginType === 'email' ? styles.toggleButtonActive : styles.toggleButtonInactive)
                  }}
                >
                  <Mail style={{ width: '1rem', height: '1rem' }} />
                  Email
                </button>
                <button
                  type="button"
                  onClick={() => handleLoginTypeChange('phone')}
                  className="toggle-btn"
                  style={{
                    ...styles.toggleButton,
                    ...(loginType === 'phone' ? styles.toggleButtonActive : styles.toggleButtonInactive)
                  }}
                >
                  <Phone style={{ width: '1rem', height: '1rem' }} />
                  Phone
                </button>
              </div>

              {/* Email/Phone Field */}
              <div style={styles.fieldGroup}>
                <label style={styles.label}>
                  {loginType === 'email' ? 'Email Address' : 'Phone Number'}
                </label>
                <div style={styles.inputContainer}>
                  {loginType === 'email' ? (
                    <Mail style={styles.icon} />
                  ) : (
                    <Phone style={styles.icon} />
                  )}
                  <input
                    type={loginType === 'email' ? 'email' : 'tel'}
                    name={loginType}
                    value={formData[loginType]}
                    onChange={handleInputChange}
                    className="input-field"
                    style={{
                      ...styles.input,
                      ...(errors[loginType] ? styles.inputError : {})
                    }}
                    placeholder={loginType === 'email' ? 'Enter your email address' : 'Enter your phone number'}
                  />
                </div>
                {errors[loginType] && (
                  <p style={styles.error}>{errors[loginType]}</p>
                )}
              </div>

              {/* Password Field */}
              <div style={styles.fieldGroup}>
                <label style={styles.label}>Password</label>
                <div style={styles.inputContainer}>
                  <Lock style={styles.icon} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="input-field"
                    style={{
                      ...styles.input,
                      ...styles.inputWithIcon,
                      ...(errors.password ? styles.inputError : {})
                    }}
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    className="eye-btn"
                    onClick={() => setShowPassword(!showPassword)}
                    style={styles.eyeButton}
                  >
                    {showPassword ? <EyeOff style={{ width: '1.25rem', height: '1.25rem' }} /> : <Eye style={{ width: '1.25rem', height: '1.25rem' }} />}
                  </button>
                </div>
                {globalError && (
                <p style={{ ...styles.error, textAlign: 'center' }}>{globalError}</p>
              )}

              {errors.password && (
                  <p style={styles.error}>{errors.password}</p>
                )}
              </div>

              {/* Forgot Password */}
              <div style={styles.forgotPassword}>
                <button 
                  type="button"
                  onClick={() => navigate ('/forgot-password')}
                  className="forgot-link"
                  style={styles.forgotPasswordLink}
                >
                  Forgot your password?
                </button>
              </div>

              {/* Submit Button */}
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="submit-btn"
                style={{
                  ...styles.submitButton,
                  ...(isSubmitting ? styles.submitButtonDisabled : {})
                }}
              >
                {isSubmitting ? (
                  <div style={styles.loadingContainer}>
                    <div style={styles.spinner}></div>
                    Signing In...
                  </div>
                ) : (
                  'Sign In'
                )}
              </button>
            </div>

            {/* Footer */}
            <div style={styles.footer}>
              <p style={styles.footerText}>
                Don't have an account?{' '}
                <button 
                  type="button"
                  onClick={() => navigate('/registration')}
                  className="link-btn"
                  style={styles.linkButton}
                >
                  Create one here
                </button>
              </p>
            </div>
          </div>

          {/* Additional Info */}
          <div style={styles.termsFooter}>
            <p style={styles.termsText}>
              By signing in, you agree to our{' '}
              <button 
                type="button"
                onClick={() => navigate('/terms-privacy')}
                className="terms-link"
                style={styles.termsLink}
              >
                Terms of Service
              </button>
              {' '}and{' '}
              <button 
                type="button"
                onClick={() => navigate('/terms-privacy')}
                className="terms-link"
                style={styles.termsLink}
              >
                Privacy Policy
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Example usage component to demonstrate how to use the modal
export function LoginDemo() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleLogin = (loginData) => {
    console.log('Login successful with data:', loginData);
    // Handle successful login here
    alert(`Login successful! Data: ${JSON.stringify(loginData)}`);
  };

  return (
    <div style={{ 
      padding: '2rem', 
      textAlign: 'center',
      minHeight: '100vh',
      background: '#f3f4f6',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div>
        <h1 style={{ marginBottom: '2rem', color: '#111827' }}>Login Modal Demo</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          style={{
            padding: '0.75rem 2rem',
            background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
            color: 'white',
            border: 'none',
            borderRadius: '0.5rem',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
        >
          Open Login Modal
        </button>
      </div>

      <LoginModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onLogin={handleLogin}
      />
    </div>
  );
}
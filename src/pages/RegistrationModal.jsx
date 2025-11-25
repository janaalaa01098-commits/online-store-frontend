import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Mail, Phone, User, Lock, ShoppingBag, X } from 'lucide-react';

export default function RegistrationModal({ isOpen, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    first_name: '',
    last_name: ''
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Close modal on Escape key press
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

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

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.first_name.trim()) newErrors.first_name = 'First name is required';
    if (!formData.last_name.trim()) newErrors.last_name = 'Last name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10,15}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    return newErrors;
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Registration data:', formData);
      
      // Reset form
      setFormData({
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        first_name: '',
        last_name: ''
      });
      setErrors({});
      setIsSubmitting(false);
      
      // Call success callback and close modal
      if (onSuccess) {
        onSuccess(formData);
      }
      onClose();
      alert('Registration successful!');
    }, 2000);
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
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
      backgroundColor: 'rgba(0, 0, 0, 0.75)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100000,
      padding: '1rem',
      backdropFilter: 'blur(4px)'
    },
    modal: {
      backgroundColor: 'white',
      borderRadius: '1rem',
      boxShadow: '0 25px 50px rgba(0, 0, 0, 0.25)',
      maxWidth: '28rem',
      width: '100%',
      maxHeight: '90vh',
      overflowY: 'auto',
      position: 'relative',
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
      animation: 'modalSlideIn 0.3s ease-out'
    },
    closeButton: {
      position: 'absolute',
      top: '1rem',
      right: '1rem',
      background: 'rgba(0, 0, 0, 0.1)',
      border: 'none',
      borderRadius: '50%',
      width: '2rem',
      height: '2rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      transition: 'all 0.2s',
      zIndex: 10
    },
    content: {
      padding: '2rem'
    },
    header: {
      textAlign: 'center',
      marginBottom: '2rem'
    },
    iconContainer: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '3rem',
      height: '3rem',
      background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
      borderRadius: '50%',
      marginBottom: '1rem',
      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
    },
    title: {
      fontSize: '1.5rem',
      fontWeight: '700',
      color: '#111827',
      marginBottom: '0.5rem',
      margin: 0
    },
    subtitle: {
      color: '#6b7280',
      fontSize: '0.875rem',
      margin: 0
    },
    nameGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '1rem',
      marginBottom: '1.5rem'
    },
    nameGridMobile: {
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: '1rem',
      marginBottom: '1.5rem'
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
      fontSize: '0.875rem',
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
      fontSize: '0.75rem',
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
      fontSize: '0.875rem',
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
      width: '1rem',
      height: '1rem',
      border: '2px solid transparent',
      borderTop: '2px solid white',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite',
      marginRight: '0.5rem'
    },
    footer: {
      textAlign: 'center'
    },
    footerText: {
      fontSize: '0.75rem',
      color: '#6b7280'
    },
    linkButton: {
      color: '#2563eb',
      fontWeight: '500',
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      textDecoration: 'underline',
      fontSize: '0.75rem',
      transition: 'color 0.2s'
    }
  };

  // Media query simulation for responsive design
  const isMobile = window.innerWidth < 640;

  return (
    <div style={styles.overlay} onClick={handleBackdropClick}>
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          @keyframes modalSlideIn {
            0% {
              opacity: 0;
              transform: scale(0.9) translateY(-10px);
            }
            100% {
              opacity: 1;
              transform: scale(1) translateY(0);
            }
          }
          
          .modal-input:focus {
            border-color: #3b82f6 !important;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1) !important;
          }
          
          .modal-submit-btn:hover:not(:disabled) {
            background: linear-gradient(135deg, #1d4ed8, #6d28d9) !important;
            transform: translateY(-1px) !important;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15) !important;
          }
          
          .modal-eye-btn:hover {
            color: #4b5563 !important;
          }
          
          .modal-link-btn:hover {
            color: #1d4ed8 !important;
          }
          
          .modal-close-btn:hover {
            background: rgba(0, 0, 0, 0.2) !important;
            transform: scale(1.1) !important;
          }
        `}
      </style>
      
      <div style={styles.modal}>
        {/* Close Button */}
        <button
          onClick={onClose}
          style={styles.closeButton}
          className="modal-close-btn"
          aria-label="Close modal"
        >
          <X style={{ width: '1rem', height: '1rem', color: '#6b7280' }} />
        </button>

        <div style={styles.content}>
          {/* Header */}
          <div style={styles.header}>
            <div style={styles.iconContainer}>
              <ShoppingBag style={{ width: '1.5rem', height: '1.5rem', color: 'white' }} />
            </div>
            <h2 style={styles.title}>Create Account</h2>
            <p style={styles.subtitle}>Join our store and start shopping today</p>
          </div>

          {/* Registration Form */}
          <div>
            {/* Name Fields */}
            <div style={isMobile ? styles.nameGridMobile : styles.nameGrid}>
              <div>
                <label style={styles.label}>First Name</label>
                <div style={styles.inputContainer}>
                  <User style={styles.icon} />
                  <input
                    type="text"
                    name="first_name"
                    value={formData.first_name}
                    onChange={handleInputChange}
                    className="modal-input"
                    style={{
                      ...styles.input,
                      ...(errors.first_name ? styles.inputError : {})
                    }}
                    placeholder="Enter your first name"
                  />
                </div>
                {errors.first_name && (
                  <p style={styles.error}>{errors.first_name}</p>
                )}
              </div>

              <div>
                <label style={styles.label}>Last Name</label>
                <div style={styles.inputContainer}>
                  <User style={styles.icon} />
                  <input
                    type="text"
                    name="last_name"
                    value={formData.last_name}
                    onChange={handleInputChange}
                    className="modal-input"
                    style={{
                      ...styles.input,
                      ...(errors.last_name ? styles.inputError : {})
                    }}
                    placeholder="Enter your last name"
                  />
                </div>
                {errors.last_name && (
                  <p style={styles.error}>{errors.last_name}</p>
                )}
              </div>
            </div>

            {/* Email Field */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Email Address</label>
              <div style={styles.inputContainer}>
                <Mail style={styles.icon} />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="modal-input"
                  style={{
                    ...styles.input,
                    ...(errors.email ? styles.inputError : {})
                  }}
                  placeholder="Enter your email address"
                />
              </div>
              {errors.email && (
                <p style={styles.error}>{errors.email}</p>
              )}
            </div>

            {/* Phone Field */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Phone Number</label>
              <div style={styles.inputContainer}>
                <Phone style={styles.icon} />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="modal-input"
                  style={{
                    ...styles.input,
                    ...(errors.phone ? styles.inputError : {})
                  }}
                  placeholder="Enter your phone number"
                />
              </div>
              {errors.phone && (
                <p style={styles.error}>{errors.phone}</p>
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
                  className="modal-input"
                  style={{
                    ...styles.input,
                    ...styles.inputWithIcon,
                    ...(errors.password ? styles.inputError : {})
                  }}
                  placeholder="Create a strong password"
                />
                <button
                  type="button"
                  className="modal-eye-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  style={styles.eyeButton}
                >
                  {showPassword ? <EyeOff style={{ width: '1rem', height: '1rem' }} /> : <Eye style={{ width: '1rem', height: '1rem' }} />}
                </button>
              </div>
              {errors.password && (
                <p style={styles.error}>{errors.password}</p>
              )}
            </div>

            {/* Confirm Password Field */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Confirm Password</label>
              <div style={styles.inputContainer}>
                <Lock style={styles.icon} />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className="modal-input"
                  style={{
                    ...styles.input,
                    ...styles.inputWithIcon,
                    ...(errors.confirmPassword ? styles.inputError : {})
                  }}
                  placeholder="Confirm your password"
                />
                <button
                  type="button"
                  className="modal-eye-btn"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={styles.eyeButton}
                >
                  {showConfirmPassword ? <EyeOff style={{ width: '1rem', height: '1rem' }} /> : <Eye style={{ width: '1rem', height: '1rem' }} />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p style={styles.error}>{errors.confirmPassword}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="modal-submit-btn"
              style={{
                ...styles.submitButton,
                ...(isSubmitting ? styles.submitButtonDisabled : {})
              }}
            >
              {isSubmitting ? (
                <div style={styles.loadingContainer}>
                  <div style={styles.spinner}></div>
                  Creating Account...
                </div>
              ) : (
                'Create Account'
              )}
            </button>

            {/* Footer */}
            <div style={styles.footer}>
              <p style={styles.footerText}>
                Already have an account?{' '}
                <button 
                  type="button"
                  onClick={() => {
                    console.log('Navigate to sign in');
                    onClose();
                  }}
                  className="modal-link-btn"
                  style={styles.linkButton}
                >
                  Sign in here
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Example usage component
function ExampleUsage() {
  const [showModal, setShowModal] = useState(false);

  const handleRegistrationSuccess = (userData) => {
    console.log('User registered successfully:', userData);
    // Handle successful registration (e.g., redirect, show success message, etc.)
  };

  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>My Website</h1>
      <p>Click the button below to open the registration modal:</p>
      <button
        onClick={() => setShowModal(true)}
        style={{
          padding: '0.75rem 1.5rem',
          backgroundColor: '#2563eb',
          color: 'white',
          border: 'none',
          borderRadius: '0.5rem',
          cursor: 'pointer',
          fontSize: '1rem',
          fontWeight: '600'
        }}
      >
        Register Now
      </button>

      <RegistrationModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSuccess={handleRegistrationSuccess}
      />
    </div>
  );
}
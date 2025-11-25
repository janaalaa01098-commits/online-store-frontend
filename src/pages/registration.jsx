import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Phone, User, Lock, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';

export default function RegistrationPage() {
  const navigate = useNavigate();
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

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsSubmitting(true);

    try {
      const res = await authAPI.register(formData);
      const { data } = res;
      // backend may not send these fields yet – fall back to defaults
      const { verificationType = 'email', contact } = data || {};
      const fallbackContact = verificationType === 'phone' ? formData.phone : formData.email;
      // Persist verification data to sessionStorage for page refresh scenarios
sessionStorage.setItem('verificationType', verificationType);
sessionStorage.setItem('verificationContact', contact || fallbackContact);
// Persist raw inputs for later use
sessionStorage.setItem('registrationPhone', formData.phone);
sessionStorage.setItem('registrationEmail', formData.email);

navigate('/verification-otp', { state: { verificationType, contact: contact || fallbackContact, phone: formData.phone, email: formData.email } });
    } catch (err) {
      const message = err.response?.data?.message || 'Registration failed';
      alert(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f0f9ff 0%, #ffffff 50%, #faf5ff 100%)',
      padding: '2rem 1rem',
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif'
    },
    wrapper: {
      maxWidth: '28rem',
      margin: '0 auto'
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
    inputFocus: {
      borderColor: '#3b82f6',
      boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)'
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
    submitButtonHover: {
      background: 'linear-gradient(135deg, #1d4ed8, #6d28d9)',
      transform: 'translateY(-1px)',
      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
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

  // Media query simulation for responsive design
  const isMobile = window.innerWidth < 640;

  return (
    <div style={styles.container}>
      <style>
        {`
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
          
          .terms-link:hover {
            text-decoration: underline !important;
          }
        `}
      </style>
      
      <div style={styles.wrapper}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.iconContainer}>
            <ShoppingBag style={{ width: '2rem', height: '2rem', color: 'white' }} />
          </div>
          <h1 style={styles.title}>Create Account</h1>
          <p style={styles.subtitle}>Join our store and start shopping today</p>
        </div>

        {/* Registration Form */}
        <div style={styles.formCard}>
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
                    className="input-field"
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
                    className="input-field"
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
                  className="input-field"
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
                  className="input-field"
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
                  className="input-field"
                  style={{
                    ...styles.input,
                    ...styles.inputWithIcon,
                    ...(errors.password ? styles.inputError : {})
                  }}
                  placeholder="Create a strong password"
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
                  className="input-field"
                  style={{
                    ...styles.input,
                    ...styles.inputWithIcon,
                    ...(errors.confirmPassword ? styles.inputError : {})
                  }}
                  placeholder="Confirm your password"
                />
                <button
                  type="button"
                  className="eye-btn"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={styles.eyeButton}
                >
                  {showConfirmPassword ? <EyeOff style={{ width: '1.25rem', height: '1.25rem' }} /> : <Eye style={{ width: '1.25rem', height: '1.25rem' }} />}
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
              className="submit-btn"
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
          </div>

          {/* Footer */}
          <div style={styles.footer}>
            <p style={styles.footerText}>
              Already have an account?{' '}
              <button 
                type="button"
                onClick={() => navigate('/login')}
                className="link-btn"
                style={styles.linkButton}
              >
                Sign in here
              </button>
            </p>
          </div>
        </div>

        {/* Additional Info */}
        <div style={styles.termsFooter}>
          <p style={styles.termsText}>
            By creating an account, you agree to our{' '}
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
  );
}
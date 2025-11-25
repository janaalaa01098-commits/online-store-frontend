import React, { useState } from 'react';
import { Mail, Phone, KeyRound } from 'lucide-react';
import { authAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [contactType, setContactType] = useState('email'); // 'email' or 'phone'
  const [contactValue, setContactValue] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { value } = e.target;
    setContactValue(value);
    
    // Clear error when user starts typing
    if (errors.contact) {
      setErrors(prev => ({
        ...prev,
        contact: ''
      }));
    }
  };

  const handleContactTypeChange = (type) => {
    setContactType(type);
    setContactValue('');
    setErrors({});
  };

  const validateContact = () => {
    const newErrors = {};
    
    if (!contactValue.trim()) {
      newErrors.contact = `${contactType === 'email' ? 'Email' : 'Phone number'} is required`;
    } else if (contactType === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(contactValue)) {
        newErrors.contact = 'Please enter a valid email address';
      }
    } else if (contactType === 'phone') {
      const phoneRegex = /^[0-9]{10,15}$/;
      if (!phoneRegex.test(contactValue.replace(/\s/g, ''))) {
        newErrors.contact = 'Please enter a valid phone number (10-15 digits)';
      }
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    const newErrors = validateContact();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsSubmitting(true);

    try {
      if (contactType === 'email') {
        await authAPI.requestPasswordResetOtp({ email: contactValue });
      } else {
        await authAPI.requestPhonePasswordResetOtp({ phone: contactValue });
      }
      // Persist details for next step
      sessionStorage.setItem('resetContactType', contactType);
      sessionStorage.setItem('resetContact', contactValue);
      alert(`Password reset code has been sent to your ${contactType}: ${contactValue}`);
      navigate('/reset-password');
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to send reset code';
      setErrors({ contact: msg });
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatPhoneInput = (value) => {
    // Remove all non-numeric characters
    const numericValue = value.replace(/\D/g, '');
    return numericValue;
  };

  const handlePhoneChange = (e) => {
    if (contactType === 'phone') {
      const formattedValue = formatPhoneInput(e.target.value);
      setContactValue(formattedValue);
    } else {
      setContactValue(e.target.value);
    }
    
    // Clear error when user starts typing
    if (errors.contact) {
      setErrors(prev => ({
        ...prev,
        contact: ''
      }));
    }
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #fef3c7 0%, #ffffff 50%, #f3e8ff 100%)',
      padding: '2rem 1rem',
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif'
    },
    wrapper: {
      maxWidth: '28rem',
      margin: '0 auto'
    },
    backButton: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      color: '#6b7280',
      fontSize: '0.875rem',
      fontWeight: '500',
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      marginBottom: '2rem',
      padding: '0.5rem 0',
      transition: 'color 0.2s'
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
      background: 'linear-gradient(135deg, #f59e0b, #d97706)',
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
      margin: 0,
      marginBottom: '1rem',
      lineHeight: '1.5'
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
      color: '#d97706',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
    },
    toggleButtonInactive: {
      backgroundColor: 'transparent',
      color: '#6b7280'
    },
    fieldGroup: {
      marginBottom: '2rem'
    },
    label: {
      display: 'block',
      fontSize: '0.875rem',
      fontWeight: '500',
      color: '#374151',
      marginBottom: '0.5rem'
    },
    input: {
      width: '100%',
      padding: '0.875rem 1rem',
      border: '1px solid #d1d5db',
      borderRadius: '0.5rem',
      fontSize: '1rem',
      transition: 'all 0.2s',
      boxSizing: 'border-box',
      outline: 'none'
    },
    inputError: {
      borderColor: '#ef4444',
      backgroundColor: '#fef2f2'
    },
    error: {
      marginTop: '0.5rem',
      fontSize: '0.875rem',
      color: '#ef4444'
    },
    submitButton: {
      width: '100%',
      padding: '0.875rem 1rem',
      borderRadius: '0.5rem',
      fontWeight: '600',
      color: 'white',
      border: 'none',
      cursor: 'pointer',
      fontSize: '1rem',
      transition: 'all 0.2s',
      background: 'linear-gradient(135deg, #f59e0b, #d97706)',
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
    helpText: {
      fontSize: '0.875rem',
      color: '#6b7280',
      marginTop: '0.5rem',
      lineHeight: '1.4'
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
      color: '#d97706',
      fontWeight: '500',
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      textDecoration: 'underline',
      transition: 'color 0.2s'
    }
  };

  return (
    <div style={styles.container}>
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          .contact-input:focus {
            border-color: #f59e0b !important;
            box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.1) !important;
          }
          
          .submit-btn:hover:not(:disabled) {
            background: linear-gradient(135deg, #d97706, #b45309) !important;
            transform: translateY(-1px) !important;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1) !important;
          }
          
          .link-btn:hover {
            color: #b45309 !important;
          }
          
          .toggle-btn:hover {
            background-color: rgba(245, 158, 11, 0.05) !important;
          }
          
          .back-btn:hover {
            color: #d97706 !important;
          }
        `}
      </style>
      
      <div style={styles.wrapper}>
        {/* Back Button */}
        {/* <button style={styles.backButton} className="back-btn">
          <ArrowLeft style={{ width: '1rem', height: '1rem' }} />
          Back to Login
        </button> */}

        {/* Header */}
        <div style={styles.header}>
          <div style={styles.iconContainer}>
            <KeyRound style={{ width: '2rem', height: '2rem', color: 'white' }} />
          </div>
          <h1 style={styles.title}>Forgot Password</h1>
          <p style={styles.subtitle}>
            Enter your email address or phone number and we'll send you a code to reset your password.
          </p>
        </div>

        {/* Forgot Password Form */}
        <div style={styles.formCard}>
          <form onSubmit={handleSubmit}>
            {/* Contact Type Toggle */}
            <div style={styles.toggleContainer}>
              <button
                type="button"
                onClick={() => handleContactTypeChange('email')}
                className="toggle-btn"
                style={{
                  ...styles.toggleButton,
                  ...(contactType === 'email' ? styles.toggleButtonActive : styles.toggleButtonInactive)
                }}
              >
                <Mail style={{ width: '1rem', height: '1rem' }} />
                Email
              </button>
              <button
                type="button"
                onClick={() => handleContactTypeChange('phone')}
                className="toggle-btn"
                style={{
                  ...styles.toggleButton,
                  ...(contactType === 'phone' ? styles.toggleButtonActive : styles.toggleButtonInactive)
                }}
              >
                <Phone style={{ width: '1rem', height: '1rem' }} />
                Phone
              </button>
            </div>

            {/* Contact Input Field */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                {contactType === 'email' ? 'Email Address' : 'Phone Number'}
              </label>
              <input
                type={contactType === 'email' ? 'email' : 'tel'}
                value={contactValue}
                onChange={contactType === 'phone' ? handlePhoneChange : handleInputChange}
                className="contact-input"
                style={{
                  ...styles.input,
                  ...(errors.contact ? styles.inputError : {})
                }}
                placeholder={contactType === 'email' ? 'Enter your email address' : 'Enter your phone number'}
                maxLength={contactType === 'phone' ? '15' : undefined}
              />
              {errors.contact && (
                <p style={styles.error}>{errors.contact}</p>
              )}
              <p style={styles.helpText}>
                {contactType === 'email' 
                  ? 'We\'ll send a password reset code to this email address.'
                  : 'We\'ll send a password reset code via SMS to this phone number.'
                }
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || !contactValue.trim()}
              className="submit-btn"
              style={{
                ...styles.submitButton,
                ...(isSubmitting || !contactValue.trim() ? styles.submitButtonDisabled : {})
              }}
            >
              {isSubmitting ? (
                <div style={styles.loadingContainer}>
                  <div style={styles.spinner}></div>
                  Sending Reset Code...
                </div>
              ) : (
                'Reset Password'
              )}
            </button>
          </form>

          {/* Footer */}
          <div style={styles.footer}>
            <p style={styles.footerText}>
              Remember your password?{' '}
              <button 
                type="button"
                className="link-btn"
                style={styles.linkButton}
                onClick={() => navigate('/login')}
              >
                Back to Login
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
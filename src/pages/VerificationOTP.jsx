import React, { useState, useEffect } from 'react';
import { Mail, Phone, Shield, RefreshCw } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { authAPI } from '../services/api';

export default function VerificationPage() {
  const navigate = useNavigate();
  const location = useLocation();
  // Retrieve verification info from navigation state or sessionStorage (for page refresh)
const {
  verificationType: initialType = sessionStorage.getItem('verificationType') || 'email',
  contact: stateContact,
  phone: navPhone,
  email: navEmail
} = location.state || {};

const storedPhone = sessionStorage.getItem('registrationPhone');
const storedEmail = sessionStorage.getItem('registrationEmail');
const storedContact = sessionStorage.getItem('verificationContact');

const [verificationType, setVerificationType] = useState(initialType);
const [contact, setContact] = useState(stateContact || storedContact || (initialType === 'phone' ? (navPhone || storedPhone || '') : (navEmail || storedEmail || '')));
  const [otpCode, setOtpCode] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [timer, setTimer] = useState(300); // 5 minutes countdown
  const [canResend, setCanResend] = useState(false);

  // contact passed via navigation state; backend holds OTP
  // Mock data based on your specifications
  // const verificationData = {
  //   email: {
  //     contact: "abdallahmohammad66446@gmail.com",
  //     otp: "149597"
  //   },
  //   phone: {
  //     contact: "01003226502",
  //     otp: "272305"
  //   }
  // };

  // Timer countdown effect
  
  useEffect(() => {
    let interval = null;
    if (timer > 0 && !canResend) {
      interval = setInterval(() => {
        setTimer(timer => timer - 1);
      }, 1000);
    } else if (timer === 0) {
      setCanResend(true);
    }
    
    return () => clearInterval(interval);
  }, [timer, canResend]);

  const handleInputChange = (e) => {
    const { value } = e.target;
    // Only allow numeric input and limit to 6 digits
    const numericValue = value.replace(/\D/g, '').slice(0, 6);
    setOtpCode(numericValue);
    
    // Clear error when user starts typing
    if (errors.otp) {
      setErrors(prev => ({
        ...prev,
        otp: ''
      }));
    }
  };

  const handleVerificationTypeChange = (type) => {
    setVerificationType(type);
    // choose appropriate contact when switching type
    if (type === 'phone') {
      setContact(storedPhone || navPhone || contact);
    } else {
      setContact(storedEmail || navEmail || contact);
    }
    setOtpCode('');
    setErrors({});
  };

  const validateOtp = () => {
    const newErrors = {};
    
    if (!otpCode.trim()) {
      newErrors.otp = 'OTP code is required';
    } else if (otpCode.length !== 6) {
      newErrors.otp = 'OTP code must be 6 digits';
    } else if (!/^\d{6}$/.test(otpCode)) {
      newErrors.otp = 'OTP code must contain only numbers';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    const newErrors = validateOtp();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      let res;
      if (verificationType === 'phone') {
        res = await authAPI.verifyPhoneOtp({ phone: contact, otp: otpCode });
      } else {
        res = await authAPI.verifyEmailOtp({ email: contact, otp: otpCode });
      }
      const { token } = res;
      if (token) {
        localStorage.setItem('authToken', token);
      }
      navigate('/welcome');
    } catch (err) {
      const message = err.response?.data?.message || 'Invalid OTP, please try again';
      setErrors({ otp: message });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResendOtp = async () => {
    setIsResending(true);
    setCanResend(false);
    setTimer(300); // 5 minutes
    setOtpCode('');
    setErrors({});

    try {
      if (verificationType === 'phone') {
        await authAPI.generatePhoneOtp({ phone: contact });
      } else {
        await authAPI.generateEmailOtp({ email: contact });
      }
      // Optionally show success message (SweetAlert, toast, etc.)
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to resend OTP';
      alert(message);
    } finally {
      setIsResending(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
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
      margin: 0,
      marginBottom: '1rem'
    },
    statusMessage: {
      fontSize: '0.875rem',
      color: '#059669',
      backgroundColor: '#ecfdf5',
      padding: '0.75rem',
      borderRadius: '0.5rem',
      border: '1px solid #d1fae5',
      marginBottom: '1rem'
    },
    formCard: {
      background: 'white',
      borderRadius: '1rem',
      boxShadow: '0 25px 50px rgba(0, 0, 0, 0.1)',
      padding: '2rem',
      border: '1px solid #f3f4f6'
    },
    toggleContainer: {
      display: 'flex',
      marginBottom: '2rem',
      background: '#f3f4f6',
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
      background: 'white',
      color: '#2563eb',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
    },
    toggleButtonInactive: {
      background: 'transparent',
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
    otpInput: {
      width: '100%',
      padding: '1rem',
      border: '1px solid #d1d5db',
      borderRadius: '0.5rem',
      fontSize: '1.5rem',
      textAlign: 'center',
      letterSpacing: '0.5rem',
      transition: 'all 0.2s',
      boxSizing: 'border-box',
      outline: 'none',
      fontWeight: '600'
    },
    otpInputError: {
      borderColor: '#ef4444',
      backgroundColor: '#fef2f2'
    },
    error: {
      marginTop: '0.25rem',
      fontSize: '0.875rem',
      color: '#ef4444'
    },
    timerContainer: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '1.5rem',
      padding: '0.75rem',
      backgroundColor: '#f9fafb',
      borderRadius: '0.5rem',
      border: '1px solid #e5e7eb'
    },
    timerText: {
      fontSize: '0.875rem',
      color: '#6b7280'
    },
    timerCount: {
      fontSize: '0.875rem',
      fontWeight: '600',
      color: canResend ? '#059669' : '#ef4444'
    },
    resendButton: {
      padding: '0.5rem 1rem',
      borderRadius: '0.375rem',
      fontSize: '0.875rem',
      fontWeight: '500',
      border: '1px solid #d1d5db',
      cursor: 'pointer',
      transition: 'all 0.2s',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      background: 'white',
      color: '#374151'
    },
    resendButtonDisabled: {
      background: '#f3f4f6',
      color: '#9ca3af',
      cursor: 'not-allowed'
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
      background: '#9ca3af',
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
          
          .otp-input:focus {
            border-color: #3b82f6 !important;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1) !important;
          }
          
          .submit-btn:hover:not(:disabled) {
            background: linear-gradient(135deg, #1d4ed8, #6d28d9) !important;
            transform: translateY(-1px) !important;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1) !important;
          }
          
          .resend-btn:hover:not(:disabled) {
            border-color: #2563eb !important;
            color: #2563eb !important;
            transform: translateY(-1px) !important;
          }
          
          .link-btn:hover {
            color: #1d4ed8 !important;
          }
          
          .toggle-btn:hover {
            background-color: rgba(59, 130, 246, 0.05) !important;
          }
        `}
      </style>
      
      <div style={styles.wrapper}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.iconContainer}>
            <Shield style={{ width: '2rem', height: '2rem', color: 'white' }} />
          </div>
          <h1 style={styles.title}>Verify Your Account</h1>
          <p style={styles.subtitle}>
            Enter the 6-digit code sent to your {verificationType}
          </p>
          <div style={styles.statusMessage}>
            OTP code has been sent to your {verificationType}
          </div>
        </div>

        {/* Verification Form */}
        <div style={styles.formCard}>
          <div>
            {/* Verification Type Toggle */}
            <div style={styles.toggleContainer}>
              <button
                type="button"
                onClick={() => handleVerificationTypeChange('email')}
                className="toggle-btn"
                style={{
                  ...styles.toggleButton,
                  ...(verificationType === 'email' ? styles.toggleButtonActive : styles.toggleButtonInactive)
                }}
              >
                <Mail style={{ width: '1rem', height: '1rem' }} />
                Email
              </button>
              <button
                type="button"
                onClick={() => handleVerificationTypeChange('phone')}
                className="toggle-btn"
                style={{
                  ...styles.toggleButton,
                  ...(verificationType === 'phone' ? styles.toggleButtonActive : styles.toggleButtonInactive)
                }}
              >
                <Phone style={{ width: '1rem', height: '1rem' }} />
                Phone
              </button>
            </div>

            {/* OTP Input Field */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                Enter OTP Code
              </label>
              <input
                type="text"
                value={otpCode}
                onChange={handleInputChange}
                className="otp-input"
                style={{
                  ...styles.otpInput,
                  ...(errors.otp ? styles.otpInputError : {})
                }}
                placeholder="000000"
                maxLength="6"
              />
              {errors.otp && (
                <p style={styles.error}>{errors.otp}</p>
              )}
            </div>

            {/* Timer and Resend */}
            <div style={styles.timerContainer}>
              <div>
                <span style={styles.timerText}>
                  {canResend ? 'You can now resend OTP' : 'Resend code in: '}
                </span>
                {!canResend && (
                  <span style={styles.timerCount}>
                    {formatTime(timer)}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={handleResendOtp}
                disabled={!canResend || isResending}
                className="resend-btn"
                style={{
                  ...styles.resendButton,
                  ...(!canResend || isResending ? styles.resendButtonDisabled : {})
                }}
              >
                {isResending ? (
                  <>
                    <div style={styles.spinner}></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <RefreshCw style={{ width: '1rem', height: '1rem' }} />
                    Resend OTP
                  </>
                )}
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting || otpCode.length !== 6}
              className="submit-btn"
              style={{
                ...styles.submitButton,
                ...(isSubmitting || otpCode.length !== 6 ? styles.submitButtonDisabled : {})
              }}
            >
              {isSubmitting ? (
                <div style={styles.loadingContainer}>
                  <div style={styles.spinner}></div>
                  Verifying...
                </div>
              ) : (
                'Verify Account'
              )}
            </button>
          </div>

          {/* Footer */}
          <div style={styles.footer}>
            <p style={styles.footerText}>
              Didn't receive the code?{' '}
              <button 
                type="button"
                onClick={() => navigate('/help-faq')}
                className="link-btn"
                style={styles.linkButton}
              >
                Get help
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}